// OfficeTalk live room — a Cloudflare Durable Object.
// Replaces the Socket.IO part of the old server.js. Everything lives in memory only:
// when the last person leaves, Cloudflare unloads the object and all room data is gone.

const BIN_TAG = 1;

const CARTOON_AVATAR_STICKERS = [
  { sticker: '👦 Shinchan', avatar: '/stickers/cartoons/shinchan.jpg' },
  { sticker: '🐱 Tom (Tom & Jerry)', avatar: '/stickers/cartoons/tom.jpg' },
  { sticker: '🐭 Jerry (Tom & Jerry)', avatar: '/stickers/cartoons/jerry.jpg' },
  { sticker: '⚡ Pikachu (Pokemon)', avatar: '/stickers/cartoons/pikachu.jpg' },
  { sticker: '🕷️ Spiderman', avatar: '/stickers/cartoons/spiderman.png' },
  { sticker: '🦸‍♂️ Shaktimaan', avatar: '/stickers/cartoons/shaktimaan.jpg' },
  { sticker: '🤖 Doraemon', avatar: '/stickers/cartoons/doraemon.jpg' },
  { sticker: '💥 Goku (Dragon Ball)', avatar: '/stickers/cartoons/goku.jpg' },
  { sticker: '🤼 Chhota Bheem', avatar: '/stickers/cartoons/bheem.jpg' },
  { sticker: '🦇 Batman', avatar: '/stickers/cartoons/batman.jpg' },
  { sticker: '🦾 Iron Man', avatar: '/stickers/cartoons/ironman.png' },
  { sticker: '🛡️ Captain America', avatar: '/stickers/cartoons/captain-america.jpg' },
  { sticker: '🍥 Naruto', avatar: '/stickers/cartoons/naruto.jpg' },
  { sticker: '⌚ Ben 10', avatar: '/stickers/cartoons/ben10.png' },
  { sticker: '🍌 Minion', avatar: '/stickers/cartoons/minion.jpg' },
  { sticker: '🍄 Super Mario', avatar: '/stickers/cartoons/mario.png' },
  { sticker: '🦔 Sonic', avatar: '/stickers/cartoons/sonic.png' }
];

// Fields a client may change about itself with 'update-state'
const SELF_EDITABLE = ['avatar', 'cartoonSticker', 'isMuted', 'isDeafened', 'isTalking', 'talkMode', 'presenceStatus', 'color'];

// Names that ask for admin rights. They only get them with the correct PIN.
export function isAdminName(name) {
  if (!name) return false;
  const clean = String(name).trim().toLowerCase();
  return ['sagar', 'admin'].some(w => clean.includes(w));
}

const MAX_PIN_TRIES = 5;

function newId() {
  const bytes = new Uint8Array(9);
  crypto.getRandomValues(bytes);
  return 's' + Array.from(bytes, b => b.toString(36).padStart(2, '0')).join('').slice(0, 14);
}

