// OfficeTalk socket shim — a tiny Socket.IO-style client over a plain WebSocket.
// It gives app.js the same io() / socket.on() / socket.emit() API it used with Socket.IO,
// but talks to the Cloudflare Durable Object room at /ws.
(function () {
  'use strict';

  var BIN_TAG = 1;
  // Events that are pointless to replay after a reconnect
  var VOLATILE = { 'voice-pcm': 1, 'ping-check': 1, 'typing': 1, 'stop-typing': 1, 'canvas-laser-pointer': 1 };
  var MAX_BUFFER = 50;
  var STALE_MS = 30000; // no traffic for this long while "connected" => reconnect

  function encodeBinary(meta, payload) {
    var metaBytes = new TextEncoder().encode(JSON.stringify(meta));
    var body = payload instanceof Uint8Array ? payload : new Uint8Array(payload || 0);
    var out = new Uint8Array(3 + metaBytes.length + body.length);
    out[0] = BIN_TAG;
    out[1] = (metaBytes.length >> 8) & 0xff;
    out[2] = metaBytes.length & 0xff;
    out.set(metaBytes, 3);
    out.set(body, 3 + metaBytes.length);
    return out;
  }

  function decodeBinary(buf) {
    var u8 = new Uint8Array(buf);
    if (u8.length < 3 || u8[0] !== BIN_TAG) return null;
    var metaLen = (u8[1] << 8) | u8[2];
    var meta = JSON.parse(new TextDecoder().decode(u8.subarray(3, 3 + metaLen)));
    var payload = u8.slice(3 + metaLen).buffer; // own copy as an ArrayBuffer
    return { meta: meta, payload: payload };
  }

  function resolveWsUrl(url) {
    if (typeof url === 'string' && /^(https?|wss?):\/\//i.test(url)) {
      var u = new URL(url);
      var proto = (u.protocol === 'https:' || u.protocol === 'wss:') ? 'wss:' : 'ws:';
      return proto + '//' + u.host + '/ws';
    }
    var p = location.protocol === 'https:' ? 'wss:' : 'ws:';
    return p + '//' + location.host + '/ws';
  }

  function ShimSocket(url, opts) {
    this.url = resolveWsUrl(url);
    this.opts = opts || {};
    this.id = undefined;
    this.connected = false;
    this._handlers = {};
    this._buffer = [];
    this._ws = null;
    this._manualClose = false;
    this._retry = 0;
    this._retryTimer = null;
    this._lastTraffic = 0;
    var self = this;

    window.addEventListener('online', function () { self._reconnectNow(); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') self._reconnectNow();
    });
    setInterval(function () {
      if (self.connected && Date.now() - self._lastTraffic > STALE_MS) {
        try { self._ws.close(4000, 'stale'); } catch (e) {}
      }
    }, 5000);

    this._open();
  }

  ShimSocket.prototype._fire = function (event, data) {
    var list = this._handlers[event];
    if (!list) return;
    list.slice().forEach(function (fn) {
      try { fn(data); } catch (err) { console.error('[socket handler error]', event, err); }
    });
  };

  ShimSocket.prototype._open = function () {
    var self = this;
    var opened = false;
    var ws;
    try {
      ws = new WebSocket(this.url);
    } catch (err) {
      this._fire('connect_error', { message: String(err && err.message || err) });
      this._scheduleReconnect();
      return;
    }
    ws.binaryType = 'arraybuffer';
    this._ws = ws;

    ws.onopen = function () { opened = true; self._lastTraffic = Date.now(); };

    ws.onmessage = function (evt) {
      self._lastTraffic = Date.now();
      if (typeof evt.data !== 'string') {
        var decoded = decodeBinary(evt.data);
        if (decoded && decoded.meta) {
          var d = decoded.meta.d || {};
          d.pcmData = decoded.payload;
          self._fire(decoded.meta.e, d);
        }
        return;
      }
      var msg;
      try { msg = JSON.parse(evt.data); } catch (e) { return; }
      var event = msg[0];
      var data = msg[1];
      if (event === '__welcome') {
        self.id = data.id;
        self.connected = true;
        self._retry = 0;
        self._fire('connect');
        var pending = self._buffer.splice(0);
        pending.forEach(function (frame) { try { ws.send(frame); } catch (e) {} });
        return;
      }
      self._fire(event, data);
    };

    ws.onclose = function (evt) {
      if (self._ws !== ws) return;
      var wasConnected = self.connected;
      self.connected = false;
      self._ws = null;
      if (wasConnected) {
        self._fire('disconnect', evt.reason || 'transport close');
      } else if (!opened) {
        self._fire('connect_error', { message: 'Could not reach the OfficeTalk server' });
      }
      if (!self._manualClose) self._scheduleReconnect();
    };

    ws.onerror = function () { /* onclose follows */ };
  };

  ShimSocket.prototype._scheduleReconnect = function () {
    var self = this;
    if (this._retryTimer || this._manualClose) return;
    var delay = Math.min(5000, 1000 * Math.pow(1.5, this._retry++));
    this._retryTimer = setTimeout(function () {
      self._retryTimer = null;
      if (!self._ws && !self._manualClose) self._open();
    }, delay);
  };

  ShimSocket.prototype._reconnectNow = function () {
    if (this._manualClose || this._ws) return;
    if (this._retryTimer) { clearTimeout(this._retryTimer); this._retryTimer = null; }
    this._retry = 0;
    this._open();
  };

  ShimSocket.prototype.on = function (event, fn) {
    (this._handlers[event] = this._handlers[event] || []).push(fn);
    return this;
  };

  ShimSocket.prototype.once = function (event, fn) {
    var self = this;
    function wrapper(data) { self.off(event, wrapper); fn(data); }
    return this.on(event, wrapper);
  };

  ShimSocket.prototype.off = function (event, fn) {
    var list = this._handlers[event];
    if (!list) return this;
    if (!fn) { delete this._handlers[event]; return this; }
    this._handlers[event] = list.filter(function (h) { return h !== fn; });
    return this;
  };

  ShimSocket.prototype.emit = function (event, data) {
    var frame;
    if (data && data.pcmData && (data.pcmData instanceof ArrayBuffer || ArrayBuffer.isView(data.pcmData))) {
      var meta = {};
      for (var k in data) if (k !== 'pcmData') meta[k] = data[k];
      var bytes = data.pcmData instanceof ArrayBuffer
        ? new Uint8Array(data.pcmData)
        : new Uint8Array(data.pcmData.buffer, data.pcmData.byteOffset, data.pcmData.byteLength);
      frame = encodeBinary({ e: event, d: meta }, bytes);
    } else {
      frame = JSON.stringify([event, data === undefined ? null : data]);
    }

    if (this.connected && this._ws && this._ws.readyState === 1) {
      // Drop live audio if the phone's connection is backed up, instead of building delay
      if (event === 'voice-pcm' && this._ws.bufferedAmount > 64 * 1024) return this;
      try { this._ws.send(frame); } catch (e) {}
    } else if (!VOLATILE[event]) {
      if (this._buffer.length >= MAX_BUFFER) this._buffer.shift();
      this._buffer.push(frame);
    }
    return this;
  };

  ShimSocket.prototype.disconnect = function () {
    this._manualClose = true;
    if (this._retryTimer) { clearTimeout(this._retryTimer); this._retryTimer = null; }
    if (this._ws) { try { this._ws.close(1000, 'client disconnect'); } catch (e) {} }
    return this;
  };
  ShimSocket.prototype.close = ShimSocket.prototype.disconnect;

  ShimSocket.prototype.connect = function () {
    this._manualClose = false;
    this._reconnectNow();
    return this;
  };

  window.io = function (url, opts) {
    if (url && typeof url === 'object') { opts = url; url = undefined; }
    return new ShimSocket(url, opts);
  };
})();