function timeStr(withSeconds = false) {
  const opts = { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' };
  if (withSeconds) opts.second = '2-digit';
  return new Date().toLocaleTimeString('en-IN', opts);
}

// Binary frame: [1][metaLen hi][metaLen lo][meta JSON utf8][payload bytes]
export function encodeBinary(meta, payload) {
  const metaBytes = new TextEncoder().encode(JSON.stringify(meta));
  const body = payload instanceof Uint8Array ? payload : new Uint8Array(payload || 0);
  const out = new Uint8Array(3 + metaBytes.length + body.length);
  out[0] = BIN_TAG;
  out[1] = (metaBytes.length >> 8) & 0xff;
  out[2] = metaBytes.length & 0xff;
  out.set(metaBytes, 3);
  out.set(body, 3 + metaBytes.length);
  return out;
}

export function decodeBinary(buf) {
  const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  if (u8.length < 3 || u8[0] !== BIN_TAG) return null;
  const metaLen = (u8[1] << 8) | u8[2];
  const meta = JSON.parse(new TextDecoder().decode(u8.subarray(3, 3 + metaLen)));
  const payload = u8.subarray(3 + metaLen);
  return { meta, payload };
}

export class Room {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.sessions = new Map(); // id -> WebSocket
    this.users = new Map();    // id -> user object (only after init-user)
    this.isRoomLocked = false;
    this.pinnedAnnouncement = null;
    this.pinFailures = new Map(); // connection id -> wrong PIN count
  }

  adminPin() {
    return String((this.env && this.env.ADMIN_PIN) || '').trim();
  }

  async fetch(request) {
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('Expected a WebSocket upgrade', { status: 426 });
    }
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();

    const id = newId();
    this.sessions.set(id, server);

    server.addEventListener('message', (evt) => {
      try {
        this.onMessage(id, evt.data);
      } catch (err) {
        console.error('room message error', err);
      }
    });
    const closed = () => this.onClose(id);
    server.addEventListener('close', closed);
    server.addEventListener('error', closed);

    this.sendTo(id, '__welcome', { id });
    return new Response(null, { status: 101, webSocket: client });
  }

  // ---------- sending helpers ----------
  sendRaw(id, frame) {
    const ws = this.sessions.get(id);
    if (!ws) return;
    try { ws.send(frame); } catch (e) { this.onClose(id); }
  }
  sendTo(id, event, data) {
    this.sendRaw(id, JSON.stringify([event, data === undefined ? null : data]));
  }
  // to everyone connected (initialised or not) — like io.emit
  broadcast(event, data, exceptId = null) {
    const frame = JSON.stringify([event, data === undefined ? null : data]);
    for (const id of this.sessions.keys()) {
      if (id !== exceptId) this.sendRaw(id, frame);
    }
  }

  // ---------- message routing ----------
  onMessage(id, raw) {
    if (typeof raw !== 'string') {
      const decoded = decodeBinary(raw);
      if (decoded && decoded.meta && decoded.meta.e === 'voice-pcm') {
        this.onVoice(id, decoded.meta.d || {}, decoded.payload);
      }
      return;
    }
    let event, data;
    try {
      [event, data] = JSON.parse(raw);
    } catch (e) {
      return;
    }
    const handler = this.handlers[event];
    if (handler) handler.call(this, id, data || {});
  }

  onClose(id) {
    if (!this.sessions.has(id)) return;
    const ws = this.sessions.get(id);
    this.sessions.delete(id);
    try { ws.close(1000, 'bye'); } catch (e) {}

    const user = this.users.get(id);
    if (user && user.isHandRaised) {
      this.broadcast('hand-status-changed', { socketId: id, isHandRaised: false, userName: user.name });
    }
    this.users.delete(id);
    this.pinFailures.delete(id);
    this.broadcast('screen-share-stopped', { socketId: id });
    this.broadcast('user-left', { socketId: id });

    // Last person left: wipe the room so the next meeting starts clean.
    if (this.sessions.size === 0) {
      this.users.clear();
      this.isRoomLocked = false;
      this.pinnedAnnouncement = null;
    }
  }

  canAdmin(user) {
    return !!user && user.isAdmin === true;
  }

  // ---------- live voice relay ----------
  onVoice(id, d, payload) {
    const sender = this.users.get(id);
    if (!sender || sender.isMuted) return;

    const frame = encodeBinary(
      {
        e: 'voice-pcm',
        d: {
          fromSocketId: id,
          senderName: sender.name,
          sampleRate: d.sampleRate,
          codec: d.codec || null,
          isPriority: !!d.isPriority,
          isWhisper: !!d.isWhisper
        }
      },
      payload
    );

    const deliver = (targetId) => {
      if (targetId === id) return;
      const target = this.users.get(targetId);
      if (!target || target.isDeafened) return; // deafened people would throw it away anyway
      this.sendRaw(targetId, frame);
    };

    // Priority intercom: admin overrides channels and reaches everyone
    if (d.isPriority && this.canAdmin(sender)) {
      for (const targetId of this.users.keys()) deliver(targetId);
      return;
    }
    // Whisper: one person only
    if (d.isWhisper && d.targetWhisperId) {
      deliver(d.targetWhisperId);
      return;
    }
    const targets = d.targetSocketIds;
    if (!targets || targets === 'all' || (Array.isArray(targets) && targets.includes('all'))) {
      const channel = sender.channel || 'general';
      for (const [targetId, target] of this.users) {
        if ((target.channel || 'general') === channel) deliver(targetId);
      }
    } else if (Array.isArray(targets)) {
      targets.forEach(deliver);
    } else if (typeof targets === 'string') {
      deliver(targets);
    }
  }
}

// ---------- event handlers (same names as the old Socket.IO server) ----------
Room.prototype.handlers = {
  'ping-check'(id, clientTimestamp) {
    this.sendTo(id, 'pong-check', clientTimestamp);
  },

  'init-user'(id, userData) {
    const rawName = String(userData.name || 'Colleague').trim().slice(0, 60) || 'Colleague';

    // Admin names (Sagar / Admin) must give the correct PIN, checked here on the server.
    let isAdmin = false;
    if (isAdminName(rawName)) {
      const failures = this.pinFailures.get(id) || 0;
      const expected = this.adminPin();
      const given = String(userData.adminPin || '').trim();
      if (failures >= MAX_PIN_TRIES) {
        this.sendTo(id, 'admin-pin-error', { message: 'Too many wrong PIN attempts. Close the page and try again later.', locked: true });
        return;
      }
      if (!expected || given !== expected) {
        this.pinFailures.set(id, failures + 1);
        this.sendTo(id, 'admin-pin-error', {
          message: given ? 'Wrong admin PIN. Please try again.' : 'This name is reserved for the admin. Please enter the admin PIN.'
        });
        return;
      }
      this.pinFailures.delete(id);
      isAdmin = true;
    }

    if (this.isRoomLocked && !isAdmin) {
      this.sendTo(id, 'room-locked-error', { message: 'The voice room is currently locked by the Admin.' });
      return;
    }

    let avatar = '👑';
    let cartoonSticker = '👑 Admin';
    if (isAdmin) {
      if (typeof userData.avatar === 'string' && userData.avatar.startsWith('data:image/')) avatar = userData.avatar;
    } else if (userData.cartoonSticker) {
      cartoonSticker = userData.cartoonSticker;
      avatar = userData.avatar || (String(userData.cartoonSticker).split(' ')[0] || '🧒');
    } else {
      const chosen = CARTOON_AVATAR_STICKERS[Math.floor(Math.random() * CARTOON_AVATAR_STICKERS.length)];
      avatar = chosen.avatar;
      cartoonSticker = chosen.sticker;
    }

    const isRejoin = this.users.has(id);
    const user = {
      socketId: id,
      name: rawName,
      isAdmin,
      color: isAdmin ? '#f59e0b' : (userData.color || '#3b82f6'),
      avatar,
      cartoonSticker,
      isMuted: false,
      isDeafened: false,
      isTalking: false,
      isHandRaised: false,
      talkMode: userData.talkMode || 'ptt',
      presenceStatus: userData.presenceStatus || 'Available 🟢',
      channel: userData.channel || 'general'
    };
    this.users.set(id, user);

    this.sendTo(id, 'user-initialized', user);
    this.sendTo(id, 'online-users', Array.from(this.users.values()));
    if (this.pinnedAnnouncement) this.sendTo(id, 'pinned-message-updated', this.pinnedAnnouncement);
    this.sendTo(id, 'room-lock-changed', { isRoomLocked: this.isRoomLocked });
    if (isRejoin) {
      this.broadcast('user-state-changed', { socketId: id, state: user }, id);
    } else {
      this.broadcast('user-joined', user, id);
    }
  },

  'switch-channel'(id, { channel }) {
    const user = this.users.get(id);
    if (!user) return;
    user.channel = channel || 'general';
    this.broadcast('user-state-changed', { socketId: id, state: { channel: user.channel } });
  },

  // WebRTC signalling relay (kept for compatibility)
  'signal'(id, { targetSocketId, signalData }) {
    const senderUser = this.users.get(id);
    if (targetSocketId && senderUser) {
      this.sendTo(targetSocketId, 'signal', { fromSocketId: id, senderUser, signalData });
    }
  },

  'sideband-whisper-start'(id, { targetWhisperId }) {
    const sender = this.users.get(id);
    if (!sender || !targetWhisperId) return;
    this.sendTo(targetWhisperId, 'sideband-whisper-active', { fromSocketId: id, fromName: sender.name, senderName: sender.name, active: true });
  },
  'sideband-whisper-stop'(id, { targetWhisperId }) {
    const sender = this.users.get(id);
    if (!sender || !targetWhisperId) return;
    this.sendTo(targetWhisperId, 'sideband-whisper-active', { fromSocketId: id, fromName: sender.name, senderName: sender.name, active: false });
  },

  'canvas-draw-stroke'(id, strokeData) {
    this.broadcast('canvas-draw-stroke', { ...strokeData, fromSocketId: id }, id);
  },
  'canvas-laser-pointer'(id, pointerData) {
    this.broadcast('canvas-laser-pointer', { ...pointerData, fromSocketId: id }, id);
  },
  'canvas-clear'(id) {
    this.broadcast('canvas-clear', { fromSocketId: id }, id);
  },

  'admin-priority-intercom-start'(id) {
    const sender = this.users.get(id);
    if (!this.canAdmin(sender)) return;
    this.broadcast('priority-intercom-active', { adminName: sender.name, active: true });
    this.broadcast('priority-intercom-alert', { by: sender.name, active: true }, id);
  },
  'admin-priority-intercom-stop'(id) {
    const sender = this.users.get(id);
    if (!this.canAdmin(sender)) return;
    this.broadcast('priority-intercom-active', { adminName: sender.name, active: false });
    this.broadcast('priority-intercom-alert', { by: sender.name, active: false }, id);
  },

  'update-state'(id, stateUpdate) {
    const user = this.users.get(id);
    if (!user) return;
    for (const key of SELF_EDITABLE) {
      if (stateUpdate[key] !== undefined) user[key] = stateUpdate[key];
    }
    this.broadcast('user-state-changed', {
      socketId: id,
      state: {
        avatar: user.avatar,
        cartoonSticker: user.cartoonSticker,
        isMuted: user.isMuted,
        isDeafened: user.isDeafened,
        isTalking: user.isTalking,
        talkMode: user.talkMode,
        presenceStatus: user.presenceStatus
      }
    });
  },

  'admin-mute-user'(id, { targetSocketId, muteState }) {
    if (!this.canAdmin(this.users.get(id))) return;
    const target = this.users.get(targetSocketId);
    if (!target) return;
    target.isMuted = !!muteState;
    this.sendTo(targetSocketId, 'forced-mute-state', { isMuted: target.isMuted });
    this.broadcast('user-state-changed', { socketId: targetSocketId, state: { isMuted: target.isMuted } });
  },

  'admin-mute-all'(id, { muteState }) {
    if (!this.canAdmin(this.users.get(id))) return;
    for (const [targetId, target] of this.users) {
      if (targetId === id) continue;
      target.isMuted = !!muteState;
      this.sendTo(targetId, 'forced-mute-state', { isMuted: target.isMuted });
      this.broadcast('user-state-changed', { socketId: targetId, state: { isMuted: target.isMuted } });
    }
  },

  'admin-kick-user'(id, { targetSocketId }) {
    if (!this.canAdmin(this.users.get(id))) return;
    if (!this.users.has(targetSocketId)) return;
    this.sendTo(targetSocketId, 'kicked-by-admin', { reason: 'You were disconnected by the Admin.' });
    this.onClose(targetSocketId);
  },

  'admin-toggle-lock'(id) {
    if (!this.canAdmin(this.users.get(id))) return;
    this.isRoomLocked = !this.isRoomLocked;
    this.broadcast('room-lock-changed', { isRoomLocked: this.isRoomLocked });
  },

  'admin-broadcast-siren'(id) {
    const sender = this.users.get(id);
    if (!this.canAdmin(sender)) return;
    this.broadcast('play-admin-siren', { senderName: sender.name }, id);
  },

  // No disk on Cloudflare: the sticker is shared live (as an image data URL) and forgotten after the meeting.
  'admin-upload-sticker'(id, { packId, name, nameTe, category, keywords, fileData }) {
    if (!this.canAdmin(this.users.get(id))) return;
    if (typeof fileData !== 'string' || !fileData.startsWith('data:image/')) return;
    const cleanPack = String(packId || 'brahmanandam-classics').toLowerCase();
    this.broadcast('new-sticker-uploaded', {
      id: `${cleanPack}_${Date.now()}`,
      packId: cleanPack,
      name: name || 'Custom Sticker',
      nameTe: nameTe || '',
      category: category || 'comedy',
      keywords: Array.isArray(keywords) ? keywords : String(keywords || '').split(',').map(k => k.trim()),
      image: fileData,
      sourceType: 'user-provided'
    });
  },

  'send-message'(id, { text, sticker, gifUrl, gifTitle, reactionSticker, fileData, voiceMemo, isPrivate, targetSocketId }) {
    const user = this.users.get(id);
    if (!user) return;
    const messageObj = {
      id: Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      senderId: id,
      senderName: user.name,
      senderColor: user.color,
      isAdmin: user.isAdmin,
      avatar: user.avatar,
      cartoonSticker: user.cartoonSticker || null,
      text: text ? String(text).trim() : '',
      sticker: sticker || null,
      gifUrl: gifUrl || null,
      gifTitle: gifTitle || null,
      reactionSticker: reactionSticker || null,
      fileData: fileData || null,
      voiceMemo: voiceMemo || null,
      isPrivate: !!isPrivate,
      targetSocketId: targetSocketId || null,
      reactions: {},
      timestamp: timeStr()
    };
    if (isPrivate && targetSocketId) {
      this.sendTo(targetSocketId, 'new-message', messageObj);
      if (targetSocketId !== id) this.sendTo(id, 'new-message', messageObj);
    } else {
      this.broadcast('new-message', messageObj);
    }
  },

  'typing'(id, { targetSocketId }) {
    const user = this.users.get(id);
    if (!user) return;
    if (targetSocketId && targetSocketId !== 'all') {
      this.sendTo(targetSocketId, 'user-typing', { socketId: id, name: user.name, isPrivate: true });
    } else {
      this.broadcast('user-typing', { socketId: id, name: user.name, isPrivate: false }, id);
    }
  },
  'stop-typing'(id, { targetSocketId }) {
    if (targetSocketId && targetSocketId !== 'all') {
      this.sendTo(targetSocketId, 'user-stop-typing', { socketId: id });
    } else {
      this.broadcast('user-stop-typing', { socketId: id }, id);
    }
  },

  'add-reaction'(id, { messageId, emoji }) {
    const user = this.users.get(id);
    if (!user) return;
    this.broadcast('reaction-updated', { messageId, emoji, userName: user.name });
  },

  'pin-message'(id, { text }) {
    const sender = this.users.get(id);
    if (!this.canAdmin(sender)) return;
    this.pinnedAnnouncement = text ? { text, pinnedBy: sender.name } : null;
    this.broadcast('pinned-message-updated', this.pinnedAnnouncement);
  },

  'raise-hand'(id) {
    const user = this.users.get(id);
    if (!user) return;
    user.isHandRaised = true;
    user.handRaisedAt = Date.now();
    this.broadcast('hand-status-changed', { socketId: id, isHandRaised: true, userName: user.name, handRaisedAt: user.handRaisedAt });
  },

  'lower-hand'(id, { targetSocketId } = {}) {
    const sender = this.users.get(id);
    if (!sender) return;
    const targetId = (this.canAdmin(sender) && targetSocketId) ? targetSocketId : id;
    const target = this.users.get(targetId);
    if (!target) return;
    target.isHandRaised = false;
    this.broadcast('hand-status-changed', { socketId: targetId, isHandRaised: false, userName: target.name });
  },

  'screen-share-started'(id) {
    const user = this.users.get(id);
    if (!user) return;
    this.broadcast('screen-share-started', { socketId: id, userName: user.name, userAvatar: user.avatar }, id);
  },
  'screen-share-stopped'(id) {
    this.broadcast('screen-share-stopped', { socketId: id }, id);
  },
  'screen-signal'(id, { targetSocketId, signalData }) {
    if (targetSocketId) this.sendTo(targetSocketId, 'screen-signal', { fromSocketId: id, signalData });
  },

  'live-transcription'(id, { text, language, isFinal }) {
    const user = this.users.get(id);
    if (!user || !text || !String(text).trim()) return;
    this.broadcast('live-transcription', {
      socketId: id,
      senderName: user.name,
      senderAvatar: user.avatar,
      cartoonSticker: user.cartoonSticker || null,
      isAdmin: user.isAdmin,
      text: String(text).trim(),
      language: language || 'en-IN',
      isFinal: !!isFinal,
      timestamp: timeStr(true)
    });
  },

  'admin-recall-to-general'(id) {
    const sender = this.users.get(id);
    if (!this.canAdmin(sender)) return;
    for (const u of this.users.values()) u.channel = 'general';
    this.broadcast('room-recalled-to-general', { by: sender.name });
  }
};
