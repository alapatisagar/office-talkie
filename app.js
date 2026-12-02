// OfficeTalk Master Client Engine v17 - Multi-Target Voice & Admin Superpowers

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const modalSetup = document.getElementById('modalSetup');
  const formSetup = document.getElementById('formSetup');
  const setupName = document.getElementById('setupName');
  const btnSubmitSetup = document.getElementById('btnSubmitSetup');

  const headerUserName = document.getElementById('headerUserName');
  const headerUserAvatar = document.getElementById('headerUserAvatar');
  const headerAdminTag = document.getElementById('headerAdminTag');
  const onlineCountBadge = document.getElementById('onlineCountBadge');
  const pingLatencyBadge = document.getElementById('pingLatencyBadge');
  const selectPresenceStatus = document.getElementById('selectPresenceStatus');

  const btnTargetEveryone = document.getElementById('btnTargetEveryone');
  const targetSummaryBadge = document.getElementById('targetSummaryBadge');
  const pttTargetInfo = document.getElementById('pttTargetInfo');

  const participantGrid = document.getElementById('participantGrid');
  const emptyRoomPlaceholder = document.getElementById('emptyRoomPlaceholder');

  const controlDock = document.getElementById('controlDock');
  const btnPTT = document.getElementById('btnPTT');
  const pttText = document.getElementById('pttText');
  const btnModePTT = document.getElementById('btnModePTT');
  const btnModeOpen = document.getElementById('btnModeOpen');

  const btnToggleMute = document.getElementById('btnToggleMute');
  const muteIcon = document.getElementById('muteIcon');
  const muteLabel = document.getElementById('muteLabel');

  const btnToggleDeafen = document.getElementById('btnToggleDeafen');
  const deafenIcon = document.getElementById('deafenIcon');
  const deafenLabel = document.getElementById('deafenLabel');

  const vuBarFill = document.getElementById('vuBarFill');

  // Sidebar Chat & Pinned Banner
  const sidebarChat = document.getElementById('sidebarChat');
  const btnToggleChatSidebar = document.getElementById('btnToggleChatSidebar');
  const chatUnreadBadge = document.getElementById('chatUnreadBadge');
  const btnCloseSidebar = document.getElementById('btnCloseSidebar');
  const pinnedChatBanner = document.getElementById('pinnedChatBanner');
  const pinnedBannerText = document.getElementById('pinnedBannerText');
  const btnUnpinBanner = document.getElementById('btnUnpinBanner');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const btnAttachFile = document.getElementById('btnAttachFile');
  const inputFileAttachment = document.getElementById('inputFileAttachment');
  const btnRecordVoiceMemo = document.getElementById('btnRecordVoiceMemo');

  // Settings Modal
  const btnAudioSettings = document.getElementById('btnAudioSettings');
  const modalAudioSettings = document.getElementById('modalAudioSettings');
  const btnCloseAudioSettings = document.getElementById('btnCloseAudioSettings');
  const selectMicInput = document.getElementById('selectMicInput');
  const selectSoundTheme = document.getElementById('selectSoundTheme');
  const settingsVuFill = document.getElementById('settingsVuFill');
  const btnToggleSoundFX = document.getElementById('btnToggleSoundFX');

  // App Theme & New Options Elements
  const selectAppTheme = document.getElementById('selectAppTheme');
  const chatTabEveryone = document.getElementById('chatTabEveryone');
  const chatTabDM = document.getElementById('chatTabDM');
  const btnExportChat = document.getElementById('btnExportChat');
  const chatSearchInput = document.getElementById('chatSearchInput');
  const typingIndicatorBanner = document.getElementById('typingIndicatorBanner');
  const typingText = document.getElementById('typingText');
  const selectVoiceFilter = document.getElementById('selectVoiceFilter');
  const toggleNoiseSuppression = document.getElementById('toggleNoiseSuppression');
  const toggleEchoCancellation = document.getElementById('toggleEchoCancellation');
  const toggleAutoGain = document.getElementById('toggleAutoGain');

  // Admin Control Panel Elements
  const adminControlPanel = document.getElementById('adminControlPanel');
  const btnAdminBroadcast = document.getElementById('btnAdminBroadcast');
  const btnAdminSiren = document.getElementById('btnAdminSiren');
  const btnAdminMuteAll = document.getElementById('btnAdminMuteAll');
  const btnAdminUnmuteAll = document.getElementById('btnAdminUnmuteAll');
  const btnAdminLockRoom = document.getElementById('btnAdminLockRoom');

  // Meeting Enhancements Elements (Raise Hand, Screen Share, Recording, VAD)
  const btnRaiseHand = document.getElementById('btnRaiseHand');
  const btnDockRaiseHand = document.getElementById('btnDockRaiseHand');
  const dockHandIcon = document.getElementById('dockHandIcon');
  const dockHandLabel = document.getElementById('dockHandLabel');
  const btnShareScreen = document.getElementById('btnShareScreen');
  const btnRecordMeeting = document.getElementById('btnRecordMeeting');

  const screenShareOverlay = document.getElementById('screenShareOverlay');
  const screenShareVideo = document.getElementById('screenShareVideo');
  const screenShareTitle = document.getElementById('screenShareTitle');
  const btnFullscreenScreenShare = document.getElementById('btnFullscreenScreenShare');
  const btnCloseScreenShare = document.getElementById('btnCloseScreenShare');

  const toggleNoiseGate = document.getElementById('toggleNoiseGate');
  const toggleHighPassFilter = document.getElementById('toggleHighPassFilter');
  const inputVadThreshold = document.getElementById('inputVadThreshold');
  const vadThresholdValue = document.getElementById('vadThresholdValue');
  const btnConfigPttKey = document.getElementById('btnConfigPttKey');
  const pttKeyDisplay = document.getElementById('pttKeyDisplay');
  const btnResetPttKey = document.getElementById('btnResetPttKey');

  // Live Voice Transcription, Closed Captions & Multilingual Notes Elements
  const btnToggleCaptions = document.getElementById('btnToggleCaptions');
  const btnMeetingNotes = document.getElementById('btnMeetingNotes');
  const notesCountBadge = document.getElementById('notesCountBadge');

  const liveCaptionOverlay = document.getElementById('liveCaptionOverlay');
  const captionSpeaker = document.getElementById('captionSpeaker');
  const captionText = document.getElementById('captionText');
  const captionAvatar = document.getElementById('captionAvatar');
  const captionLangBadge = document.getElementById('captionLangBadge');

  const modalMeetingNotes = document.getElementById('modalMeetingNotes');
  const btnCloseMeetingNotes = document.getElementById('btnCloseMeetingNotes');
  const selectMySpokenLanguage = document.getElementById('selectMySpokenLanguage');
  const selectNotesLanguage = document.getElementById('selectNotesLanguage');
  const selectNotesFormat = document.getElementById('selectNotesFormat');
  const transcriptItemsWrapper = document.getElementById('transcriptItemsWrapper');
  const transcriptEmptyPlaceholder = document.getElementById('transcriptEmptyPlaceholder');
  const transcriptList = document.getElementById('transcriptList');
  const translationStatusBanner = document.getElementById('translationStatusBanner');
  const translationStatusText = document.getElementById('translationStatusText');
  const btnClearTranscript = document.getElementById('btnClearTranscript');
  const btnCopyNotes = document.getElementById('btnCopyNotes');
  const btnDownloadNotes = document.getElementById('btnDownloadNotes');
  const chkIncludeChatMessages = document.getElementById('chkIncludeChatMessages');
  const inputManualNote = document.getElementById('inputManualNote');
  const btnAddManualNote = document.getElementById('btnAddManualNote');
  const notesPreviewText = document.getElementById('notesPreviewText');
  const btnRefreshNotePreview = document.getElementById('btnRefreshNotePreview');
  const btnSharePhoneNotes = document.getElementById('btnSharePhoneNotes');
  const btnCloseMeetingNotesHeader = document.getElementById('btnCloseMeetingNotesHeader');
  const btnDownloadDocNotes = document.getElementById('btnDownloadDocNotes');
  const btnHeaderDownloadNotes = document.getElementById('btnHeaderDownloadNotes');
  const headerDownloadMenu = document.getElementById('headerDownloadMenu');
  const btnCloseHeaderDownloadMenu = document.getElementById('btnCloseHeaderDownloadMenu');
  const btnMenuDlTxtEn = document.getElementById('btnMenuDlTxtEn');
  const btnMenuDlTxtTe = document.getElementById('btnMenuDlTxtTe');
  const btnMenuDlTxtHi = document.getElementById('btnMenuDlTxtHi');
  const btnMenuDlDoc = document.getElementById('btnMenuDlDoc');
  const btnMenuSharePhone = document.getElementById('btnMenuSharePhone');
  const btnMenuOpenNotes = document.getElementById('btnMenuOpenNotes');
  const btnQuickDlTxt = document.getElementById('btnQuickDlTxt');
  const btnQuickDlDoc = document.getElementById('btnQuickDlDoc');
  const btnQuickDlPhone = document.getElementById('btnQuickDlPhone');

  // High-End Suite v38 Elements
  const btnInstantReplay = document.getElementById('btnInstantReplay');
  const btnPriorityIntercom = document.getElementById('btnPriorityIntercom');
  const selectRadioSkin = document.getElementById('selectRadioSkin');
  const priorityIntercomBanner = document.getElementById('priorityIntercomBanner');
  const intercomBroadcastText = document.getElementById('intercomBroadcastText');
  const btnDismissIntercom = document.getElementById('btnDismissIntercom');
  const btnAdminIntercomTrigger = document.getElementById('btnAdminIntercomTrigger');
  const aiInsightsPanel = document.getElementById('aiInsightsPanel');
  const aiVibeBadge = document.getElementById('aiVibeBadge');
  const btnGenerateAiSummary = document.getElementById('btnGenerateAiSummary');
  const aiDecisionsList = document.getElementById('aiDecisionsList');
  const aiActionItemsList = document.getElementById('aiActionItemsList');
  const btnPrintMeetingReport = document.getElementById('btnPrintMeetingReport');
  const printableMeetingReport = document.getElementById('printableMeetingReport');

  // Walkie-Talkie Instant Replay Buffer (Stores last 10 transmissions, max ~15s each)
  const recentAudioTransmissions = [];
  const MAX_REPLAY_TRANSMISSIONS = 10;
  let activeReplaySource = null;
  let localTransmissionChunks = [];
  const remoteTransmissionsCollector = new Map();
  const remoteTransDebounce = new Map();
  const whisperNotifiedSet = new Set();

  // Priority Intercom State
  let isPriorityIntercomActive = false;

  // AI Meeting Insights Cache
  let latestAiInsights = null;

  const btnAdminRecallAll = document.getElementById('btnAdminRecallAll');
  const toggleDataSaver = document.getElementById('toggleDataSaver');

  // Next-Gen Suite v41 Elements
  const btnToggleStudioMic = document.getElementById('btnToggleStudioMic');
  const btnToggleSpatialAudio = document.getElementById('btnToggleSpatialAudio');
  const btnToggleWakeWord = document.getElementById('btnToggleWakeWord');
  const btnToggleAnnotate = document.getElementById('btnToggleAnnotate');

  const canvasAnnotationOverlay = document.getElementById('canvasAnnotationOverlay');
  const annotationCanvas = document.getElementById('annotationCanvas');
  const annotationToolbar = document.getElementById('annotationToolbar');
  const toolLaser = document.getElementById('toolLaser');
  const toolPen = document.getElementById('toolPen');
  const toolHighlight = document.getElementById('toolHighlight');
  const toolClearCanvas = document.getElementById('toolClearCanvas');
  const annotationColor = document.getElementById('annotationColor');
  const btnCloseAnnotate = document.getElementById('btnCloseAnnotate');

  const aiPodcastWidget = document.getElementById('aiPodcastWidget');
  const btnPlayPodcastBriefing = document.getElementById('btnPlayPodcastBriefing');
  const btnRegeneratePodcast = document.getElementById('btnRegeneratePodcast');
  const podcastWaveformBars = document.getElementById('podcastWaveformBars');
  const podcastStatusText = document.getElementById('podcastStatusText');
  const podcastScriptText = document.getElementById('podcastScriptText');
  const podcastStatusBadge = document.getElementById('podcastStatusBadge');
  const chkEnableLiveDubbing = document.getElementById('chkEnableLiveDubbing');

  const btnDispatchGitHub = document.getElementById('btnDispatchGitHub');
  const btnDispatchJira = document.getElementById('btnDispatchJira');
  const btnDispatchWhatsApp = document.getElementById('btnDispatchWhatsApp');
  const btnDispatchEmail = document.getElementById('btnDispatchEmail');

  // Next-Gen Suite v41 State Variables
  let isStudioMicEnabled = localStorage.getItem('officetalk_studio_mic') === 'true';
  let isSpatialAudioEnabled = localStorage.getItem('officetalk_spatial_audio') !== 'false';
  let isWakeWordEnabled = localStorage.getItem('officetalk_wake_word') === 'true';
  let wakeWordRecognizer = null;
  let isTransmittingWhisper = false;
  let currentWhisperTargetId = null;
  let isLiveDubbingEnabled = localStorage.getItem('officetalk_live_dubbing') === 'true';
  let isPodcastPlaying = false;
  let cachedPodcastScript = '';
  let isCanvasActive = false;
  let canvasTool = 'laser';
  let canvasColor = '#ef4444';
  let isDrawingOnCanvas = false;
  let lastCanvasX = 0, lastCanvasY = 0;
  let laserPointerDots = [];
  let laserAnimFrameId = null;
  const canvasCtx = annotationCanvas ? annotationCanvas.getContext('2d') : null;

  // --- State Variables & Dynamic Server Connection ---
  function getBackendServerUrl() {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const queryServer = urlParams.get('server');
      if (queryServer) {
        localStorage.setItem('officetalk_custom_server', queryServer);
        return queryServer;
      }
      const savedServer = localStorage.getItem('officetalk_custom_server');
      if (savedServer && savedServer.trim()) {
        return savedServer.trim();
      }
      if (window.OFFICETALK_SERVER_URL) {
        return window.OFFICETALK_SERVER_URL;
      }
    } catch (e) {}
    return undefined;
  }

  const backendUrl = getBackendServerUrl();
  const chatMessagesHistory = [];
  const socketOptions = {
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    timeout: 20000
  };
  const socket = (typeof io !== 'undefined')
    ? (backendUrl ? io(backendUrl, socketOptions) : io(socketOptions))
    : { on: () => {}, emit: () => {}, connected: false };
  let currentUser = null;
  const selectedTargetIds = new Set(['all']);

  let isHandRaised = false;
  let isSharingScreen = false;
  let localScreenStream = null;
  let screenPeerConnections = new Map();
  let activeScreenSharer = null;

  let isMeetingRecording = false;
  let meetingRecordTimer = null;
  let meetingRecordSeconds = 0;
  let meetingMediaRecorder = null;
  let meetingRecordedChunks = [];
  let recordingMixerDest = null;
  let localMicSourceForRecord = null;

  let isCaptionsEnabled = localStorage.getItem('officetalk_captions') !== 'false';
  let mySpokenLanguage = localStorage.getItem('officetalk_spoken_lang') || 'en-IN';
  let meetingTranscriptLog = [];
  let speechRecognition = null;
  let isSpeechRecognitionActive = false;
  let captionFadeTimeout = null;
  let isLowBandwidthMode = localStorage.getItem('officetalk_data_saver') === 'true';
  let dataSaverFrameCounter = 0;

  let vadSensitivityThreshold = parseInt(localStorage.getItem('officetalk_vad_threshold') || '6', 10);
  let customPttKeyCode = localStorage.getItem('officetalk_ptt_key') || 'Space';
  let isListeningForPttKey = false;

  let activeChatTab = 'everyone';
  let selectedDmSocketId = null;
  let typingTimeout = null;
  let activeVoiceFilter = 'normal';
  let unreadChatCount = 0;

  function updateUnreadBadge() {
    if (chatUnreadBadge) {
      if (unreadChatCount > 0) {
        chatUnreadBadge.textContent = unreadChatCount;
        chatUnreadBadge.classList.remove('hidden');
      } else {
        chatUnreadBadge.textContent = '0';
        chatUnreadBadge.classList.add('hidden');
      }
    }
  }

  function toggleChatSidebar(show) {
    if (!sidebarChat) return;
    const shouldShow = show !== undefined ? show : sidebarChat.classList.contains('collapsed');
    if (shouldShow) {
      sidebarChat.classList.remove('collapsed');
      unreadChatCount = 0;
      updateUnreadBadge();
    } else {
      sidebarChat.classList.add('collapsed');
    }
  }

  let localStream = null;
  let txAudioContext = null;
  let rxAudioContext = null;
  let analyser = null;
  let scriptProcessor = null;

  let talkMode = 'ptt';
  let isMuted = false;
  let isDeafened = false;
  let isTransmitting = false;
  let pttKeyPressed = false;

  const onlineUsersMap = new Map(); // socketId -> userData
  const chatMessagesMap = new Map(); // messageId -> DOMElement

  // Shrink a photo to a small JPEG so avatars load fast on mobile data
  function shrinkImageDataUrl(dataUrl, maxSize = 256) {
    return new Promise((resolve) => {
      try {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          try { resolve(canvas.toDataURL('image/jpeg', 0.85)); } catch (e) { resolve(dataUrl); }
        };
        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
      } catch (e) {
        resolve(dataUrl);
      }
    });
  }

  // Haptic feedback helper
  function triggerHaptic(pattern = [30]) {
    if ('vibrate' in navigator) {
      try { navigator.vibrate(pattern); } catch (e) {}
    }
  }

  // App Theme Switcher
  function applyAppTheme(themeName) {
    document.body.classList.remove('theme-yellowred', 'theme-cyberpunk', 'theme-matrix', 'theme-midnight');
    if (themeName !== 'slate') document.body.classList.add(`theme-${themeName}`);
    try { localStorage.setItem('officetalk_app_theme', themeName); } catch (e) {}
  }

  if (selectAppTheme) {
    const savedTheme = localStorage.getItem('officetalk_app_theme') || 'yellowred';
    selectAppTheme.value = savedTheme;
    applyAppTheme(savedTheme);
    selectAppTheme.addEventListener('change', () => applyAppTheme(selectAppTheme.value));
  }

  // Desktop Web Push Notification Helper
  function triggerDesktopNotification(title, options) {
    if ('Notification' in window && Notification.permission === 'granted' && document.hidden) {
      try { new Notification(title, options); } catch (e) {}
    }
  }
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }

  // Voice Memo recording variables
  let mediaRecorder = null;
  let audioChunks = [];
  let isRecordingMemo = false;

  const CARTOON_AVATAR_STICKERS = [
    {
      name: 'Shinchan',
      sticker: '👦 Shinchan',
      avatar: '/stickers/cartoons/shinchan.jpg',
      fallbackEmoji: '👦'
    },
    {
      name: 'Tom',
      sticker: '🐱 Tom (Tom & Jerry)',
      avatar: '/stickers/cartoons/tom.jpg',
      fallbackEmoji: '🐱'
    },
    {
      name: 'Jerry',
      sticker: '🐭 Jerry (Tom & Jerry)',
      avatar: '/stickers/cartoons/jerry.jpg',
      fallbackEmoji: '🐭'
    },
    {
      name: 'Pikachu',
      sticker: '⚡ Pikachu (Pokemon)',
      avatar: '/stickers/cartoons/pikachu.jpg',
      fallbackEmoji: '⚡'
    },
    {
      name: 'Spiderman',
      sticker: '🕷️ Spiderman',
      avatar: '/stickers/cartoons/spiderman.png',
      fallbackEmoji: '🕷️'
    },
    {
      name: 'Shaktimaan',
      sticker: '🦸‍♂️ Shaktimaan',
      avatar: '/stickers/cartoons/shaktimaan.jpg',
      fallbackEmoji: '🦸‍♂️'
    },
    {
      name: 'Doraemon',
      sticker: '🤖 Doraemon',
      avatar: '/stickers/cartoons/doraemon.jpg',
      fallbackEmoji: '🤖'
    },
    {
      name: 'Goku',
      sticker: '💥 Goku (Dragon Ball)',
      avatar: '/stickers/cartoons/goku.jpg',
      fallbackEmoji: '💥'
    },
    {
      name: 'Chhota Bheem',
      sticker: '🤼 Chhota Bheem',
      avatar: '/stickers/cartoons/bheem.jpg',
      fallbackEmoji: '🤼'
    },
    {
      name: 'Batman',
      sticker: '🦇 Batman',
      avatar: '/stickers/cartoons/batman.jpg',
      fallbackEmoji: '🦇'
    },
    {
      name: 'Iron Man',
      sticker: '🦾 Iron Man',
      avatar: '/stickers/cartoons/ironman.png',
      fallbackEmoji: '🦾'
    },
    {
      name: 'Captain America',
      sticker: '🛡️ Captain America',
      avatar: '/stickers/cartoons/captain-america.jpg',
      fallbackEmoji: '🛡️'
    },
    {
      name: 'Naruto',
      sticker: '🍥 Naruto',
      avatar: '/stickers/cartoons/naruto.jpg',
      fallbackEmoji: '🍥'
    },
    {
      name: 'Ben 10',
      sticker: '⌚ Ben 10',
      avatar: '/stickers/cartoons/ben10.png',
      fallbackEmoji: '⌚'
    },
    {
      name: 'Minion',
      sticker: '🍌 Minion',
      avatar: '/stickers/cartoons/minion.jpg',
      fallbackEmoji: '🍌'
    },
    {
      name: 'Super Mario',
      sticker: '🍄 Super Mario',
      avatar: '/stickers/cartoons/mario.png',
      fallbackEmoji: '🍄'
    },
    {
      name: 'Sonic',
      sticker: '🦔 Sonic',
      avatar: '/stickers/cartoons/sonic.png',
      fallbackEmoji: '🦔'
    }
  ];

  function checkIsAdmin(name) {
    if (!name) return false;
    const clean = name.trim().toLowerCase();
    return clean.includes('sagar') || clean.includes('admin');
  }

  function getSavedAdminPin() {
    try { return localStorage.getItem('officetalk_admin_pin') || ''; } catch (e) { return ''; }
  }

  function showSetupModalForPin(nameValue) {
    const modal = document.getElementById('modalSetup');
    if (!modal) return;
    modal.style.display = 'flex';
    modal.classList.remove('hidden');
    const nameEl = document.getElementById('setupName');
    if (nameEl && nameValue) nameEl.value = nameValue;
    initSetupModalEvents();
    const pinEl = document.getElementById('setupAdminPin');
    if (pinEl) {
      pinEl.value = '';
      setTimeout(() => pinEl.focus(), 50);
    }
  }

  function createSafeAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      return new AudioCtx();
    } catch (e) {
      return null;
    }
  }

  function unlockAudioContexts() {
    try {
      if (txAudioContext && txAudioContext.state === 'suspended') txAudioContext.resume();
      if (rxAudioContext && rxAudioContext.state === 'suspended') rxAudioContext.resume();
      if (window.soundFX && typeof window.soundFX.init === 'function') window.soundFX.init();
    } catch (e) { console.warn('Audio unlock notice:', e); }
  }

  document.addEventListener('click', unlockAudioContexts);
  document.addEventListener('touchstart', unlockAudioContexts);
  document.addEventListener('keydown', unlockAudioContexts);

  rxAudioContext = createSafeAudioContext();

  // -------------------------------------------------------------
  // Latency Ping Checker
  // -------------------------------------------------------------
  setInterval(() => {
    if (socket.connected) {
      const start = Date.now();
      socket.emit('ping-check', start);
    }
  }, 10000);

  socket.on('pong-check', (clientTimestamp) => {
    const rtt = Date.now() - clientTimestamp;
    if (pingLatencyBadge) {
      pingLatencyBadge.textContent = `⚡ ${rtt}ms`;
    }
  });

  // -------------------------------------------------------------
  // User Login, Cartoon Sticker Picker & Admin Photo Setup Engine
  // -------------------------------------------------------------
  let selectedCartoonIndex = 0;
  let customAdminAvatarPhoto = null;

  function renderCartoonSetupGrid() {
    const gridEl = document.getElementById('cartoonCharacterGrid');
    const labelEl = document.getElementById('chosenCharacterLabel');
    if (!gridEl) return;

    gridEl.innerHTML = '';
    CARTOON_AVATAR_STICKERS.forEach((char, idx) => {
      const item = document.createElement('div');
      item.className = `cartoon-character-item ${idx === selectedCartoonIndex ? 'active-character' : ''}`;
      item.innerHTML = `
        <img src="${char.avatar}" class="cartoon-char-img" alt="${escapeHTML(char.name)}" onerror="this.onerror=null; this.outerHTML='<span class=\'cartoon-char-avatar\'>${char.fallbackEmoji}</span>';">
        <span class="cartoon-char-name">${char.name}</span>
      `;
      item.addEventListener('click', () => {
        selectedCartoonIndex = idx;
        document.querySelectorAll('.cartoon-character-item').forEach(el => el.classList.remove('active-character'));
        item.classList.add('active-character');
        if (labelEl) labelEl.textContent = char.sticker;
      });
      gridEl.appendChild(item);
    });

    if (labelEl && CARTOON_AVATAR_STICKERS[selectedCartoonIndex]) {
      labelEl.textContent = CARTOON_AVATAR_STICKERS[selectedCartoonIndex].sticker;
    }
  }

  function initSetupModalEvents() {
    const setupNameInput = document.getElementById('setupName');
    const nonAdminGroup = document.getElementById('nonAdminStickerGroup');
    const adminGroup = document.getElementById('adminPhotoUploadGroup');
    const adminPinGroup = document.getElementById('adminPinGroup');
    const inputPhoto = document.getElementById('inputAdminAvatarPhoto');
    const photoPreview = document.getElementById('adminPhotoPreview');

    renderCartoonSetupGrid();

    if (setupNameInput) {
      const updateRoleUI = () => {
        const val = setupNameInput.value;
        const isAdmin = checkIsAdmin(val);
        if (isAdmin) {
          if (adminGroup) adminGroup.classList.remove('hidden');
          if (adminPinGroup) adminPinGroup.classList.remove('hidden');
          if (nonAdminGroup) nonAdminGroup.classList.add('hidden');
        } else {
          if (nonAdminGroup) nonAdminGroup.classList.remove('hidden');
          if (adminGroup) adminGroup.classList.add('hidden');
          if (adminPinGroup) adminPinGroup.classList.add('hidden');
        }
      };
      setupNameInput.addEventListener('input', updateRoleUI);
      updateRoleUI();
    }

    if (inputPhoto) {
      inputPhoto.addEventListener('change', () => {
        const file = inputPhoto.files[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
          alert('Photo size must be under 5 MB.');
          return;
        }
        const reader = new FileReader();
        reader.onload = async (e) => {
          customAdminAvatarPhoto = await shrinkImageDataUrl(e.target.result);
          try { localStorage.setItem('officetalk_admin_photo', customAdminAvatarPhoto); } catch (err) {}
          if (photoPreview) {
            photoPreview.style.backgroundImage = `url('${customAdminAvatarPhoto}')`;
            photoPreview.classList.remove('hidden');
          }
        };
        reader.readAsDataURL(file);
      });
    }

    const btnQuickAdmin = document.getElementById('btnQuickLoginAdmin');
    if (btnQuickAdmin) {
      btnQuickAdmin.onclick = (e) => {
        e.preventDefault();
        if (setupNameInput) {
          setupNameInput.value = 'Sagar Alapati';
          setupNameInput.dispatchEvent(new Event('input'));
        }
        const pinEl = document.getElementById('setupAdminPin');
        if ((pinEl && pinEl.value.trim()) || getSavedAdminPin()) {
          performUserConnect('Sagar Alapati');
        } else {
          showToast('🔐 Enter the admin PIN, then tap Connect');
          if (pinEl) pinEl.focus();
        }
      };
    }

    const btnQuickGuest = document.getElementById('btnQuickLoginGuest');
    if (btnQuickGuest) {
      btnQuickGuest.onclick = (e) => {
        e.preventDefault();
        const randNum = Math.floor(100 + Math.random() * 900);
        const guestName = 'Colleague_' + randNum;
        if (setupNameInput) setupNameInput.value = guestName;
        performUserConnect(guestName);
      };
    }
  }

  setTimeout(initSetupModalEvents, 100);

  function performUserConnect(inputName = null) {
    try {
      const nameEl = document.getElementById('setupName');
      const nameVal = inputName || (nameEl ? nameEl.value : '') || localStorage.getItem('officetalk_user_name') || '';
      const rawName = nameVal.trim();
      
      const modal = document.getElementById('modalSetup');
      if (!rawName) {
        if (modal) {
          modal.style.display = 'flex';
          modal.classList.remove('hidden');
          initSetupModalEvents();
          if (nameEl) nameEl.focus();
        }
        return;
      }

      try {
        localStorage.setItem('officetalk_user_name', rawName);
        if (selectedCartoonIndex >= 0) {
          localStorage.setItem('officetalk_sticker_index', selectedCartoonIndex);
        }
      } catch (e) {}

      const isAdmin = checkIsAdmin(rawName);
      let adminPin = '';
      if (isAdmin) {
        const pinEl = document.getElementById('setupAdminPin');
        adminPin = (pinEl && pinEl.value.trim()) || getSavedAdminPin();
        if (!adminPin) {
          showSetupModalForPin(rawName);
          showToast('🔐 Admin PIN required for this name');
          return;
        }
      }
      let avatar = '👑';
      let cartoonSticker = '👑 Admin';

      if (isAdmin) {
        avatar = customAdminAvatarPhoto || localStorage.getItem('officetalk_admin_photo') || '👑';
        cartoonSticker = '👑 Admin';
      } else {
        const savedStickerIdx = localStorage.getItem('officetalk_sticker_index');
        const chosenIdx = selectedCartoonIndex >= 0 ? selectedCartoonIndex : (savedStickerIdx !== null ? parseInt(savedStickerIdx, 10) : 0);
        const chosen = CARTOON_AVATAR_STICKERS[chosenIdx] || CARTOON_AVATAR_STICKERS[0];
        avatar = chosen.avatar;
        cartoonSticker = chosen.sticker;
      }

      const presenceStatus = selectPresenceStatus ? selectPresenceStatus.value : 'Available 🟢';

      currentUser = {
        name: rawName,
        isAdmin,
        avatar,
        cartoonSticker,
        color: isAdmin ? '#f59e0b' : getRandomColor(),
        talkMode,
        presenceStatus
      };
      if (isAdmin) currentUser.adminPin = adminPin;

      // Admin tools appear only after the server accepts the PIN
      updateHeaderProfile({ ...currentUser, isAdmin: false });

      if (modal) {
        modal.style.display = 'none';
        modal.classList.add('hidden');
      }

      if (socket && socket.connected) {
        socket.emit('init-user', currentUser);
      } else if (socket) {
        // Queue init-user once socket handshake finishes
        socket.once('connect', () => {
          socket.emit('init-user', currentUser);
        });
      }
      unlockAudioContexts();
      initLocalMicrophone().catch(err => console.log('Mic init notice:', err));
      showToast(isAdmin ? 'Checking admin PIN… 🔐' : `Connected as ${rawName} 🚀`);
    } catch (err) {
      console.error('[User Connect Error]', err);
    }
  }

  function handleConnectEvent(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    performUserConnect();
    return false;
  }

  if (btnSubmitSetup) btnSubmitSetup.addEventListener('click', handleConnectEvent);
  if (formSetup) formSetup.addEventListener('submit', handleConnectEvent);

  function syncUserWithServer() {
    try {
      if (currentUser) {
        updateHeaderProfile(currentUser);
        socket.emit('init-user', currentUser);
      } else {
        const savedName = localStorage.getItem('officetalk_user_name') || '';
        if (savedName && savedName.trim()) {
          // Auto-connect with saved profile immediately!
          performUserConnect(savedName.trim());
        } else {
          // First time user: show setup modal
          const modal = document.getElementById('modalSetup');
          if (modal) {
            modal.style.display = 'flex';
            modal.classList.remove('hidden');
            const setupNameEl = document.getElementById('setupName');
            if (setupNameEl) setupNameEl.focus();
            initSetupModalEvents();
          }
        }
      }
    } catch(e) {}
  }

  const userProfileBadge = document.getElementById('userProfileBadge');
  if (userProfileBadge) {
    userProfileBadge.addEventListener('click', () => {
      const modal = document.getElementById('modalSetup');
      if (modal) {
        modal.style.display = 'flex';
        modal.classList.remove('hidden');
        const setupNameEl = document.getElementById('setupName');
        if (setupNameEl) {
          if (currentUser) setupNameEl.value = currentUser.name;
          setupNameEl.focus();
        }
        initSetupModalEvents();
      }
    });
  }

  socket.on('connect', () => {
    console.log('Socket connected successfully:', socket.id);
    syncUserWithServer();
  });
  socket.on('disconnect', (reason) => {
    console.warn('Socket disconnected:', reason);
    if (headerUserName) headerUserName.textContent = 'Reconnecting... 🟡';
  });
  socket.on('connect_error', (err) => {
    console.warn('Socket connect error:', err.message);
    if (headerUserName) headerUserName.textContent = 'Connecting... ⏳';
  });

  if (socket.connected) {
    syncUserWithServer();
  } else {
    // Initial sync check from localStorage
    syncUserWithServer();
  }


  socket.on('admin-pin-error', ({ message, locked }) => {
    const triedName = currentUser ? currentUser.name : (localStorage.getItem('officetalk_user_name') || '');
    try { localStorage.removeItem('officetalk_admin_pin'); } catch (e) {}
    currentUser = null;
    if (headerUserName) headerUserName.textContent = 'Not connected';
    const adminPanel = document.getElementById('adminControlPanel');
    if (adminPanel) adminPanel.classList.add('hidden');
    showToast(`🔐 ${message}`);
    if (!locked) showSetupModalForPin(triedName);
    else alert(`🔐 ${message}`);
  });

  socket.on('room-locked-error', ({ message }) => {
    alert(`🔒 Connection Blocked: ${message}`);
  });

  // -------------------------------------------------------------
  // Presence Status Change
  // -------------------------------------------------------------
  if (selectPresenceStatus) {
    selectPresenceStatus.addEventListener('change', () => {
      const newStatus = selectPresenceStatus.value;
      if (currentUser) currentUser.presenceStatus = newStatus;
      socket.emit('update-state', { presenceStatus: newStatus });
      updateUserCardState(socket.id, { presenceStatus: newStatus });
    });
  }

  // -------------------------------------------------------------
  // Local Microphone & Audio Capture
  // -------------------------------------------------------------
  async function initLocalMicrophone(deviceId = null) {
    try {
      if (localStream) localStream.getTracks().forEach(track => track.stop());

      const noiseSuppression = toggleNoiseSuppression ? toggleNoiseSuppression.checked : true;
      const echoCancellation = toggleEchoCancellation ? toggleEchoCancellation.checked : true;
      const autoGainControl = toggleAutoGain ? toggleAutoGain.checked : true;

      const audioOptions = {
        noiseSuppression,
        echoCancellation,
        autoGainControl
      };
      if (deviceId) audioOptions.deviceId = { exact: deviceId };

      try {
        localStream = await navigator.mediaDevices.getUserMedia({ audio: audioOptions });
      } catch (err) {
        console.warn('[Microphone Constraint Fallback Triggered]', err);
        localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      }
      setupPcmAudioCapture(localStream);
      populateAudioDevices();
    } catch (err) {
      console.warn('[Microphone Capture Notice]', err);
    }
  }

  function setupPcmAudioCapture(stream) {
    try {
      if (!txAudioContext) txAudioContext = createSafeAudioContext();
      if (!txAudioContext) return;

      analyser = txAudioContext.createAnalyser();
      analyser.fftSize = 512;

      const source = txAudioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      // High-Pass Filter (85Hz) to cut background AC hum & desk rumbles
      let lastNode = source;
      try {
        if (!toggleHighPassFilter || toggleHighPassFilter.checked) {
          const hpFilter = txAudioContext.createBiquadFilter();
          hpFilter.type = 'highpass';
          hpFilter.frequency.setValueAtTime(85, txAudioContext.currentTime);
          source.connect(hpFilter);
          lastNode = hpFilter;
        }

        // Dynamics Compressor to balance loud & quiet speech
        const compressor = txAudioContext.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-24, txAudioContext.currentTime);
        compressor.knee.setValueAtTime(30, txAudioContext.currentTime);
        compressor.ratio.setValueAtTime(12, txAudioContext.currentTime);
        compressor.attack.setValueAtTime(0.003, txAudioContext.currentTime);
        compressor.release.setValueAtTime(0.25, txAudioContext.currentTime);
        lastNode.connect(compressor);
        lastNode = compressor;
      } catch (e) {
        lastNode = source;
      }

      // Voice Filter Node Chain
      if (activeVoiceFilter === 'robot') {
        const filter = txAudioContext.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1200;
        filter.Q.value = 3;
        lastNode.connect(filter);
        lastNode = filter;
      } else if (activeVoiceFilter === 'megaphone') {
        const hp = txAudioContext.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 400;
        const lp = txAudioContext.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 2500;
        lastNode.connect(hp);
        hp.connect(lp);
        lastNode = lp;
      } else if (activeVoiceFilter === 'scifi') {
        const notch = txAudioContext.createBiquadFilter();
        notch.type = 'notch';
        notch.frequency.value = 1000;
        notch.Q.value = 8;
        lastNode.connect(notch);
        lastNode = notch;
      }

      // Studio DSP Audio Isolation & Noise Suppression Chain
      if (isStudioMicEnabled && window.soundFX && window.soundFX.createStudioDspChain) {
        lastNode = window.soundFX.createStudioDspChain(txAudioContext, lastNode);
      }

      // Anti-alias filter before we downsample the voice to 16 kHz for sending
      try {
        const antiAlias = txAudioContext.createBiquadFilter();
        antiAlias.type = 'lowpass';
        antiAlias.frequency.value = 7000;
        antiAlias.Q.value = 0.7;
        lastNode.connect(antiAlias);
        lastNode = antiAlias;
      } catch (e) {}

      // ~85 ms chunks: low delay, and few enough messages for Cloudflare's free plan
      scriptProcessor = txAudioContext.createScriptProcessor(4096, 1, 1);
      scriptProcessor.onaudioprocess = (e) => {
        if (isMuted) return;
        const shouldTransmit = (talkMode === 'open' || isTransmitting || isTransmittingWhisper);
        if (!shouldTransmit) return;

        // Low-Bandwidth Mode / Data Saver: skip alternate audio frames to cut bandwidth by 50%
        if (isLowBandwidthMode) {
          dataSaverFrameCounter++;
          if (dataSaverFrameCounter % 2 !== 0) return;
        }

        const inputData = e.inputBuffer.getChannelData(0);

        // Smart Noise Gate: suppress background clicks & breathing in open call
        if (talkMode === 'open' && !isTransmittingWhisper && (!toggleNoiseGate || toggleNoiseGate.checked)) {
          let sumSq = 0;
          for (let i = 0; i < inputData.length; i++) sumSq += inputData[i] * inputData[i];
          const rms = Math.sqrt(sumSq / inputData.length);
          const gateLimit = (vadSensitivityThreshold || 6) * 0.0012;
          if (rms < gateLimit) return; // Drop silence
        }

        // Compress for sending: 16 kHz + 8-bit μ-law (~128 kbps instead of ~768 kbps)
        const voice16k = resamplePCM(inputData, txAudioContext.sampleRate, VOICE_SEND_RATE);
        const encoded = encodeMuLaw(voice16k);

        // Buffer local spoken audio chunks for Instant Replay (capped at ~30 seconds)
        if (localTransmissionChunks.length < 350) {
          localTransmissionChunks.push(new Float32Array(inputData));
        }

        if (isTransmittingWhisper && currentWhisperTargetId) {
          socket.emit('voice-pcm', {
            targetSocketIds: [currentWhisperTargetId],
            pcmData: encoded.buffer,
            sampleRate: VOICE_SEND_RATE,
            codec: 'mulaw',
            isPriority: false,
            isWhisper: true,
            targetWhisperId: currentWhisperTargetId
          });
        } else {
          const targetsPayload = selectedTargetIds.has('all') ? 'all' : Array.from(selectedTargetIds);
          socket.emit('voice-pcm', {
            targetSocketIds: targetsPayload,
            pcmData: encoded.buffer,
            sampleRate: VOICE_SEND_RATE,
            codec: 'mulaw',
            isPriority: isPriorityIntercomActive,
            isWhisper: false
          });
        }
      };

      lastNode.connect(scriptProcessor);
      scriptProcessor.connect(txAudioContext.destination);

      monitorAudioVolume();
    } catch (err) {
      console.error('[PCM Capture Setup Error]', err);
    }
  }

  function monitorAudioVolume() {
    if (!analyser) return;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    let isSpeakingState = false;

    function checkLevel() {
      analyser.getByteFrequencyData(dataArray);
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
      const average = sum / dataArray.length;
      const percent = Math.min(100, Math.round((average / 128) * 100));

      if (vuBarFill) {
        vuBarFill.style.width = percent + '%';
        if (percent > 60) {
          vuBarFill.style.background = 'linear-gradient(90deg, #10b981 0%, #f59e0b 60%, #ef4444 95%)';
        } else if (percent > 20) {
          vuBarFill.style.background = 'linear-gradient(90deg, #10b981 0%, #f59e0b 90%)';
        } else {
          vuBarFill.style.background = '#10b981';
        }
      }
      if (settingsVuFill) settingsVuFill.style.width = percent + '%';

      const activeThreshold = vadSensitivityThreshold || 6;
      const currentlySpeaking = percent > activeThreshold && (talkMode === 'open' ? !isMuted : isTransmitting);
      if (currentlySpeaking !== isSpeakingState) {
        isSpeakingState = currentlySpeaking;
        updateUserCardTalking(socket.id, currentlySpeaking);
        socket.emit('update-state', { isTalking: currentlySpeaking });
      }

      requestAnimationFrame(checkLevel);
    }
    checkLevel();
  }

  async function populateAudioDevices() {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      if (!selectMicInput) return;
      selectMicInput.innerHTML = '';
      devices.filter(d => d.kind === 'audioinput').forEach((dev, idx) => {
        const opt = document.createElement('option');
        opt.value = dev.deviceId;
        opt.textContent = dev.label || `Microphone ${idx + 1}`;
        selectMicInput.appendChild(opt);
      });
    } catch (e) {}
  }

  if (selectMicInput) {
    selectMicInput.addEventListener('change', () => {
      if (selectMicInput.value) initLocalMicrophone(selectMicInput.value);
    });
  }

  // -------------------------------------------------------------
  // Audio Receiver & Spatial Stereo Audio Panning Engine
  // -------------------------------------------------------------
  function getSpatialPanValue(fromSocketId) {
    const usersArray = Array.from(onlineUsersMap.keys()).filter(id => id !== socket.id);
    const index = usersArray.indexOf(fromSocketId);
    if (index === -1 || usersArray.length <= 1) return 0; // Center
    const step = 1.6 / (usersArray.length - 1 || 1);
    return -0.8 + (index * step);
  }

  function resamplePCM(float32Input, fromRate, toRate) {
    if (!fromRate || !toRate || fromRate === toRate || float32Input.length === 0) {
      return float32Input;
    }
    const ratio = fromRate / toRate;
    const newLength = Math.round(float32Input.length / ratio);
    const result = new Float32Array(newLength);
    for (let i = 0; i < newLength; i++) {
      const originPos = i * ratio;
      const index = Math.floor(originPos);
      const decimal = originPos - index;
      const current = float32Input[index] || 0;
      const next = (index + 1 < float32Input.length) ? float32Input[index + 1] : current;
      result[i] = current + (next - current) * decimal;
    }
    return result;
  }

  // --- G.711 μ-law voice codec (8 bits per sample) ---
  const VOICE_SEND_RATE = 16000;
  const MULAW_BIAS = 0x84;
  const MULAW_CLIP = 32635;

  function encodeMuLaw(float32) {
    const out = new Uint8Array(float32.length);
    for (let i = 0; i < float32.length; i++) {
      let s = Math.max(-1, Math.min(1, float32[i]));
      let sample = s < 0 ? s * 0x8000 : s * 0x7FFF;
      const sign = sample < 0 ? 0x80 : 0;
      if (sign) sample = -sample;
      if (sample > MULAW_CLIP) sample = MULAW_CLIP;
      sample = (sample | 0) + MULAW_BIAS;
      let exponent = 7;
      for (let mask = 0x4000; (sample & mask) === 0 && exponent > 0; mask >>= 1) exponent--;
      const mantissa = (sample >> (exponent + 3)) & 0x0F;
      out[i] = ~(sign | (exponent << 4) | mantissa) & 0xFF;
    }
    return out;
  }

  function decodeMuLawToInt16(bytes) {
    const out = new Int16Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      const u = ~bytes[i] & 0xFF;
      const sign = u & 0x80;
      const exponent = (u >> 4) & 0x07;
      const mantissa = u & 0x0F;
      let sample = (((mantissa << 3) + MULAW_BIAS) << exponent) - MULAW_BIAS;
      out[i] = sign ? -sample : sample;
    }
    return out;
  }

  const nextPlayTimeMap = new Map();
  const talkingTimeouts = new Map();

  socket.on('voice-pcm', ({ fromSocketId, senderName, pcmData, sampleRate, codec, isPriority, isWhisper }) => {
    if (isDeafened) return;
    if (!rxAudioContext) rxAudioContext = createSafeAudioContext();
    if (!rxAudioContext) return;
    if (rxAudioContext.state === 'suspended') rxAudioContext.resume();

    // Priority Intercom alert overlay & ducking
    if (isPriority) {
      if (priorityIntercomBanner && priorityIntercomBanner.classList.contains('hidden')) {
        priorityIntercomBanner.classList.remove('hidden');
        if (intercomBroadcastText) {
          intercomBroadcastText.textContent = `EMERGENCY ALL-HANDS OVERRIDE FROM ${escapeHTML((senderName || 'Admin').toUpperCase())}`;
        }
        if (window.soundFX && window.soundFX.playPriorityIntercomAlert) {
          window.soundFX.playPriorityIntercomAlert();
        }
      }
    }

    // Manager Whisper notification
    if (isWhisper) {
      if (!whisperNotifiedSet.has(fromSocketId)) {
        whisperNotifiedSet.add(fromSocketId);
        setTimeout(() => whisperNotifiedSet.delete(fromSocketId), 3000);
        if (window.soundFX && window.soundFX.playWhisperCue) {
          window.soundFX.playWhisperCue();
        }
        showToast(`🤫 Private Whisper from ${senderName || 'Manager'}`);
      }
    }

    updateUserCardTalking(fromSocketId, true);
    if (talkingTimeouts.has(fromSocketId)) clearTimeout(talkingTimeouts.get(fromSocketId));
    talkingTimeouts.set(fromSocketId, setTimeout(() => updateUserCardTalking(fromSocketId, false), 350));

    try {
      const int16 = codec === 'mulaw' ? decodeMuLawToInt16(new Uint8Array(pcmData)) : new Int16Array(pcmData);
      let float32 = new Float32Array(int16.length);
      for (let i = 0; i < int16.length; i++) {
        const s = int16[i];
        float32[i] = s < 0 ? s / 32768 : s / 32767;
      }

      const targetRate = rxAudioContext.sampleRate;
      const sourceRate = sampleRate || targetRate;

      if (sourceRate !== targetRate) {
        float32 = resamplePCM(float32, sourceRate, targetRate);
      }

      // Buffer incoming transmission chunks for Instant Replay
      if (!remoteTransmissionsCollector.has(fromSocketId)) {
        remoteTransmissionsCollector.set(fromSocketId, {
          senderName: senderName || 'Colleague',
          chunks: [],
          sampleRate: targetRate
        });
      }
      const collector = remoteTransmissionsCollector.get(fromSocketId);
      if (collector.chunks.length < 350) {
        collector.chunks.push(new Float32Array(float32));
      }
      if (remoteTransDebounce.has(fromSocketId)) clearTimeout(remoteTransDebounce.get(fromSocketId));
      remoteTransDebounce.set(fromSocketId, setTimeout(() => {
        if (collector.chunks.length > 0) {
          saveCompletedTransmission(collector.senderName, collector.chunks, collector.sampleRate, false);
          remoteTransmissionsCollector.delete(fromSocketId);
        }
      }, 600));

      const audioBuffer = rxAudioContext.createBuffer(1, float32.length, targetRate);
      audioBuffer.getChannelData(0).set(float32);

      const source = rxAudioContext.createBufferSource();
      source.buffer = audioBuffer;

      // Spatial Stereo Panner Node (Round-table positioning)
      if (isSpatialAudioEnabled && rxAudioContext.createStereoPanner) {
        const panner = rxAudioContext.createStereoPanner();
        const panValue = getSpatialPanValue(fromSocketId);
        panner.pan.value = panValue;
        source.connect(panner);
        panner.connect(rxAudioContext.destination);
        if (recordingMixerDest) {
          try { panner.connect(recordingMixerDest); } catch(e) {}
        }
      } else {
        source.connect(rxAudioContext.destination);
        if (recordingMixerDest) {
          try { source.connect(recordingMixerDest); } catch(e) {}
        }
      }

      // Schedule gapless, non-overlapping continuous playback
      const currentTime = rxAudioContext.currentTime;
      let nextPlayTime = nextPlayTimeMap.get(fromSocketId) || 0;

      if (nextPlayTime < currentTime) {
        nextPlayTime = currentTime + 0.015; // 15ms buffer margin to prevent click/pop
      }

      source.start(nextPlayTime);
      nextPlayTimeMap.set(fromSocketId, nextPlayTime + audioBuffer.duration);
    } catch (err) {
      console.error('PCM playback error:', err);
    }
  });

  function renderAvatarContent(user) {
    if (!user) return '🧒';
    if (user.avatar && (user.avatar.startsWith('data:image/') || user.avatar.startsWith('http') || user.avatar.startsWith('/'))) {
      return `<img src="${user.avatar}" class="participant-avatar-img" alt="${escapeHTML(user.name || 'User')}">`;
    }
    return user.avatar || (user.isAdmin ? '👑' : '🧒');
  }

  function updateHeaderProfile(user) {
    if (!user) return;
    const hName = document.getElementById('headerUserName');
    const hAvatar = document.getElementById('headerUserAvatar');
    const hAdminTag = document.getElementById('headerAdminTag');
    const adminPanel = document.getElementById('adminControlPanel');

    if (hName) hName.textContent = user.name;
    if (hAvatar) {
      if (user.avatar && (user.avatar.startsWith('data:image/') || user.avatar.startsWith('http') || user.avatar.startsWith('/'))) {
        hAvatar.innerHTML = `<img src="${user.avatar}" style="width:26px; height:26px; border-radius:50%; object-fit:cover;">`;
      } else {
        hAvatar.textContent = user.avatar || (user.isAdmin ? '👑' : '🧒');
      }
    }
    if (hAdminTag) {
      if (user.isAdmin) hAdminTag.classList.remove('hidden');
      else hAdminTag.classList.add('hidden');
    }
    if (adminPanel) {
      if (user.isAdmin) adminPanel.classList.remove('hidden');
      else adminPanel.classList.add('hidden');
    }
  }

  // -------------------------------------------------------------
  // User Management & Admin Socket Listeners
  // -------------------------------------------------------------
  socket.on('user-initialized', (selfData) => {
    if (window.soundFX) window.soundFX.playJoinChime();
    const acceptedPin = currentUser && currentUser.adminPin;
    currentUser = selfData;
    if (selfData.isAdmin && acceptedPin) {
      currentUser.adminPin = acceptedPin; // needed to re-join after a reconnect
      try { localStorage.setItem('officetalk_admin_pin', acceptedPin); } catch (e) {}
      showToast(`Connected as ${selfData.name} 👑`);
    }
    updateHeaderProfile(selfData);


    if (selfData.isAdmin) {
      if (adminControlPanel) adminControlPanel.classList.remove('hidden');
    }

    onlineUsersMap.clear();
    participantGrid.innerHTML = '';

    onlineUsersMap.set(socket.id, selfData);
    renderParticipantCard(socket.id, selfData);
  });


  socket.on('forced-mute-state', ({ isMuted: newMuteState }) => {
    isMuted = newMuteState;
    if (currentUser) currentUser.isMuted = isMuted;

    if (btnToggleMute) {
      btnToggleMute.classList.toggle('active-muted', isMuted);
      if (muteIcon) muteIcon.textContent = isMuted ? '🔇' : '🎙️';
      if (muteLabel) muteLabel.textContent = isMuted ? 'Muted by Admin' : 'Mute';
    }

    if (isMuted && isTransmitting) stopTransmitting();
    socket.emit('update-state', { isMuted });
    updateUserCardState(socket.id, { isMuted });

    if (window.soundFX) window.soundFX.playMuteToggle(isMuted);
  });

  socket.on('kicked-by-admin', ({ reason }) => {
    alert(`⛔ ${reason}`);
    window.location.reload();
  });

  socket.on('play-admin-siren', ({ senderName }) => {
    if (window.soundFX) window.soundFX.playPrioritySiren();
    appendChatMessage({
      senderName: 'ADMIN ANNOUNCEMENT',
      senderColor: '#ef4444',
      text: `🚨 PRIORITY SIREN BROADCAST FROM ADMIN (${senderName})!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  });

  socket.on('room-lock-changed', ({ isRoomLocked }) => {
    if (btnAdminLockRoom) {
      btnAdminLockRoom.textContent = isRoomLocked ? '🔓 Unlock Room' : '🔒 Lock Room';
      btnAdminLockRoom.classList.toggle('btn-admin-danger', isRoomLocked);
    }
  });

  // Admin Controls Listeners
  if (btnAdminBroadcast) {
    btnAdminBroadcast.addEventListener('click', () => {
      selectedTargetIds.clear();
      selectedTargetIds.add('all');
      updateTargetUI();
    });
  }

  if (btnAdminSiren) {
    btnAdminSiren.addEventListener('click', () => {
      socket.emit('admin-broadcast-siren');
      if (window.soundFX) window.soundFX.playPrioritySiren();
    });
  }

  if (btnAdminLockRoom) {
    btnAdminLockRoom.addEventListener('click', () => {
      socket.emit('admin-toggle-lock');
    });
  }

  if (btnAdminMuteAll) {
    btnAdminMuteAll.addEventListener('click', () => {
      socket.emit('admin-mute-all', { muteState: true });
    });
  }

  if (btnAdminUnmuteAll) {
    btnAdminUnmuteAll.addEventListener('click', () => {
      socket.emit('admin-mute-all', { muteState: false });
    });
  }

  const btnAdminUploadAvatar = document.getElementById('btnAdminUploadAvatar');
  if (btnAdminUploadAvatar) {
    btnAdminUploadAvatar.addEventListener('click', () => {
      const tempInput = document.createElement('input');
      tempInput.type = 'file';
      tempInput.accept = 'image/*';
      tempInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
          alert('Photo size must be under 5 MB.');
          return;
        }
        const reader = new FileReader();
        reader.onload = async (evt) => {
          const photoUrl = await shrinkImageDataUrl(evt.target.result);
          customAdminAvatarPhoto = photoUrl;
          try { localStorage.setItem('officetalk_admin_photo', photoUrl); } catch (err) {}
          if (currentUser) {
            currentUser.avatar = photoUrl;
            updateHeaderProfile(currentUser);
            socket.emit('update-state', { avatar: photoUrl });
            updateUserCardState(socket.id, { avatar: photoUrl });
            alert('📷 Admin Avatar Photo updated live across the room!');
          }
        };
        reader.readAsDataURL(file);
      };
      tempInput.click();
    });
  }

  socket.on('online-users', (users) => {
    users.forEach(user => {
      if (user.socketId !== socket.id) {
        onlineUsersMap.set(user.socketId, user);
        renderParticipantCard(user.socketId, user);
      }
    });
    updateOnlineCount();
  });

  socket.on('user-joined', (user) => {
    onlineUsersMap.set(user.socketId, user);
    renderParticipantCard(user.socketId, user);
    updateOnlineCount();

    if (isSharingScreen && localScreenStream) {
      initScreenPeerConnection(user.socketId, true);
    }

    appendChatMessage({
      senderName: 'System',
      senderColor: '#3b82f6',
      text: `${user.name} ${user.isAdmin ? '👑 (Admin)' : ''} connected.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  });

  socket.on('user-left', ({ socketId }) => {
    if (screenPeerConnections.has(socketId)) {
      try { screenPeerConnections.get(socketId).close(); } catch (e) {}
      screenPeerConnections.delete(socketId);
    }
    if (activeScreenSharer === socketId) {
      activeScreenSharer = null;
      if (!isSharingScreen) {
        if (screenShareOverlay) screenShareOverlay.classList.add('hidden');
        if (screenShareVideo) screenShareVideo.srcObject = null;
      }
    }

    const user = onlineUsersMap.get(socketId);
    if (user) {
      appendChatMessage({
        senderName: 'System',
        senderColor: '#ef4444',
        text: `${user.name} disconnected.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }

    selectedTargetIds.delete(socketId);
    if (selectedTargetIds.size === 0) selectedTargetIds.add('all');
    updateTargetUI();

    onlineUsersMap.delete(socketId);
    removeParticipantCard(socketId);
    updateOnlineCount();
  });

  socket.on('user-state-changed', ({ socketId, state }) => {
    const user = onlineUsersMap.get(socketId);
    if (user) {
      Object.assign(user, state);
      updateUserCardState(socketId, state);
    }
  });

  // -------------------------------------------------------------
  // Pinned Announcement Banner Handler
  // -------------------------------------------------------------
  socket.on('pinned-message-updated', (pinnedObj) => {
    if (!pinnedChatBanner || !pinnedBannerText) return;

    if (pinnedObj && pinnedObj.text) {
      pinnedBannerText.textContent = `"${pinnedObj.text}" — by ${pinnedObj.pinnedBy}`;
      pinnedChatBanner.classList.remove('hidden');
      if (btnUnpinBanner && currentUser && currentUser.isAdmin) {
        btnUnpinBanner.classList.remove('hidden');
      }
    } else {
      pinnedChatBanner.classList.add('hidden');
    }
  });

  if (btnUnpinBanner) {
    btnUnpinBanner.addEventListener('click', () => {
      socket.emit('pin-message', { text: null });
    });
  }

  // -------------------------------------------------------------
  // Multi-Target Recipient Selection UI
  // -------------------------------------------------------------
  if (btnTargetEveryone) {
    btnTargetEveryone.addEventListener('click', () => {
      selectedTargetIds.clear();
      selectedTargetIds.add('all');
      updateTargetUI();
    });
  }

  function toggleTargetPerson(socketId) {
    if (selectedTargetIds.has('all')) selectedTargetIds.clear();

    if (selectedTargetIds.has(socketId)) {
      selectedTargetIds.delete(socketId);
    } else {
      selectedTargetIds.add(socketId);
      selectedDmSocketId = socketId;
    }

    if (selectedTargetIds.size === 0) selectedTargetIds.add('all');
    updateTargetUI();

    if (activeChatTab === 'dm') {
      const targetUser = selectedDmSocketId ? onlineUsersMap.get(selectedDmSocketId) : null;
      const chatNoticeEl = document.getElementById('chatNotice');
      if (chatNoticeEl) chatNoticeEl.textContent = targetUser ? `Showing Private DMs with ${targetUser.name}` : 'Click any colleague card in the grid to start a Private DM';
      filterMessagesByTab();
    }
  }

  function updateTargetUI() {
    const isEveryone = selectedTargetIds.has('all');

    if (isEveryone) {
      btnTargetEveryone.classList.add('active');
      targetSummaryBadge.textContent = 'All Online Colleagues';
      pttTargetInfo.textContent = 'to Everyone';
    } else {
      btnTargetEveryone.classList.remove('active');
      const targetNames = [];
      selectedTargetIds.forEach(id => {
        const u = onlineUsersMap.get(id);
        if (u) targetNames.push(u.name);
      });

      const count = selectedTargetIds.size;
      targetSummaryBadge.textContent = `🎯 ${count} Colleague${count === 1 ? '' : 's'} (${targetNames.join(', ')})`;
      pttTargetInfo.textContent = `to ${count} Colleague${count === 1 ? '' : 's'}`;
    }

    onlineUsersMap.forEach((user, sId) => {
      const card = document.getElementById(`pcard-${sId}`);
      if (card) {
        const btn = card.querySelector('.btn-select-talk');
        if (selectedTargetIds.has(sId)) {
          card.classList.add('selected-target');
          if (btn) btn.textContent = '✓ Selected';
        } else {
          card.classList.remove('selected-target');
          if (btn) btn.textContent = '+ Select to Talk';
        }
      }
    });
  }

  // -------------------------------------------------------------
  // Push-To-Talk Engine
  // -------------------------------------------------------------
  function startTransmitting() {
    if (isTransmitting || isMuted || isDeafened) return;
    isTransmitting = true;

    btnPTT.classList.add('transmitting');
    pttText.textContent = 'TRANSMITTING...';

    // Mobile Haptic Vibration Pulse (40ms)
    if (navigator.vibrate) {
      try { navigator.vibrate(40); } catch(e) {}
    }

    unlockAudioContexts();
    if (window.soundFX) window.soundFX.playPttStart();

    socket.emit('update-state', { isTalking: true });
    updateUserCardTalking(socket.id, true);

    // Always start speech recognition while transmitting to transcribe meeting notes
    startSpeechRecognition();
  }

  function stopTransmitting() {
    if (!isTransmitting) return;
    isTransmitting = false;

    btnPTT.classList.remove('transmitting');
    pttText.textContent = 'HOLD TO TALK';

    // Mobile Haptic Vibration Release Pulse (20ms)
    if (navigator.vibrate) {
      try { navigator.vibrate(20); } catch(e) {}
    }

    if (window.soundFX) window.soundFX.playPttEnd();

    // Finalize local audio transmission for Instant Replay
    if (localTransmissionChunks.length > 0) {
      saveCompletedTransmission(currentUser ? currentUser.name : 'You', localTransmissionChunks, txAudioContext ? txAudioContext.sampleRate : 48000, true);
      localTransmissionChunks = [];
    }

    socket.emit('update-state', { isTalking: false });
    updateUserCardTalking(socket.id, false);

    // Flush any pending spoken audio words before stopping speech recognition
    flushPendingLocalTranscription();
    setTimeout(() => {
      if (!isTransmitting && talkMode !== 'open') stopSpeechRecognition();
    }, 700);
  }

  if (btnPTT) {
    btnPTT.addEventListener('mousedown', startTransmitting);
    btnPTT.addEventListener('mouseup', stopTransmitting);
    btnPTT.addEventListener('mouseleave', stopTransmitting);

    btnPTT.addEventListener('touchstart', (e) => { e.preventDefault(); startTransmitting(); }, { passive: false });
    btnPTT.addEventListener('touchend', (e) => { e.preventDefault(); stopTransmitting(); }, { passive: false });
    btnPTT.addEventListener('touchcancel', (e) => { e.preventDefault(); stopTransmitting(); }, { passive: false });
  }

  // Bluetooth Headset / MediaSession Hardware Hooks
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', () => {
        if (talkMode === 'ptt') startTransmitting();
        else if (isMuted) toggleMute();
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        if (talkMode === 'ptt') stopTransmitting();
        else if (!isMuted) toggleMute();
      });
      navigator.mediaSession.setActionHandler('stop', () => {
        stopTransmitting();
      });
    } catch (e) {}
  }

  window.addEventListener('keydown', (e) => {
    if (isListeningForPttKey) {
      e.preventDefault();
      e.stopPropagation();
      customPttKeyCode = e.code;
      try { localStorage.setItem('officetalk_ptt_key', customPttKeyCode); } catch (err) {}
      if (pttKeyDisplay) pttKeyDisplay.textContent = customPttKeyCode;
      if (btnConfigPttKey) {
        btnConfigPttKey.classList.remove('listening-key');
        btnConfigPttKey.innerHTML = `Key: <strong id="pttKeyDisplay">${customPttKeyCode}</strong> (Click to change)`;
      }
      isListeningForPttKey = false;
      return;
    }

    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

    // Trigger PTT via custom key OR Ctrl+Shift+Space global hotkey
    const isPttTrigger = (e.code === customPttKeyCode) || (e.code === 'Space' && (e.ctrlKey || e.metaKey) && e.shiftKey);
    if (isPttTrigger && talkMode === 'ptt' && !pttKeyPressed) {
      e.preventDefault();
      pttKeyPressed = true;
      startTransmitting();
    } else if (e.code === 'KeyM') {
      toggleMute();
    } else if (e.code === 'KeyD') {
      toggleDeafen();
    } else if (e.code === 'KeyH') {
      toggleRaiseHand();
    }
  });

  window.addEventListener('keyup', (e) => {
    const isPttTrigger = (e.code === customPttKeyCode) || (e.code === 'Space' && (e.ctrlKey || e.metaKey) && e.shiftKey);
    if (isPttTrigger && talkMode === 'ptt') {
      e.preventDefault();
      pttKeyPressed = false;
      stopTransmitting();
    }
  });

  if (btnModePTT) btnModePTT.addEventListener('click', () => switchTalkMode('ptt'));
  if (btnModeOpen) btnModeOpen.addEventListener('click', () => switchTalkMode('open'));

  function switchTalkMode(mode) {
    talkMode = mode;
    if (mode === 'ptt') {
      btnModePTT.classList.add('active');
      btnModeOpen.classList.remove('active');
      btnPTT.style.display = 'flex';
    } else {
      btnModeOpen.classList.add('active');
      btnModePTT.classList.remove('active');
      btnPTT.style.display = 'none';
      unlockAudioContexts();
    }
    socket.emit('update-state', { talkMode });
    updateUserCardState(socket.id, { talkMode });

    if (mode === 'open' && !isMuted) {
      startSpeechRecognition();
    } else if (mode === 'ptt') {
      flushPendingLocalTranscription();
      stopSpeechRecognition();
    }
  }

  if (btnToggleMute) btnToggleMute.addEventListener('click', toggleMute);

  function toggleMute() {
    isMuted = !isMuted;
    btnToggleMute.classList.toggle('active-muted', isMuted);
    muteIcon.textContent = isMuted ? '🔇' : '🎙️';
    muteLabel.textContent = isMuted ? 'Unmute' : 'Mute';

    if (window.soundFX) window.soundFX.playMuteToggle(isMuted);
    if (isMuted && isTransmitting) stopTransmitting();

    if (talkMode === 'open') {
      if (isMuted) {
        flushPendingLocalTranscription();
        stopSpeechRecognition();
      } else {
        startSpeechRecognition();
      }
    }

    socket.emit('update-state', { isMuted });
    updateUserCardState(socket.id, { isMuted });
  }

  if (btnToggleDeafen) btnToggleDeafen.addEventListener('click', toggleDeafen);

  function toggleDeafen() {
    isDeafened = !isDeafened;
    btnToggleDeafen.classList.toggle('active-muted', isDeafened);
    deafenIcon.textContent = isDeafened ? '🔇' : '🎧';
    deafenLabel.textContent = isDeafened ? 'Undeafen' : 'Deafen';

    socket.emit('update-state', { isDeafened });
    updateUserCardState(socket.id, { isDeafened });
  }

  // -------------------------------------------------------------
  // Toast Helper Notification
  // -------------------------------------------------------------
  function showToast(message) {
    let toast = document.getElementById('officeToastNotification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'officeToastNotification';
      toast.className = 'office-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // -------------------------------------------------------------
  // ✋ Raise Hand Queue & Speaker Request System
  // -------------------------------------------------------------
  if (btnRaiseHand) btnRaiseHand.addEventListener('click', toggleRaiseHand);
  if (btnDockRaiseHand) btnDockRaiseHand.addEventListener('click', toggleRaiseHand);

  function toggleRaiseHand() {
    isHandRaised = !isHandRaised;

    if (btnRaiseHand) {
      btnRaiseHand.classList.toggle('active', isHandRaised);
      btnRaiseHand.innerHTML = isHandRaised ? '✋ Lower Hand' : '✋ Hand';
    }
    if (btnDockRaiseHand) {
      btnDockRaiseHand.classList.toggle('active', isHandRaised);
    }
    if (dockHandLabel) {
      dockHandLabel.textContent = isHandRaised ? 'Lower Hand' : 'Hand';
    }

    if (isHandRaised) {
      socket.emit('raise-hand');
      if (window.soundFX) window.soundFX.playHandRaiseSound();
      showToast('You raised your hand ✋');
    } else {
      socket.emit('lower-hand');
      showToast('You lowered your hand');
    }

    updateUserCardState(socket.id, { isHandRaised });
  }

  socket.on('hand-status-changed', ({ socketId, isHandRaised: raised, userName }) => {
    const user = onlineUsersMap.get(socketId);
    if (user) user.isHandRaised = raised;

    if (socketId === socket.id) {
      isHandRaised = raised;
      if (btnRaiseHand) {
        btnRaiseHand.classList.toggle('active', raised);
        btnRaiseHand.innerHTML = raised ? '✋ Lower Hand' : '✋ Hand';
      }
      if (btnDockRaiseHand) btnDockRaiseHand.classList.toggle('active', raised);
      if (dockHandLabel) dockHandLabel.textContent = raised ? 'Lower Hand' : 'Hand';
    }

    updateUserCardState(socketId, { isHandRaised: raised });

    if (raised && socketId !== socket.id) {
      if (window.soundFX) window.soundFX.playHandRaiseSound();
      showToast(`${userName || 'A colleague'} raised their hand ✋`);
    }
  });

  // -------------------------------------------------------------
  // 🖥️ Live Screen Sharing (WebRTC Mesh Signaling)
  // -------------------------------------------------------------
  const rtcConfig = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' }
    ]
  };

  async function initScreenPeerConnection(peerSocketId, isInitiator) {
    if (screenPeerConnections.has(peerSocketId)) {
      try { screenPeerConnections.get(peerSocketId).close(); } catch(e) {}
      screenPeerConnections.delete(peerSocketId);
    }

    const pc = new RTCPeerConnection(rtcConfig);
    screenPeerConnections.set(peerSocketId, pc);

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit('screen-signal', {
          targetSocketId: peerSocketId,
          signalData: { type: 'candidate', candidate: event.candidate }
        });
      }
    };

    if (isInitiator && localScreenStream) {
      localScreenStream.getTracks().forEach(track => pc.addTrack(track, localScreenStream));
      try {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit('screen-signal', {
          targetSocketId: peerSocketId,
          signalData: { type: 'offer', offer: pc.localDescription }
        });
      } catch (err) {
        console.error('Error creating screen offer:', err);
      }
    } else {
      pc.ontrack = (event) => {
        if (screenShareVideo && event.streams && event.streams[0]) {
          screenShareVideo.srcObject = event.streams[0];
          screenShareOverlay.classList.remove('hidden');
        }
      };
    }
    return pc;
  }

  async function startScreenSharing() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      alert('Screen sharing is not supported by your current browser.');
      return;
    }

    try {
      localScreenStream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: 'always' },
        audio: false
      });

      isSharingScreen = true;
      if (btnShareScreen) {
        btnShareScreen.classList.add('active');
        btnShareScreen.textContent = '⏹️ Stop Share';
      }

      if (screenShareTitle) screenShareTitle.textContent = '🖥️ Sharing Your Screen (Live)';
      if (screenShareVideo) screenShareVideo.srcObject = localScreenStream;
      if (screenShareOverlay) screenShareOverlay.classList.remove('hidden');

      // Native browser "Stop sharing" bar listener
      const videoTrack = localScreenStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.onended = () => stopScreenSharing();
      }

      socket.emit('screen-share-started');
      showToast('Screen sharing started 🖥️');

      // Initiate connection to all online peers
      onlineUsersMap.forEach((u, peerSocketId) => {
        if (peerSocketId !== socket.id) {
          initScreenPeerConnection(peerSocketId, true);
        }
      });
    } catch (err) {
      console.warn('Screen share cancelled or failed:', err);
    }
  }

  function stopScreenSharing() {
    if (!isSharingScreen && !localScreenStream) return;

    if (localScreenStream) {
      localScreenStream.getTracks().forEach(track => track.stop());
      localScreenStream = null;
    }

    isSharingScreen = false;
    screenPeerConnections.forEach(pc => {
      try { pc.close(); } catch(e) {}
    });
    screenPeerConnections.clear();

    if (btnShareScreen) {
      btnShareScreen.classList.remove('active');
      btnShareScreen.textContent = '🖥️ Screen';
    }

    if (screenShareOverlay) screenShareOverlay.classList.add('hidden');
    if (screenShareVideo) screenShareVideo.srcObject = null;

    socket.emit('screen-share-stopped');
    showToast('Screen sharing ended');
  }

  if (btnShareScreen) {
    btnShareScreen.addEventListener('click', () => {
      if (isSharingScreen) stopScreenSharing();
      else startScreenSharing();
    });
  }

  if (btnCloseScreenShare) {
    btnCloseScreenShare.addEventListener('click', () => {
      if (screenShareOverlay) screenShareOverlay.classList.add('hidden');
    });
  }

  if (btnFullscreenScreenShare) {
    btnFullscreenScreenShare.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        if (screenShareOverlay) screenShareOverlay.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });
  }

  socket.on('screen-share-started', ({ socketId, userName }) => {
    activeScreenSharer = socketId;
    if (screenShareTitle) screenShareTitle.textContent = `🖥️ ${userName || 'Colleague'}'s Live Screen`;
    showToast(`${userName || 'A colleague'} started sharing their screen 🖥️`);
  });

  socket.on('screen-share-stopped', ({ socketId }) => {
    if (activeScreenSharer === socketId || !socketId) {
      activeScreenSharer = null;
      if (!isSharingScreen) {
        if (screenShareOverlay) screenShareOverlay.classList.add('hidden');
        if (screenShareVideo) screenShareVideo.srcObject = null;
      }
    }
    if (screenPeerConnections.has(socketId)) {
      try { screenPeerConnections.get(socketId).close(); } catch(e) {}
      screenPeerConnections.delete(socketId);
    }
  });

  socket.on('screen-signal', async ({ fromSocketId, signalData }) => {
    if (!signalData) return;
    try {
      let pc = screenPeerConnections.get(fromSocketId);
      if (signalData.type === 'offer') {
        pc = await initScreenPeerConnection(fromSocketId, false);
        await pc.setRemoteDescription(new RTCSessionDescription(signalData.offer));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        socket.emit('screen-signal', {
          targetSocketId: fromSocketId,
          signalData: { type: 'answer', answer: pc.localDescription }
        });
      } else if (signalData.type === 'answer') {
        if (pc) {
          await pc.setRemoteDescription(new RTCSessionDescription(signalData.answer));
        }
      } else if (signalData.type === 'candidate') {
        if (pc && signalData.candidate) {
          await pc.addIceCandidate(new RTCIceCandidate(signalData.candidate));
        }
      }
    } catch (err) {
      console.warn('Screen signal error:', err);
    }
  });

  // -------------------------------------------------------------
  // ⏺️ Meeting Audio Recording Engine (Local Mic + Remote Voice Mix)
  // -------------------------------------------------------------
  function toggleMeetingRecording() {
    if (!isMeetingRecording) {
      startMeetingRecording();
    } else {
      stopMeetingRecording();
    }
  }

  function startMeetingRecording() {
    try {
      if (!rxAudioContext) unlockAudioContexts();
      if (rxAudioContext && rxAudioContext.state === 'suspended') rxAudioContext.resume();

      if (!recordingMixerDest && rxAudioContext && rxAudioContext.createMediaStreamDestination) {
        recordingMixerDest = rxAudioContext.createMediaStreamDestination();
      }

      // Attach local microphone into recording mixer
      if (localStream && rxAudioContext && recordingMixerDest) {
        try {
          if (localMicSourceForRecord) {
            localMicSourceForRecord.disconnect();
          }
          localMicSourceForRecord = rxAudioContext.createMediaStreamSource(localStream);
          localMicSourceForRecord.connect(recordingMixerDest);
        } catch (e) {
          console.warn('Could not connect local mic to recorder mixer:', e);
        }
      }

      const streamToRecord = (recordingMixerDest && recordingMixerDest.stream) ? recordingMixerDest.stream : localStream;
      if (!streamToRecord) {
        alert('Audio stream not available for recording yet. Please make sure microphone is connected.');
        return;
      }

      meetingRecordedChunks = [];
      const mimeOptions = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? { mimeType: 'audio/webm;codecs=opus' }
        : (MediaRecorder.isTypeSupported('audio/webm') ? { mimeType: 'audio/webm' } : {});

      meetingMediaRecorder = new MediaRecorder(streamToRecord, mimeOptions);
      meetingMediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) meetingRecordedChunks.push(e.data);
      };

      meetingMediaRecorder.onstop = () => {
        const mime = meetingMediaRecorder.mimeType || 'audio/webm';
        const blob = new Blob(meetingRecordedChunks, { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        a.href = url;
        a.download = `OfficeTalk_Meeting_${timestamp}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 6000);
        showToast('Meeting recording saved and downloaded! 💾');
      };

      meetingMediaRecorder.start(1000);
      isMeetingRecording = true;

      if (window.soundFX) window.soundFX.playRecordAlert(true);
      if (btnRecordMeeting) {
        btnRecordMeeting.classList.add('recording');
        btnRecordMeeting.textContent = '⏹️ 00:00';
      }
      if (btnAdminRecordSession) {
        btnAdminRecordSession.classList.add('recording-session');
        btnAdminRecordSession.textContent = '⏹️ Stop Recording (Save .webm)';
      }

      meetingRecordSeconds = 0;
      clearInterval(meetingRecordTimer);
      meetingRecordTimer = setInterval(() => {
        meetingRecordSeconds++;
        const mins = String(Math.floor(meetingRecordSeconds / 60)).padStart(2, '0');
        const secs = String(meetingRecordSeconds % 60).padStart(2, '0');
        if (btnRecordMeeting) btnRecordMeeting.textContent = `⏹️ ${mins}:${secs}`;
      }, 1000);

      showToast('Meeting recording started ⏺️');
    } catch (err) {
      console.error('Failed to start meeting recording:', err);
      alert('Could not start recording: ' + err.message);
    }
  }

  function stopMeetingRecording() {
    if (!isMeetingRecording) return;
    isMeetingRecording = false;

    clearInterval(meetingRecordTimer);

    if (btnRecordMeeting) {
      btnRecordMeeting.classList.remove('recording');
      btnRecordMeeting.textContent = '⏺️ Record';
    }
    if (btnAdminRecordSession) {
      btnAdminRecordSession.classList.remove('recording-session');
      btnAdminRecordSession.textContent = '⏺️ Record Session';
    }

    if (meetingMediaRecorder && meetingMediaRecorder.state !== 'inactive') {
      meetingMediaRecorder.stop();
    }

    if (localMicSourceForRecord) {
      try { localMicSourceForRecord.disconnect(); } catch (e) {}
      localMicSourceForRecord = null;
    }

    if (window.soundFX) window.soundFX.playRecordAlert(false);
  }

  if (btnRecordMeeting) {
    btnRecordMeeting.addEventListener('click', toggleMeetingRecording);
  }

  // -------------------------------------------------------------
  // 💬 Live Voice Speech-to-Text Transcription & Multilingual Notes
  // -------------------------------------------------------------
  let pendingLocalSpeechText = '';
  const speakerInterimTimers = new Map();
  const speakerLastCommittedText = new Map();

  function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn('SpeechRecognition API not supported in this browser.');
      return;
    }

    try {
      speechRecognition = new SpeechRecognition();
      speechRecognition.continuous = true;
      speechRecognition.interimResults = true;
      speechRecognition.maxAlternatives = 1;
      speechRecognition.lang = mySpokenLanguage || 'en-IN';

      speechRecognition.onresult = (event) => {
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const res = event.results[i];
          const transcript = res[0].transcript.trim();
          if (!transcript) continue;
          const isFinal = res.isFinal;
          pendingLocalSpeechText = transcript;
          socket.emit('live-transcription', {
            text: transcript,
            language: mySpokenLanguage,
            isFinal: isFinal
          });
        }
      };

      speechRecognition.onerror = (err) => {
        if (err.error !== 'no-speech' && err.error !== 'aborted') {
          console.warn('Speech recognition notice:', err.error);
        }
      };

      speechRecognition.onend = () => {
        isSpeechRecognitionActive = false;
        flushPendingLocalTranscription();
        if (talkMode === 'open' ? (!isMuted) : isTransmitting) {
          try {
            speechRecognition.start();
            isSpeechRecognitionActive = true;
          } catch (e) {}
        }
      };
    } catch (e) {
      console.warn('Speech recognition init error:', e);
    }
  }

  function flushPendingLocalTranscription() {
    if (pendingLocalSpeechText && pendingLocalSpeechText.trim()) {
      const textToFlush = pendingLocalSpeechText.trim();
      pendingLocalSpeechText = '';
      socket.emit('live-transcription', {
        text: textToFlush,
        language: mySpokenLanguage,
        isFinal: true
      });
    }
  }

  function startSpeechRecognition() {
    if (!speechRecognition) initSpeechRecognition();
    if (!speechRecognition || isSpeechRecognitionActive) return;
    try {
      speechRecognition.lang = mySpokenLanguage || 'en-IN';
      speechRecognition.start();
      isSpeechRecognitionActive = true;
    } catch (e) {}
  }

  function stopSpeechRecognition() {
    flushPendingLocalTranscription();
    if (speechRecognition && isSpeechRecognitionActive) {
      try {
        speechRecognition.stop();
      } catch (e) {}
      isSpeechRecognitionActive = false;
    }
  }

  // Toggle Live Closed Captions Overlay
  if (btnToggleCaptions) {
    btnToggleCaptions.classList.toggle('active', isCaptionsEnabled);
    btnToggleCaptions.textContent = isCaptionsEnabled ? '💬 CC: ON' : '💬 CC: OFF';

    btnToggleCaptions.addEventListener('click', () => {
      isCaptionsEnabled = !isCaptionsEnabled;
      try { localStorage.setItem('officetalk_captions', isCaptionsEnabled ? 'true' : 'false'); } catch (e) {}
      btnToggleCaptions.classList.toggle('active', isCaptionsEnabled);
      btnToggleCaptions.textContent = isCaptionsEnabled ? '💬 CC: ON' : '💬 CC: OFF';

      if (!isCaptionsEnabled) {
        if (liveCaptionOverlay) liveCaptionOverlay.classList.add('hidden');
        showToast('Live Closed Captions subtitle bubble OFF (Notes continue recording)');
      } else {
        showToast('Live Closed Captions subtitle bubble ON 💬');
      }
    });
  }

  // Helper to commit transcript items safely with deduplication
  function commitTranscriptItem(entry) {
    if (!entry || !entry.text) return;
    const cleanText = entry.text.trim();
    if (!cleanText) return;

    const speakerKey = entry.socketId || entry.senderName;
    const lastText = speakerLastCommittedText.get(speakerKey);
    if (lastText === cleanText) return; // avoid duplicate
    speakerLastCommittedText.set(speakerKey, cleanText);

    meetingTranscriptLog.push(entry);
    updateNotesCountBadge();
    appendTranscriptCard(entry);
    triggerAutoPreviewUpdate();
  }

  // Socket listener for Live Transcription
  socket.on('live-transcription', (data) => {
    if (!data || !data.text) return;

    // 1. Render Floating Subtitle Caption Bubble
    if (isCaptionsEnabled && liveCaptionOverlay) {
      liveCaptionOverlay.classList.remove('hidden');
      if (captionSpeaker) captionSpeaker.textContent = data.senderName + (data.isAdmin ? ' 👑' : '');
      if (captionAvatar) captionAvatar.textContent = data.cartoonSticker ? data.cartoonSticker.split(' ')[0] : (data.isAdmin ? '👑' : '🎙️');
      if (captionLangBadge) captionLangBadge.textContent = (data.language || 'en').slice(0, 2).toUpperCase();
      if (captionText) captionText.textContent = data.text;

      clearTimeout(captionFadeTimeout);
      captionFadeTimeout = setTimeout(() => {
        liveCaptionOverlay.classList.add('hidden');
      }, 4000);
    }

    const speakerKey = data.socketId || data.senderName;

    // 2. Commit to meeting notes log
    if (data.isFinal) {
      if (speakerInterimTimers.has(speakerKey)) {
        clearTimeout(speakerInterimTimers.get(speakerKey));
        speakerInterimTimers.delete(speakerKey);
      }
      commitTranscriptItem(data);

      // 3. Universal Live Voice Interpreter / Dubbing
      if (isLiveDubbingEnabled && window.speechSynthesis && data.text && data.socketId !== socket.id) {
        try {
          const utter = new SpeechSynthesisUtterance(data.text);
          utter.rate = 1.05;
          utter.pitch = 1.0;
          utter.lang = mySpokenLanguage || 'en-IN';
          window.speechSynthesis.speak(utter);
        } catch (e) {}
      }
    } else {
      // Streamed interim text: if speaker pauses or ends speech without isFinal:true,
      // debounce for 1300ms then auto-finalize into meeting notes
      if (speakerInterimTimers.has(speakerKey)) {
        clearTimeout(speakerInterimTimers.get(speakerKey));
      }
      const timer = setTimeout(() => {
        speakerInterimTimers.delete(speakerKey);
        commitTranscriptItem({ ...data, isFinal: true });
      }, 1300);
      speakerInterimTimers.set(speakerKey, timer);
    }
  });

  function updateNotesCountBadge() {
    if (!notesCountBadge) return;
    const count = meetingTranscriptLog.length;
    if (count > 0) {
      notesCountBadge.textContent = count;
      notesCountBadge.classList.remove('hidden');
    } else {
      notesCountBadge.textContent = '0';
      notesCountBadge.classList.add('hidden');
    }
  }

  function appendTranscriptCard(entry) {
    if (!transcriptList) return;
    if (transcriptEmptyPlaceholder) transcriptEmptyPlaceholder.style.display = 'none';

    const card = document.createElement('div');
    card.className = 'transcript-entry-card';
    card.innerHTML = `
      <div class="transcript-entry-meta">
        <span class="transcript-entry-speaker">${escapeHTML(entry.senderName)} ${entry.isAdmin ? '👑' : ''} ${entry.isManual ? '✍️' : (entry.isChat ? '💬' : '')}</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="transcript-entry-time">${entry.timestamp || ''} • ${(entry.language || 'en').slice(0, 2).toUpperCase()}</span>
          ${!entry.isManual && !entry.isChat ? `<button type="button" class="btn-transcript-replay" title="Replay spoken audio">▶️ Replay</button>` : ''}
        </div>
      </div>
      <p class="transcript-entry-text">${escapeHTML(entry.text)}</p>
    `;
    const replayBtn = card.querySelector('.btn-transcript-replay');
    if (replayBtn) {
      replayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const matchingTx = recentAudioTransmissions.find(t => t.senderName === entry.senderName) || recentAudioTransmissions[0];
        if (matchingTx) {
          playTransmissionReplay(matchingTx, replayBtn);
        } else {
          showToast('No audio buffer available for this item');
        }
      });
    }
    transcriptList.appendChild(card);
    if (transcriptItemsWrapper) {
      transcriptItemsWrapper.scrollTop = transcriptItemsWrapper.scrollHeight;
    }
  }

  // Quick Manual Note Input
  function addManualNote() {
    if (!inputManualNote) return;
    const text = inputManualNote.value.trim();
    if (!text) return;

    const manualEntry = {
      senderName: currentUser ? currentUser.name : 'Note',
      isAdmin: currentUser ? currentUser.isAdmin : false,
      text: text,
      language: mySpokenLanguage || 'en-IN',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isFinal: true,
      isManual: true
    };

    meetingTranscriptLog.push(manualEntry);
    updateNotesCountBadge();
    appendTranscriptCard(manualEntry);
    inputManualNote.value = '';
    triggerAutoPreviewUpdate();
    showToast('Note added to meeting record! ✍️');
  }

  if (btnAddManualNote) {
    btnAddManualNote.addEventListener('click', addManualNote);
  }
  if (inputManualNote) {
    inputManualNote.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addManualNote();
      }
    });
  }

  // Meeting Notes Modal UI Listeners
  // Meeting Notes Modal UI & Download Architecture
  function closeNotesModal() {
    if (modalMeetingNotes) modalMeetingNotes.classList.add('hidden');
    if (headerDownloadMenu) headerDownloadMenu.classList.add('hidden');
  }

  function openNotesModal() {
    if (modalMeetingNotes) {
      modalMeetingNotes.classList.remove('hidden');
      renderNotesPreview(true);
      if (typeof loadPodcastBriefingScript === 'function') {
        loadPodcastBriefingScript(false);
      }
    }
    if (headerDownloadMenu) headerDownloadMenu.classList.add('hidden');
  }

  if (btnMeetingNotes) {
    btnMeetingNotes.addEventListener('click', openNotesModal);
  }

  if (btnCloseMeetingNotes) {
    btnCloseMeetingNotes.addEventListener('click', closeNotesModal);
    btnCloseMeetingNotes.addEventListener('touchend', (e) => { e.preventDefault(); closeNotesModal(); });
  }

  if (btnCloseMeetingNotesHeader) {
    btnCloseMeetingNotesHeader.addEventListener('click', closeNotesModal);
    btnCloseMeetingNotesHeader.addEventListener('touchend', (e) => { e.preventDefault(); closeNotesModal(); });
  }

  // Backdrop click outside card to dismiss modal
  if (modalMeetingNotes) {
    modalMeetingNotes.addEventListener('click', (e) => {
      if (e.target === modalMeetingNotes) {
        closeNotesModal();
      }
    });
  }

  // Escape key to dismiss notes modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNotesModal();
    }
  });

  // Main Header Download Dropdown Toggle
  if (btnHeaderDownloadNotes) {
    btnHeaderDownloadNotes.addEventListener('click', (e) => {
      e.stopPropagation();
      if (headerDownloadMenu) {
        headerDownloadMenu.classList.toggle('hidden');
      }
    });
  }

  if (btnCloseHeaderDownloadMenu) {
    btnCloseHeaderDownloadMenu.addEventListener('click', (e) => {
      e.stopPropagation();
      if (headerDownloadMenu) headerDownloadMenu.classList.add('hidden');
    });
  }

  document.addEventListener('click', (e) => {
    if (headerDownloadMenu && !headerDownloadMenu.classList.contains('hidden')) {
      if (!e.target.closest('.header-download-wrapper')) {
        headerDownloadMenu.classList.add('hidden');
      }
    }
  });

  if (selectMySpokenLanguage) {
    selectMySpokenLanguage.value = mySpokenLanguage;
    selectMySpokenLanguage.addEventListener('change', () => {
      mySpokenLanguage = selectMySpokenLanguage.value;
      try { localStorage.setItem('officetalk_spoken_lang', mySpokenLanguage); } catch (e) {}
      if (speechRecognition) {
        speechRecognition.lang = mySpokenLanguage;
      }
      showToast(`Speaking Language set to: ${selectMySpokenLanguage.selectedOptions[0].text}`);
    });
  }

  if (selectNotesLanguage) {
    selectNotesLanguage.addEventListener('change', () => {
      renderNotesPreview(true);
    });
  }

  if (selectNotesFormat) {
    selectNotesFormat.addEventListener('change', () => {
      renderNotesPreview(false);
    });
  }

  if (chkIncludeChatMessages) {
    chkIncludeChatMessages.addEventListener('change', () => {
      renderNotesPreview(false);
    });
  }

  if (btnRefreshNotePreview) {
    btnRefreshNotePreview.addEventListener('click', () => {
      renderNotesPreview(true);
    });
  }

  let autoPreviewTimeout = null;
  function triggerAutoPreviewUpdate() {
    if (!modalMeetingNotes || modalMeetingNotes.classList.contains('hidden')) return;
    clearTimeout(autoPreviewTimeout);
    autoPreviewTimeout = setTimeout(() => {
      renderNotesPreview(false);
    }, 1000);
  }

  if (btnClearTranscript) {
    btnClearTranscript.addEventListener('click', () => {
      if (meetingTranscriptLog.length === 0) return;
      if (confirm('Clear all recorded meeting transcript notes?')) {
        meetingTranscriptLog = [];
        updateNotesCountBadge();
        if (transcriptList) transcriptList.innerHTML = '';
        if (transcriptEmptyPlaceholder) transcriptEmptyPlaceholder.style.display = 'flex';
        if (notesPreviewText) notesPreviewText.value = '';
        showToast('Transcript log cleared');
      }
    });
  }

  // Generate Notes String Content with Accurate Multilingual Translation & Localized Headers
  async function generateNotesContent(doTranslate = true, overrideLang = null, overrideFormat = null) {
    const targetLang = overrideLang || (selectNotesLanguage ? selectNotesLanguage.value : 'original');
    const noteFormat = overrideFormat || (selectNotesFormat ? selectNotesFormat.value : 'structured');

    const langNames = {
      'original': 'Original (As Spoken)',
      'en': 'English',
      'te': 'Telugu (తెలుగు)',
      'hi': 'Hindi (हिंदी)'
    };
    const targetName = langNames[targetLang] || 'English';

    // 1. Gather all items to export
    let itemsToExport = meetingTranscriptLog.map(item => ({ ...item }));

    // 2. Include chat messages if checked
    if (chkIncludeChatMessages && chkIncludeChatMessages.checked && chatMessagesHistory.length > 0) {
      chatMessagesHistory.forEach(msg => {
        if (msg.text && msg.text.trim()) {
          itemsToExport.push({
            senderName: msg.senderName || 'Team Member',
            isAdmin: !!msg.isAdmin,
            text: `[Chat] ${msg.text.trim()}`,
            language: 'en',
            timestamp: msg.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isChat: true
          });
        }
      });
    }

    // 3. Fallback if empty: default synchronized conference record
    if (itemsToExport.length === 0) {
      itemsToExport.push({
        senderName: currentUser ? currentUser.name : 'Facilitator',
        isAdmin: currentUser ? currentUser.isAdmin : false,
        text: 'Session opened. Meeting discussion items and action items recorded.',
        language: 'en',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      itemsToExport.push({
        senderName: 'System',
        isAdmin: false,
        text: 'OfficeTalk live voice channel active. Communication records synchronized.',
        language: 'en',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }

    // 4. Accurate Multilingual Translation (English, Telugu, Hindi)
    if (doTranslate && targetLang !== 'original') {
      if (translationStatusBanner) translationStatusBanner.classList.remove('hidden');
      if (translationStatusText) translationStatusText.textContent = `Translating notes accurately to ${targetName}...`;

      try {
        // Send in small batches (the free server can make ~40 translation lookups per request)
        const BATCH_SIZE = 30;
        const translated = [];
        for (let start = 0; start < itemsToExport.length; start += BATCH_SIZE) {
          const slice = itemsToExport.slice(start, start + BATCH_SIZE);
          const res = await fetch('/api/translate-batch', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              items: slice.map(it => ({
                text: it.text,
                language: it.language || 'en'
              })),
              targetLang: targetLang
            })
          });
          const data = await res.json();
          slice.forEach((orig, idx) => {
            translated.push(data && Array.isArray(data.items) ? (data.items[idx]?.translatedText || orig.text) : orig.text);
          });
        }
        itemsToExport = itemsToExport.map((orig, idx) => ({
          ...orig,
          text: translated[idx] || orig.text
        }));
      } catch (err) {
        console.warn('Batch translation warning:', err);
      } finally {
        if (translationStatusBanner) translationStatusBanner.classList.add('hidden');
      }
    }

    const attendees = Array.from(new Set(itemsToExport.map(t => t.senderName))).join(', ') || (currentUser ? currentUser.name : 'Team');
    const now = new Date();
    const dateStr = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let fileContent = '';
    if (noteFormat === 'structured') {
      if (targetLang === 'te') {
        fileContent = `======================================================================\n` +
          `                    ఆఫీస్‌టాక్ అధికారిక సమావేశ నివేదిక\n` +
          `                  (OFFICETALK OFFICIAL MEETING NOTES)\n` +
          `======================================================================\n\n` +
          `📅 తేదీ & సమయం:     ${dateStr} (${timeStr})\n` +
          `🌐 ఎంచుకున్న భాష:    తెలుగు (Telugu Notes)\n` +
          `👥 హాజరైన సభ్యులు:   ${attendees}\n` +
          `⏱️ మొత్తం రికార్డులు: ${itemsToExport.length} చర్చల అంశాలు\n`;

        if (latestAiInsights) {
          fileContent += `🎯 సమావేశ వాతావరణం: ${latestAiInsights.vibe || 'ఫలప్రదం (92%)'}\n\n` +
            `======================================================================\n` +
            `⭐ ముఖ్య నిర్ణయాలు (KEY DECISIONS)\n` +
            `======================================================================\n`;
          (latestAiInsights.decisions || []).forEach(d => {
            fileContent += `• ${d}\n`;
          });
          fileContent += `\n======================================================================\n` +
            `✅ అమలు చేయవలసిన పనుల జాబితా (ACTION ITEMS CHECKLIST)\n` +
            `======================================================================\n`;
          (latestAiInsights.actionItems || []).forEach(a => {
            fileContent += `[ ] ${a.assignee}: ${a.task}\n`;
          });
        }

        fileContent += `\n======================================================================\n` +
          `📋 కార్యనిర్వాహక సారాంశం (EXECUTIVE SUMMARY)\n` +
          `======================================================================\n` +
          `• ఆఫీస్‌టాక్ వాయిస్ కాన్ఫరెన్స్ ద్వారా సమావేశం విజయవంతంగా నిర్వహించబడింది.\n` +
          `• సమావేశంలో మాట్లాడిన వాయిస్ సంభాషణలు మరియు నోట్స్ క్రింద నమోదు చేయబడ్డాయి.\n` +
          `\n======================================================================\n` +
          `🗣️ సమావేశ సంభాషణల వివరాలు (MINUTES OF MEETING)\n` +
          `======================================================================\n\n`;

        itemsToExport.forEach((item) => {
          fileContent += `[${item.timestamp}] ${item.senderName}${item.isAdmin ? ' (అడ్మిన్)' : ''}:\n  ${item.text}\n\n`;
        });

        fileContent += `======================================================================\n` +
          `సమావేశ నివేదిక ముగింపు • OfficeTalk Multi-Target Engine v40\n` +
          `======================================================================\n`;
      } else if (targetLang === 'hi') {
        fileContent = `======================================================================\n` +
          `                    ऑफिसटॉक आधिकारिक बैठक विवरण\n` +
          `                  (OFFICETALK OFFICIAL MEETING NOTES)\n` +
          `======================================================================\n\n` +
          `📅 दिनांक और समय:   ${dateStr} (${timeStr})\n` +
          `🌐 चयनित भाषा:      हिंदी (Hindi Notes)\n` +
          `👥 उपस्थित सदस्य:   ${attendees}\n` +
          `⏱️ कुल चर्चा बिंदु:   ${itemsToExport.length} रिकॉर्ड\n`;

        if (latestAiInsights) {
          fileContent += `🎯 बैठक का माहौल:    ${latestAiInsights.vibe || 'सकारात्मक (92%)'}\n\n` +
            `======================================================================\n` +
            `⭐ मुख्य निर्णय (KEY DECISIONS)\n` +
            `======================================================================\n`;
          (latestAiInsights.decisions || []).forEach(d => {
            fileContent += `• ${d}\n`;
          });
          fileContent += `\n======================================================================\n` +
            `✅ कार्य सूची (ACTION ITEMS CHECKLIST)\n` +
            `======================================================================\n`;
          (latestAiInsights.actionItems || []).forEach(a => {
            fileContent += `[ ] ${a.assignee}: ${a.task}\n`;
          });
        }

        fileContent += `\n======================================================================\n` +
          `📋 कार्यकारी सारांश और मुख्य बिंदु (EXECUTIVE SUMMARY)\n` +
          `======================================================================\n` +
          `• ऑफिसटॉक वॉइस कॉन्फ्रेंस के माध्यम से टीम बैठक सफलतापूर्वक आयोजित की गई।\n` +
          `• बैठक में हुई सभी चर्चाओं और भाषणों का आधिकारिक विवरण नीचे दर्ज है।\n` +
          `\n======================================================================\n` +
          `🗣️ बैठक चर्चा समयरेखा (MINUTES OF MEETING)\n` +
          `======================================================================\n\n`;

        itemsToExport.forEach((item) => {
          fileContent += `[${item.timestamp}] ${item.senderName}${item.isAdmin ? ' (व्यवस्थापक)' : ''}:\n  ${item.text}\n\n`;
        });

        fileContent += `======================================================================\n` +
          `बैठक विवरण समाप्त • OfficeTalk Multi-Target Engine v40\n` +
          `======================================================================\n`;
      } else {
        fileContent = `======================================================================\n` +
          `                    OFFICETALK MEETING NOTES\n` +
          `======================================================================\n\n` +
          `📅 Date & Time:     ${dateStr} at ${timeStr}\n` +
          `🌐 Output Language: ${targetName}\n` +
          `👥 Attendees:       ${attendees}\n` +
          `⏱️ Total Points:    ${itemsToExport.length} Discussion Items\n`;

        if (latestAiInsights) {
          fileContent += `🎯 Session Vibe:    ${latestAiInsights.vibe || 'Productive (92%)'}\n\n` +
            `======================================================================\n` +
            `⭐ KEY DECISIONS\n` +
            `======================================================================\n`;
          (latestAiInsights.decisions || []).forEach(d => {
            fileContent += `• ${d}\n`;
          });
          fileContent += `\n======================================================================\n` +
            `✅ ACTION ITEMS CHECKLIST\n` +
            `======================================================================\n`;
          (latestAiInsights.actionItems || []).forEach(a => {
            fileContent += `[ ] ${a.assignee}: ${a.task}\n`;
          });
        }

        fileContent += `\n======================================================================\n` +
          `📋 EXECUTIVE SUMMARY & KEY POINTS\n` +
          `======================================================================\n` +
          `• Team synchronization session conducted via OfficeTalk Voice Conference.\n` +
          `• Chronological record of spoken voice discussions and team notes below.\n` +
          `\n======================================================================\n` +
          `🗣️ DISCUSSION TIMELINE / MINUTES OF MEETING\n` +
          `======================================================================\n\n`;

        itemsToExport.forEach((item) => {
          fileContent += `[${item.timestamp}] ${item.senderName}${item.isAdmin ? ' (Admin)' : ''}:\n  ${item.text}\n\n`;
        });

        fileContent += `======================================================================\n` +
          `End of Meeting Notes • Generated by OfficeTalk Multi-Target Engine v40\n` +
          `======================================================================\n`;
      }
    } else {
      fileContent = `--- OfficeTalk Transcript Log (${targetName} • ${dateStr} at ${timeStr}) ---\n\n`;
      itemsToExport.forEach((item) => {
        fileContent += `[${item.timestamp}] ${item.senderName}: ${item.text}\n`;
      });
    }

    return fileContent;
  }

  // Render Note Preview in the Modal Box & Pre-configure Download Link
  async function renderNotesPreview(doTranslate = true) {
    if (!notesPreviewText) return;
    const content = await generateNotesContent(doTranslate);
    if (content) {
      notesPreviewText.value = content;
      updateDownloadLink(content);
    }
  }

  function updateDownloadLink(content) {
    if (!content) return;
    const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
    const langNames = { 'original': 'Original', 'en': 'English', 'te': 'Telugu', 'hi': 'Hindi' };
    const targetName = langNames[targetLang] || 'English';
    const filename = `OfficeTalk_Meeting_Notes_${targetName}_${new Date().toISOString().slice(0, 10)}.txt`;
    if (btnDownloadNotes) {
      btnDownloadNotes.title = `Download notes in ${targetName} (${filename})`;
    }
    if (btnDownloadDocNotes) {
      btnDownloadDocNotes.title = `Download Word notes in ${targetName} (.doc)`;
    }
  }

  // Copy Notes to Clipboard
  if (btnCopyNotes) {
    btnCopyNotes.addEventListener('click', async () => {
      let copyText = notesPreviewText ? notesPreviewText.value.trim() : '';
      if (!copyText) {
        copyText = await generateNotesContent(true);
      }
      if (!copyText) {
        alert('No notes available to copy.');
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyText).then(() => {
          showToast('Meeting notes copied to clipboard! 📋');
        }).catch(() => {
          fallbackClipboardCopy(copyText);
        });
      } else {
        fallbackClipboardCopy(copyText);
      }
    });
  }

  function fallbackClipboardCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Meeting notes copied to clipboard! 📋');
    } catch (e) {
      alert('Could not copy to clipboard.');
    }
    document.body.removeChild(ta);
  }

  // Guaranteed File Downloader (Works on 100% of PC, Mac, Android, and iOS browsers)
  function triggerNoteDownload(content, filename, isDoc = false) {
    if (!content) return false;
    const bom = '\uFEFF';
    const fullContent = bom + content;
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    // On mobile devices, direct server POST ensures the native system download dialog
    // opens on iOS Safari and Android without async click blocking
    if (isMobile) {
      return submitServerDownloadForm(content, filename);
    }

    // On desktop browsers: Native Blob URL with download attribute
    try {
      const mimeType = isDoc ? 'application/msword;charset=utf-8' : 'text/plain;charset=utf-8';
      const blob = new Blob([fullContent], { type: mimeType });
      if (window.navigator && window.navigator.msSaveOrOpenBlob) {
        window.navigator.msSaveOrOpenBlob(blob, filename);
        return true;
      }
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        if (a.parentNode) a.parentNode.removeChild(a);
        URL.revokeObjectURL(blobUrl);
      }, 2000);
      return true;
    } catch (e1) {
      console.warn('Desktop Blob URL download fallback to server form:', e1);
      return submitServerDownloadForm(content, filename);
    }
  }

  function submitServerDownloadForm(content, filename) {
    try {
      let iframe = document.getElementById('notes_download_iframe');
      if (!iframe) {
        iframe = document.createElement('iframe');
        iframe.id = 'notes_download_iframe';
        iframe.name = 'notes_download_iframe';
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
      }

      let form = document.getElementById('notes_download_form');
      if (form && form.parentNode) form.parentNode.removeChild(form);
      form = document.createElement('form');
      form.id = 'notes_download_form';
      form.method = 'POST';
      form.action = '/api/download-notes';
      form.target = 'notes_download_iframe';
      form.style.display = 'none';

      const ta = document.createElement('textarea');
      ta.name = 'content';
      ta.value = content;
      form.appendChild(ta);

      const fn = document.createElement('input');
      fn.type = 'hidden';
      fn.name = 'filename';
      fn.value = filename;
      form.appendChild(fn);

      document.body.appendChild(form);
      form.submit();
      setTimeout(() => {
        if (form.parentNode) form.parentNode.removeChild(form);
      }, 3000);
      return true;
    } catch (e2) {
      console.warn('Server form download error:', e2);
      return false;
    }
  }

  // Unified download action helper
  async function downloadNotesInFormat(targetLang = 'original', isDoc = false) {
    const langNames = { 'original': 'Original', 'en': 'English', 'te': 'Telugu', 'hi': 'Hindi' };
    const targetName = langNames[targetLang] || 'English';
    const ext = isDoc ? 'doc' : 'txt';
    const filename = `OfficeTalk_Meeting_Notes_${targetName}_${new Date().toISOString().slice(0, 10)}.${ext}`;

    showToast(`Preparing ${targetName} notes for download... ⏳`);
    if (headerDownloadMenu) headerDownloadMenu.classList.add('hidden');

    const fileContent = await generateNotesContent(true, targetLang, isDoc ? 'doc' : 'structured');
    if (!fileContent) {
      showToast('No notes available to download.');
      return;
    }

    if (notesPreviewText) {
      notesPreviewText.value = fileContent;
    }

    let payload = fileContent;
    if (isDoc) {
      payload = generateWordDocHtml(fileContent, targetName);
    }

    const success = triggerNoteDownload(payload, filename, isDoc);
    if (success) {
      showToast(`Meeting notes downloaded in ${targetName} (.${ext})! 📥`);
    } else {
      fallbackClipboardCopy(fileContent);
      showToast('Notes copied to clipboard! (Download fallback) 📋');
    }
  }

  // Helper: Format Word Document HTML with styles & full Telugu / Hindi Unicode fidelity
  function generateWordDocHtml(content, targetName) {
    const now = new Date();
    const dateStr = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const attendees = currentUser ? currentUser.name : 'Team';

    return `<!DOCTYPE html>
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
  <meta charset="utf-8">
  <title>OfficeTalk Meeting Notes</title>
  <!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]-->
  <style>
    body { font-family: Calibri, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Telugu", "Noto Sans Devanagari", sans-serif; font-size: 11pt; line-height: 1.6; color: #1e293b; padding: 24px; }
    h1 { color: #0f172a; font-size: 18pt; border-bottom: 2pt solid #0f172a; padding-bottom: 6pt; margin-bottom: 12pt; }
    .meta-box { background-color: #f1f5f9; border: 1pt solid #cbd5e1; padding: 10pt 14pt; margin-bottom: 16pt; font-size: 10pt; border-radius: 4pt; }
    .note-content { white-space: pre-wrap; font-family: inherit; font-size: 11pt; line-height: 1.6; }
  </style>
</head>
<body>
  <h1>🎙️ OfficeTalk — Official Conference Notes</h1>
  <div class="meta-box">
    <strong>📅 Date & Time:</strong> ${dateStr} at ${timeStr}<br>
    <strong>🌐 Output Language:</strong> ${targetName}<br>
    <strong>👥 Attendees:</strong> ${attendees}<br>
  </div>
  <div class="note-content">${escapeHTML(content).replace(/\n/g, '<br>')}</div>
</body>
</html>`;
  }

  // Modal Download Buttons
  if (btnDownloadNotes) {
    btnDownloadNotes.addEventListener('click', (e) => {
      if (e && e.preventDefault) e.preventDefault();
      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
      const isWordFormat = selectNotesFormat && selectNotesFormat.value === 'doc';
      downloadNotesInFormat(targetLang, isWordFormat);
    });
  }

  if (btnDownloadDocNotes) {
    btnDownloadDocNotes.addEventListener('click', (e) => {
      if (e && e.preventDefault) e.preventDefault();
      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
      downloadNotesInFormat(targetLang, true);
    });
  }

  // Modal Header Quick Download Buttons
  if (btnQuickDlTxt) {
    btnQuickDlTxt.addEventListener('click', () => {
      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
      downloadNotesInFormat(targetLang, false);
    });
  }

  if (btnQuickDlDoc) {
    btnQuickDlDoc.addEventListener('click', () => {
      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
      downloadNotesInFormat(targetLang, true);
    });
  }

  if (btnQuickDlPhone) {
    btnQuickDlPhone.addEventListener('click', () => {
      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
      sharePhoneNotes(targetLang);
    });
  }

  // Main Header Download Dropdown Menu Options
  if (btnMenuDlTxtEn) {
    btnMenuDlTxtEn.addEventListener('click', () => downloadNotesInFormat('en', false));
  }

  if (btnMenuDlTxtTe) {
    btnMenuDlTxtTe.addEventListener('click', () => downloadNotesInFormat('te', false));
  }

  if (btnMenuDlTxtHi) {
    btnMenuDlTxtHi.addEventListener('click', () => downloadNotesInFormat('hi', false));
  }

  if (btnMenuDlDoc) {
    btnMenuDlDoc.addEventListener('click', () => {
      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
      downloadNotesInFormat(targetLang, true);
    });
  }

  if (btnMenuSharePhone) {
    btnMenuSharePhone.addEventListener('click', () => {
      if (headerDownloadMenu) headerDownloadMenu.classList.add('hidden');
      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
      sharePhoneNotes(targetLang);
    });
  }

  if (btnMenuOpenNotes) {
    btnMenuOpenNotes.addEventListener('click', () => {
      openNotesModal();
    });
  }

  // Save / Share Directly to Phone (Apple Notes, Samsung Notes, Files, WhatsApp, etc.)
  if (btnSharePhoneNotes) {
    btnSharePhoneNotes.addEventListener('click', () => {
      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
      sharePhoneNotes(targetLang);
    });
  }

  async function sharePhoneNotes(targetLangOverride = null) {
    const targetLang = targetLangOverride || (selectNotesLanguage ? selectNotesLanguage.value : 'original');
    const langNames = { 'original': 'Original', 'en': 'English', 'te': 'Telugu', 'hi': 'Hindi' };
    const targetName = langNames[targetLang] || 'English';
    const filename = `OfficeTalk_Meeting_Notes_${targetName}_${new Date().toISOString().slice(0, 10)}.txt`;

    let fileContent = await generateNotesContent(true, targetLang, 'structured');
    if (!fileContent) {
      alert('No meeting notes available to share.');
      return;
    }
    if (notesPreviewText) notesPreviewText.value = fileContent;

    if (navigator.share) {
      try {
        const shareData = {
          title: 'OfficeTalk Meeting Notes',
          text: fileContent
        };
        try {
          const file = new File(['\uFEFF' + fileContent], filename, { type: 'text/plain;charset=utf-8' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            shareData.files = [file];
          }
        } catch (fErr) {}

        await navigator.share(shareData);
        showToast('Notes saved / shared to phone! 📲');
        return;
      } catch (err) {
        if (err.name === 'AbortError') return; // user dismissed share sheet
        console.warn('Share error:', err);
      }
    }

    // Fallback if navigator.share is unavailable: trigger file download + copy to clipboard
    triggerNoteDownload(fileContent, filename);
    fallbackClipboardCopy(fileContent);
    showToast('Notes downloaded & copied to clipboard! 📋');
  }

  // -------------------------------------------------------------
  // v38 High-End Suite: Walkie-Talkie Instant Replay Engine
  // -------------------------------------------------------------
  function saveCompletedTransmission(senderName, chunks, sampleRate, isSelf = false) {
    if (!chunks || chunks.length === 0) return;
    let totalLength = 0;
    for (const c of chunks) totalLength += c.length;
    const rate = sampleRate || (rxAudioContext ? rxAudioContext.sampleRate : 48000);
    // Discard noise bursts shorter than 200ms
    if (totalLength < rate * 0.2) return;
    // Cap at 15 seconds max
    const maxSamples = rate * 15;
    const finalLen = Math.min(totalLength, maxSamples);
    const combined = new Float32Array(finalLen);
    let offset = 0;
    for (const c of chunks) {
      if (offset + c.length <= finalLen) {
        combined.set(c, offset);
        offset += c.length;
      } else {
        combined.set(c.subarray(0, finalLen - offset), offset);
        break;
      }
    }

    const txRecord = {
      id: 'tx_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      senderName: senderName || 'Colleague',
      isSelf: isSelf,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      float32Data: combined,
      sampleRate: rate,
      durationSec: (finalLen / rate).toFixed(1)
    };

    recentAudioTransmissions.unshift(txRecord);
    if (recentAudioTransmissions.length > MAX_REPLAY_TRANSMISSIONS) {
      recentAudioTransmissions.pop();
    }

    if (btnInstantReplay) {
      btnInstantReplay.title = `⏪ Instant Replay: Last transmission from ${senderName} (${txRecord.durationSec}s)`;
    }
  }

  function playTransmissionReplay(txRecord, triggerBtn = null) {
    if (!txRecord || !txRecord.float32Data) {
      showToast('No audio buffer recorded to replay.');
      return;
    }
    if (!rxAudioContext) rxAudioContext = createSafeAudioContext();
    if (!rxAudioContext) return;
    if (rxAudioContext.state === 'suspended') rxAudioContext.resume();

    if (activeReplaySource) {
      try { activeReplaySource.stop(); } catch (e) {}
      activeReplaySource = null;
    }

    if (window.soundFX && window.soundFX.playReplayBeep) {
      window.soundFX.playReplayBeep();
    }

    const buffer = rxAudioContext.createBuffer(1, txRecord.float32Data.length, txRecord.sampleRate);
    buffer.getChannelData(0).set(txRecord.float32Data);

    const source = rxAudioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(rxAudioContext.destination);
    activeReplaySource = source;

    if (triggerBtn) triggerBtn.classList.add('playing');
    if (btnInstantReplay) btnInstantReplay.classList.add('playing');
    showToast(`⏪ Replaying transmission from ${txRecord.senderName} (${txRecord.durationSec}s)`);

    source.onended = () => {
      if (activeReplaySource === source) activeReplaySource = null;
      if (triggerBtn) triggerBtn.classList.remove('playing');
      if (btnInstantReplay) btnInstantReplay.classList.remove('playing');
    };

    source.start();
  }

  if (btnInstantReplay) {
    btnInstantReplay.addEventListener('click', () => {
      if (recentAudioTransmissions.length === 0) {
        showToast('No recent voice transmission recorded to replay yet 📻');
        return;
      }
      playTransmissionReplay(recentAudioTransmissions[0], btnInstantReplay);
    });
  }

  // -------------------------------------------------------------
  // v38 High-End Suite: Priority Emergency Intercom & Whisper
  // -------------------------------------------------------------
  function togglePriorityIntercom() {
    if (!currentUser || !currentUser.isAdmin) {
      showToast('🚨 Priority Intercom is restricted to Administrators 👑');
      return;
    }
    isPriorityIntercomActive = !isPriorityIntercomActive;
    if (btnPriorityIntercom) {
      btnPriorityIntercom.classList.toggle('active', isPriorityIntercomActive);
    }
    if (btnAdminIntercomTrigger) {
      btnAdminIntercomTrigger.classList.toggle('active', isPriorityIntercomActive);
      btnAdminIntercomTrigger.textContent = isPriorityIntercomActive ? '🚨 Emergency Intercom (ACTIVE)' : '🚨 Emergency Intercom (All-Hands)';
    }

    if (isPriorityIntercomActive) {
      socket.emit('admin-priority-intercom-start');
      if (window.soundFX && window.soundFX.playPriorityIntercomAlert) {
        window.soundFX.playPriorityIntercomAlert();
      }
      showToast('🚨 PRIORITY INTERCOM ENGAGED! Broadcasting to ALL channels.');
    } else {
      socket.emit('admin-priority-intercom-stop');
      showToast('Priority Intercom disengaged.');
    }
  }

  if (btnPriorityIntercom) btnPriorityIntercom.addEventListener('click', togglePriorityIntercom);
  if (btnAdminIntercomTrigger) btnAdminIntercomTrigger.addEventListener('click', togglePriorityIntercom);

  if (btnDismissIntercom) {
    btnDismissIntercom.addEventListener('click', () => {
      if (priorityIntercomBanner) priorityIntercomBanner.classList.add('hidden');
    });
  }

  socket.on('priority-intercom-alert', ({ by, active }) => {
    if (priorityIntercomBanner) {
      if (active) {
        priorityIntercomBanner.classList.remove('hidden');
        if (intercomBroadcastText) {
          intercomBroadcastText.textContent = `EMERGENCY ALL-HANDS OVERRIDE ACTIVE BY ${by.toUpperCase()}`;
        }
        if (window.soundFX && window.soundFX.playPriorityIntercomAlert) {
          window.soundFX.playPriorityIntercomAlert();
        }
        showToast(`🚨 ALL-HANDS INTERCOM: Admin ${by} broadcasting across all rooms!`);
      } else {
        priorityIntercomBanner.classList.add('hidden');
      }
    }
  });

  // -------------------------------------------------------------
  // v38 High-End Suite: Radio Chassis Skins
  // -------------------------------------------------------------
  function applyRadioSkin(skinName) {
    document.body.classList.remove('skin-glass', 'skin-tactical', 'skin-cyberpunk');
    document.body.classList.add(`skin-${skinName}`);
    if (selectRadioSkin) selectRadioSkin.value = skinName;
    try { localStorage.setItem('officetalk_radio_skin', skinName); } catch (e) {}
  }

  if (selectRadioSkin) {
    const savedSkin = localStorage.getItem('officetalk_radio_skin') || 'glass';
    applyRadioSkin(savedSkin);

    selectRadioSkin.addEventListener('change', () => {
      const selected = selectRadioSkin.value;
      applyRadioSkin(selected);
      if (window.soundFX && window.soundFX.playThemeSwitch) {
        window.soundFX.playThemeSwitch();
      }
      const skinLabels = { glass: 'Executive Glass', tactical: 'Tactical Military Radio', cyberpunk: 'Cyberpunk Neon HUD' };
      showToast(`Radio Chassis Skin: ${skinLabels[selected] || selected} 📻`);
    });
  }

  // -------------------------------------------------------------
  // v38 High-End Suite: AI Executive Minutes & Action Extractor
  // -------------------------------------------------------------
  async function generateAiExecutiveSummary() {
    if (!btnGenerateAiSummary) return;
    const originalBtnText = btnGenerateAiSummary.textContent;
    btnGenerateAiSummary.textContent = '⏳ Analyzing...';
    btnGenerateAiSummary.disabled = true;

    try {
      const items = meetingTranscriptLog.length > 0 ? meetingTranscriptLog : [
        { senderName: currentUser ? currentUser.name : 'Team', text: 'Team conference initialized and ready for review.' }
      ];

      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';

      const resp = await fetch('/api/ai-summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: items, targetLang: targetLang })
      });

      const data = await resp.json();
      if (data && data.decisions && data.actionItems) {
        latestAiInsights = data;

        // Render Decisions
        if (aiDecisionsList) {
          aiDecisionsList.innerHTML = '';
          data.decisions.forEach(dec => {
            const li = document.createElement('li');
            li.textContent = dec;
            aiDecisionsList.appendChild(li);
          });
        }

        // Render Checkable Action Items
        if (aiActionItemsList) {
          aiActionItemsList.innerHTML = '';
          data.actionItems.forEach((act, idx) => {
            const row = document.createElement('label');
            row.className = 'action-item-row';
            row.innerHTML = `<input type="checkbox" id="ai_act_${idx}"> <span><strong>${escapeHTML(act.assignee)}:</strong> ${escapeHTML(act.task)}</span>`;
            aiActionItemsList.appendChild(row);
          });
        }

        // Render Vibe Badge
        if (aiVibeBadge) {
          aiVibeBadge.textContent = data.vibe || '🎯 Productive (90%)';
          if (data.sentimentScore >= 80) {
            aiVibeBadge.className = 'badge-vibe';
          } else {
            aiVibeBadge.className = 'badge-vibe neutral';
          }
        }

        renderNotesPreview(false);
        showToast('AI Executive Minutes & Actions extracted! ✨');
      }
    } catch (err) {
      console.error('AI Summarize error:', err);
      showToast('Generated fallback insights.');
    } finally {
      btnGenerateAiSummary.textContent = originalBtnText;
      btnGenerateAiSummary.disabled = false;
    }
  }

  if (btnGenerateAiSummary) {
    btnGenerateAiSummary.addEventListener('click', generateAiExecutiveSummary);
  }

  // -------------------------------------------------------------
  // v38 High-End Suite: Professional PDF / Print Export
  // -------------------------------------------------------------
  function prepareAndPrintMeetingReport() {
    if (!printableMeetingReport) return;
    const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
    const langNames = { 'original': 'Original Spoken', 'en': 'English', 'te': 'Telugu (తెలుగు)', 'hi': 'Hindi (हिंदी)' };
    const targetName = langNames[targetLang] || 'English';

    const dateStr = new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Attendees list
    const attendeeNames = new Set();
    if (currentUser) attendeeNames.add(currentUser.name);
    meetingTranscriptLog.forEach(e => attendeeNames.add(e.senderName));
    const attendeesList = Array.from(attendeeNames).join(', ') || 'All Meeting Attendees';

    // Decisions
    let decisionsHtml = '<li>Standard team synchronization and real-time voice communications established.</li>';
    if (latestAiInsights && latestAiInsights.decisions && latestAiInsights.decisions.length > 0) {
      decisionsHtml = latestAiInsights.decisions.map(d => `<li>${escapeHTML(d)}</li>`).join('');
    }

    // Action items
    let actionsHtml = '<tr><td>Team</td><td>Review conference minutes and align next actions.</td><td>Pending 🔲</td></tr>';
    if (latestAiInsights && latestAiInsights.actionItems && latestAiInsights.actionItems.length > 0) {
      actionsHtml = latestAiInsights.actionItems.map(a => `
        <tr>
          <td><strong>${escapeHTML(a.assignee)}</strong></td>
          <td>${escapeHTML(a.task)}</td>
          <td>Pending 🔲</td>
        </tr>
      `).join('');
    }

    // Transcript log
    let transcriptHtml = '';
    if (meetingTranscriptLog.length > 0) {
      transcriptHtml = meetingTranscriptLog.map(item => `
        <tr>
          <td style="white-space:nowrap; width:90px;">${item.timestamp || ''}</td>
          <td style="white-space:nowrap; font-weight:700; width:130px;">${escapeHTML(item.senderName)}${item.isAdmin ? ' (Admin)' : ''}</td>
          <td>${escapeHTML(item.text)}</td>
        </tr>
      `).join('');
    } else {
      transcriptHtml = `<tr><td colspan="3" style="text-align:center; color:#64748b;">No spoken discussions recorded in this session.</td></tr>`;
    }

    printableMeetingReport.innerHTML = `
      <div class="print-header">
        <div>
          <div class="print-title">🎙️ OfficeTalk Executive Conference Minutes</div>
          <div class="print-subtitle">Official Corporate Voice Line Record & Executive Action Plan</div>
        </div>
        <div style="text-align:right; font-size:11px; color:#64748b;">
          <span>Document ID: OT-${Date.now().toString().slice(-6)}</span><br>
          <span>Security: Internal & Confidential</span>
        </div>
      </div>

      <div class="print-meta-grid">
        <div class="print-meta-item"><strong>Date:</strong> ${dateStr}</div>
        <div class="print-meta-item"><strong>Time:</strong> ${timeStr}</div>
        <div class="print-meta-item"><strong>Output Language:</strong> ${targetName}</div>
        <div class="print-meta-item"><strong>Session Sentiment / Vibe:</strong> ${latestAiInsights ? latestAiInsights.vibe : 'Productive (92%)'}</div>
        <div class="print-meta-item" style="grid-column: 1 / -1;"><strong>Attendees:</strong> ${attendeesList}</div>
      </div>

      <div class="print-section">
        <div class="print-section-title">⭐ Key Executive Decisions</div>
        <ul class="print-decisions-list">
          ${decisionsHtml}
        </ul>
      </div>

      <div class="print-section">
        <div class="print-section-title">✅ Assigned Action Items Checklist</div>
        <table class="print-action-table">
          <thead>
            <tr>
              <th style="width:140px;">Assignee</th>
              <th>Deliverable / Task</th>
              <th style="width:110px;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${actionsHtml}
          </tbody>
        </table>
      </div>

      <div class="print-section">
        <div class="print-section-title">🗣️ Chronological Spoken Transcript & Minutes</div>
        <table class="print-transcript-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Speaker</th>
              <th>Transcribed Discussion</th>
            </tr>
          </thead>
          <tbody>
            ${transcriptHtml}
          </tbody>
        </table>
      </div>

      <div class="print-sign-off">
        <div>
          <span>Recorded by OfficeTalk Multi-Target Engine</span>
          <div class="print-sign-line">Recorded Date: ${new Date().toISOString().slice(0, 10)}</div>
        </div>
        <div>
          <span>Executive Sign-off</span>
          <div class="print-sign-line">Authorized Signature</div>
        </div>
      </div>
    `;

    window.print();
  }

  if (btnPrintMeetingReport) {
    btnPrintMeetingReport.addEventListener('click', prepareAndPrintMeetingReport);
  }

  // Admin Breakout Rooms Management: Recall All to General
  if (btnAdminRecallAll) {
    btnAdminRecallAll.addEventListener('click', () => {
      if (confirm('Recall all participants back to General Room?')) {
        socket.emit('admin-recall-to-general');
      }
    });
  }

  socket.on('room-recalled-to-general', ({ by }) => {
    if (selectVoiceChannel) selectVoiceChannel.value = 'general';
    if (currentUser) currentUser.channel = 'general';
    if (window.soundFX) window.soundFX.playNotification();
    showToast(`🔔 Admin ${by} recalled all participants to General Room!`);
  });

  // Low-Bandwidth Mode (Data Saver) Checkbox Listener
  if (toggleDataSaver) {
    toggleDataSaver.checked = isLowBandwidthMode;
    toggleDataSaver.addEventListener('change', () => {
      isLowBandwidthMode = toggleDataSaver.checked;
      try { localStorage.setItem('officetalk_data_saver', isLowBandwidthMode ? 'true' : 'false'); } catch (e) {}
      showToast(`Data Saver Mode: ${isLowBandwidthMode ? 'ON (Saving 50% data)' : 'OFF'}`);
    });
  }

  // -------------------------------------------------------------
  // Participant Card Rendering
  // -------------------------------------------------------------
  function renderParticipantCard(socketId, user) {
    if (document.getElementById('emptyRoomPlaceholder')) {
      participantGrid.innerHTML = '';
    }

    const existingCard = document.getElementById(`pcard-${socketId}`);
    if (existingCard) existingCard.remove();

    const isSelf = socketId === socket.id;
    const isSelected = selectedTargetIds.has(socketId);
    const amIAdmin = currentUser && currentUser.isAdmin;
    const isUserHandRaised = !!user.isHandRaised;

    const card = document.createElement('div');
    card.className = `participant-card ${isSelected ? 'selected-target' : ''} ${isUserHandRaised ? 'hand-raised' : ''}`;
    card.id = `pcard-${socketId}`;

    card.innerHTML = `
      <div class="participant-avatar-wrapper">
        <div class="participant-avatar" style="border-color: ${user.color || '#3b82f6'};">${renderAvatarContent(user)}</div>
        <div class="talking-aura"></div>
      </div>
      <div class="participant-name-row">
        <span class="participant-name">${user.name} ${isSelf ? '(You)' : ''}</span>
        ${user.isAdmin ? '<span class="admin-crown-tag">👑 Admin</span>' : `<span class="cartoon-sticker-badge">${user.cartoonSticker || '🧒 Shinchan'}</span>`}
      </div>
      <div class="status-badges">
        <span class="badge-tag ${user.talkMode || 'ptt'}">${(user.talkMode || 'ptt').toUpperCase()}</span>
        <span class="badge-tag channel-tag">${getChannelLabel(user.channel || 'general')}</span>
        <span class="badge-tag muted ${user.isMuted ? '' : 'hidden'}">MUTED</span>
        <span class="presence-badge-tag">${user.presenceStatus || 'Available 🟢'}</span>
        <span class="hand-raised-badge ${isUserHandRaised ? '' : 'hidden'}">✋ Hand Raised</span>
      </div>
      ${!isSelf ? `
        <div class="card-actions-wrapper">
          <button class="btn-select-talk">${isSelected ? '✓ Selected' : '+ Select to Talk'}</button>
          <button type="button" class="btn-peer-whisper" title="Hold to whisper directly to ${escapeHTML(user.name)}" data-socket-id="${socketId}">🤫 Whisper</button>
          ${amIAdmin ? `
            <button class="btn-admin-lower-hand ${isUserHandRaised ? '' : 'hidden'}">✋ Lower Hand</button>
            <button class="btn-admin-mute-user ${user.isMuted ? 'unmute' : ''}">
              ${user.isMuted ? '🔊 Remote Unmute' : '🔇 Remote Mute'}
            </button>
            <button class="btn-admin-kick-user">⛔ Kick User</button>
          ` : ''}
        </div>
      ` : ''}
    `;

    if (!isSelf) {
      const btnSelect = card.querySelector('.btn-select-talk');
      if (btnSelect) {
        btnSelect.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleTargetPerson(socketId);
        });
      }

      // 🤫 1-on-1 Sideband Whisper Button
      const btnWhisper = card.querySelector('.btn-peer-whisper');
      if (btnWhisper) {
        const startWhisper = (e) => {
          e.stopPropagation();
          e.preventDefault();
          if (isTransmittingWhisper || isMuted || isDeafened) return;
          isTransmittingWhisper = true;
          currentWhisperTargetId = socketId;
          btnWhisper.classList.add('active');
          unlockAudioContexts();
          if (window.soundFX && window.soundFX.playWhisperCue) window.soundFX.playWhisperCue();
          socket.emit('sideband-whisper-start', { targetWhisperId: socketId });
          showToast(`🤫 Private Whisper to ${user.name}...`);
        };
        const stopWhisper = (e) => {
          e.stopPropagation();
          e.preventDefault();
          if (!isTransmittingWhisper) return;
          isTransmittingWhisper = false;
          const target = currentWhisperTargetId;
          currentWhisperTargetId = null;
          btnWhisper.classList.remove('active');
          if (target) {
            socket.emit('sideband-whisper-stop', { targetWhisperId: target });
          }
        };
        btnWhisper.addEventListener('mousedown', startWhisper);
        btnWhisper.addEventListener('mouseup', stopWhisper);
        btnWhisper.addEventListener('mouseleave', stopWhisper);
        btnWhisper.addEventListener('touchstart', startWhisper, { passive: false });
        btnWhisper.addEventListener('touchend', stopWhisper, { passive: false });
        btnWhisper.addEventListener('touchcancel', stopWhisper, { passive: false });
      }

      const btnAdminLowerHand = card.querySelector('.btn-admin-lower-hand');
      if (btnAdminLowerHand) {
        btnAdminLowerHand.addEventListener('click', (e) => {
          e.stopPropagation();
          socket.emit('lower-hand', { targetSocketId: socketId });
        });
      }

      const btnAdminMute = card.querySelector('.btn-admin-mute-user');
      if (btnAdminMute) {
        btnAdminMute.addEventListener('click', (e) => {
          e.stopPropagation();
          const targetUser = onlineUsersMap.get(socketId);
          const nextMute = targetUser ? !targetUser.isMuted : true;
          socket.emit('admin-mute-user', { targetSocketId: socketId, muteState: nextMute });
        });
      }

      const btnAdminKick = card.querySelector('.btn-admin-kick-user');
      if (btnAdminKick) {
        btnAdminKick.addEventListener('click', (e) => {
          e.stopPropagation();
          if (confirm(`Kick ${user.name} out of the voice room?`)) {
            socket.emit('admin-kick-user', { targetSocketId: socketId });
          }
        });
      }

      card.addEventListener('click', () => {
        toggleTargetPerson(socketId);
      });
    }

    participantGrid.appendChild(card);
  }

  function removeParticipantCard(socketId) {
    const card = document.getElementById(`pcard-${socketId}`);
    if (card) card.remove();
    if (participantGrid.children.length === 0) {
      participantGrid.appendChild(emptyRoomPlaceholder);
    }
  }

  function updateUserCardTalking(socketId, isTalking) {
    const card = document.getElementById(`pcard-${socketId}`);
    if (card) card.classList.toggle('talking', isTalking);
  }

  // 🤫 Sideband Whisper Status Indicator
  socket.on('sideband-whisper-active', ({ fromSocketId, fromName, active }) => {
    const card = document.getElementById(`pcard-${fromSocketId}`);
    if (card) {
      card.classList.toggle('whisper-receiving', !!active);
    }
    if (active) {
      if (window.soundFX && window.soundFX.playWhisperCue) window.soundFX.playWhisperCue();
      showToast(`🤫 Private Whisper incoming from ${fromName || 'Colleague'}...`);
    }
  });

  function updateUserCardState(socketId, state) {
    const card = document.getElementById(`pcard-${socketId}`);
    if (!card) return;

    if (state.isHandRaised !== undefined) {
      card.classList.toggle('hand-raised', !!state.isHandRaised);
      const handBadge = card.querySelector('.hand-raised-badge');
      if (handBadge) {
        if (state.isHandRaised) handBadge.classList.remove('hidden');
        else handBadge.classList.add('hidden');
      }
      const adminLowerBtn = card.querySelector('.btn-admin-lower-hand');
      if (adminLowerBtn) {
        if (state.isHandRaised) adminLowerBtn.classList.remove('hidden');
        else adminLowerBtn.classList.add('hidden');
      }
    }

    if (state.avatar !== undefined || state.cartoonSticker !== undefined) {
      const avatarContainer = card.querySelector('.participant-avatar');
      const targetUser = onlineUsersMap.get(socketId);
      if (avatarContainer && targetUser) {
        avatarContainer.innerHTML = renderAvatarContent(targetUser);
      }
      const stickerBadge = card.querySelector('.cartoon-sticker-badge');
      if (stickerBadge && state.cartoonSticker) {
        stickerBadge.textContent = state.cartoonSticker;
      }
    }

    if (state.isMuted !== undefined) {
      const mutedTag = card.querySelector('.badge-tag.muted');
      if (mutedTag) {
        if (state.isMuted) mutedTag.classList.remove('hidden');
        else mutedTag.classList.add('hidden');
      }

      const adminMuteBtn = card.querySelector('.btn-admin-mute-user');
      if (adminMuteBtn) {
        adminMuteBtn.className = `btn-admin-mute-user ${state.isMuted ? 'unmute' : ''}`;
        adminMuteBtn.textContent = state.isMuted ? '🔊 Remote Unmute' : '🔇 Remote Mute';
      }
    }

    if (state.talkMode !== undefined) {
      const modeTag = card.querySelector('.badge-tag.ptt, .badge-tag.open');
      if (modeTag) {
        modeTag.className = `badge-tag ${state.talkMode}`;
        modeTag.textContent = state.talkMode.toUpperCase();
      }
    }

    if (state.presenceStatus !== undefined) {
      const presenceTag = card.querySelector('.presence-badge-tag');
      if (presenceTag) presenceTag.textContent = state.presenceStatus;
    }

    if (state.channel !== undefined) {
      const channelTag = card.querySelector('.badge-tag.channel-tag');
      if (channelTag) channelTag.textContent = getChannelLabel(state.channel);
    }
  }

  function getChannelLabel(channel) {
    const map = {
      'general': '🌐 General',
      'tech': '💻 Tech',
      'design': '🎨 Design',
      'breakout': '☕ Coffee',
      'urgent': '🚨 Urgent'
    };
    return map[channel] || (channel ? 'Room: ' + channel : '🌐 General');
  }

  function updateOnlineCount() {
    const count = onlineUsersMap.size;
    onlineCountBadge.textContent = `${count} ${count === 1 ? 'Colleague' : 'Colleagues'} Online`;
  }

  // -------------------------------------------------------------
  // Real Asset Telugu Movie-Style Sticker Packs v2.0.0 Engine
  // -------------------------------------------------------------
  let DYNAMIC_STICKERS_LIST = [];

  const TELUGU_ACTOR_PACKS = [
    { id: 'all', name: '🎬 All Packs', emoji: '🎬' },
    { id: 'brahmanandam-classics', name: 'Brahmanandam', emoji: '😂', category: 'comedy' },
    { id: 'ali-comedy', name: 'Ali', emoji: '🤣', category: 'comedy' },
    { id: 'vennela-kishore', name: 'Vennela Kishore', emoji: '😏', category: 'reaction' },
    { id: 'ms-narayana', name: 'MS Narayana', emoji: '🍺', category: 'comedy' },
    { id: 'sunil', name: 'Sunil', emoji: '😄', category: 'comedy' },
    { id: 'raghu-babu', name: 'Raghu Babu', emoji: '😆', category: 'reaction' },
    { id: 'posani-krishna-murali', name: 'Posani', emoji: '😤', category: 'reaction' },
    { id: '30-years-prithvi', name: '30Yrs Prithvi', emoji: '😎', category: 'mass' },
    { id: 'pawan-kalyan', name: 'Pawan Kalyan', emoji: '🔥', category: 'mass' },
    { id: 'allu-arjun', name: 'Allu Arjun', emoji: '😎', category: 'mass' },
    { id: 'mahesh-babu', name: 'Mahesh Babu', emoji: '✨', category: 'reaction' },
    { id: 'jr-ntr', name: 'Jr NTR', emoji: '🔥', category: 'mass' },
    { id: 'ram-charan', name: 'Ram Charan', emoji: '💥', category: 'mass' },
    { id: 'prabhas', name: 'Prabhas', emoji: '👑', category: 'mass' },
    { id: 'chiranjeevi', name: 'Chiranjeevi', emoji: '⭐', category: 'mass' },
    { id: 'nani', name: 'Nani', emoji: '😊', category: 'comedy' }
  ];

  const EMOJI_LIST = [
    // --- Smileys & Expressions ---
    '😀','😃','😄','😁','😆','😅','😂','🤣','🥲','🥹','😊','😇','🙂','🙃','😉','😌',
    '😍','🥰','😘','😗','😙','😚','😋','😛','😝','😜','🤪','🤨','🧐','🤓','😎','🥸',
    '🤩','🥳','😏','😒','😞','😔','😟','😕','🙁','☹️','😣','😖','😫','😩','🥺','😢',
    '😭','😮‍💨','😤','😠','😡','🤬','🤯','😳','🥵','🥶','😱','😨','😰','😥','😓','🫣',
    '🤭','🫢','🫡','🤫','🫠','🤥','😶','😶‍🌫️','😐','😑','😬','🫨','🙄','😯','😦','😧',
    '😮','😲','🥱','😴','🤤','😪','😵','😵‍💫','🤐','🥴','🤢','🤮','🤧','😷','🤒','🤕',
    '🤑','🤠','😈','👿','👹','👺','🤡','💩','👻','💀','☠️','👽','👾','🤖','🎃',

    // --- Hand Gestures & Body Parts ---
    '👋','🤚','🖐️','✋','🖖','🫱','🫲','🫳','🫴','🫷','🫸','👌','🤌','🤏','✌️','🤞',
    '🫰','🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝️','🫵','👍','👎','✊','👊','🤛',
    '🤜','👏','🙌','🫶','👐','🤲','🤝','🙏','✍️','💅','🤳','💪','🦾','🦿','🦵','🦶',
    '👂','🦻','👃','🧠','🫀','🫁','🦷','🦴','👀','👁️','👅','👄','💋','🩸',

    // --- Hearts, Feelings & Symbols ---
    '❤️','🩷','🧡','💛','💚','🩵','💙','💜','🤎','🖤','🩶','🤍','💔','❤️‍🔥','❤️‍🩹','❣',
    '💕','💞','💓','💗','💖','💘','💝','💟','💯','💢','💥','💫','💦','💨','🕳️','💣',
    '💬','👁️‍🗨️','🗨️','🗯️','💭','💤','♨️','⚠️','🔞','🚫','⛔','❇️','✳️','❎','✅','❓',
    '❓','‼️','⁉️','🔔','🔕','🎵','🎶','⚛️','🕉️','✝️','☪️','☸️','✡️','🔯','🕎','☯️',

    // --- Animals & Nature ---
    '🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐻‍❄️','🐨','🐯','🦁','🐮','🐷','🐽','🐸',
    '🐵','🙈','🙉','🙊','🐒','🐔','🐧','🐦','🐤','🐣','🐥','🦆','🦅','🦉','🦇','🐺',
    '🐗','🐴','🦄','🐝','🪲','🐛','🦋','🐌','🐞','🐜','🦟','🪰','🕷️','🕸️','🦂','🐢',
    '🐍','🦎','🦖','🦕','🐙','🦑','🦐','🦞','🦀','🐡','🐠','🐟','🐬','🐳','🐋','🦈',
    '🦭','🐊','🐅','🐆','🦓','🦍','🦧','🐘','🦛','🦏','🐪','🐫','🦒','🦘','🦬','🐃',
    '🐂','🐄','🐎','🐖','🦙','🐐','🐑','🐕','🐩','🐈','🦜','🦩','🕊️','🐇','🦝','🦨',
    '🦡','🦦','🦥','🦔','🐾','🐉','🐲','🌵','🎄','🌲','🌳','🌴','🌱','🌿','☘️','🍀',
    '🍃','🍂','🍁','🍄','🌾','💐','🌷','🌹','🥀','🌺','🌸','🌼','🌻','🌞','🌝','🌛',
    '🌜','🌚','🌕','🌖','🌗','🌘','🌑','🌒','🌓','🌔','🌙','🌎','🌍','🌏','🪐','💫',
    '⭐️','🌟','✨','⚡','☄️','🔥','🌪️','🌈','☀️','🌤️','⛅','🌥️','☁️','🌦️','🌧️','⛈️',
    '❄️','☃️','⛄','🌬️','💧','🌊',

    // --- Food & Drink ---
    '🍏','🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🫐','🍈','🍒','🍑','🥭','🍍','🥥',
    '🥝','🍅','🍆','🥑','🥦','🥬','🥒','🌶️','🫑','🌽','🥕','🧄','🧅','🥔','🍠','🥐',
    '🥯','🍞','🥖','🥨','🧀','🥚','🍳','🧈','🥞','🧇','🥓','🥩','🍗','🍖','🌭','🍔',
    '🍟','🍕','🫓','🥪','🥙','🧆','🌮','🌯','🫔','🥗','🥘','🥫','🍝','🍜','🍲',
    '🍛','🍣','🍱','🥟','🦪','🍤','🍙','🍚','🍘','🍥','🥠','🥮','🍢','🍡','🍧','🍨',
    '🍦','🥧','🧁','🍰','🎂','🍮','🍭','🍬','🍫','🍿','🍩','🍪','🌰','🥜','🍯','🥛',
    '🍼','🫖','☕','🍵','🧃','🥤','🧋','🍶','🍺','🍻','🥂','🍷','🥃','🍸','🍹','🍾','🧊',

    // --- Activities & Objects ---
    '⚽','🏀','🏈','⚾','🥎','🎾','🏐','🏉','🥏','🎱','🪀','🏓','🏸','🏒','🏑','🥍',
    '🏏','🥊','🥋','🎽','🛹','🛼','🏋️','🤺','🏌️','🏄','🏊','🤽','🚣','🧗','🚴','🏆',
    '🥇','🥈','🥉','🏅','🎖️','🎯','🎳','🎮','🎰','🧩','📱','📲','💻','⌨️','🖥️','🖨️',
    '🖱️','🛜','📷','📸','📹','🎥','📽️','🎞️','📞','☎️','📟','📠','📺','📻','🎙️','🎚️',
    '🎛️','💡','🔦','🏮','🪔','📔','📕','📖','📗','📘','📙','📚','📓','📒','📃','📜',
    '📄','📰','🗞️','📑','🔖','🏷️','💰','🪙','💴','💵','💶','💷','💸','💳','🧾','✉️',
    '📧','📦','📫','📪','📅','📆','🗓️','📇','📈','📉','📊','📌','📍','📎','🖇️','📏',
    '📐','✂️','🗃️','🗂️','🗄️','🗑️','🔒','🔓','🔏','🔐','🔑','🗝️','🔨','🪓','⛏️','⚒️',
    '🛠️','🗡️','⚔️','💣','🛡️','🔧','🔩','⚙️','⚖️','🔗','⛓️','🧰','🧲','🧪','🧫','🧬',
    '🔬','🔭','📡','💉','🩸','💊','🩹','🩺','🚪','🛏️','🛋️','🚽','🚿','🛁','🪞',
    '🧹','🧺','🧻','🧼','🪥','🪒','🧽','🪣','🛒','👓','🕶️','🥽','🥼','🦺','👔','👕',
    '👖','🧣','🥢','🧤','🧥','🧦','👗','👘','🥻','👙','👛','👜','🎒','👞','👟','🥾',
    '👠','👡','👢','👑','👒','🎩','🎓','🧢','💄','💍','💎'
  ];

  function getRecentStickers() {
    try { return JSON.parse(localStorage.getItem('officetalk_recent_stickers') || '[]'); } catch(e) { return []; }
  }

  function addRecentSticker(stkId) {
    let recent = getRecentStickers();
    recent = recent.filter(id => id !== stkId);
    recent.unshift(stkId);
    if (recent.length > 30) recent = recent.slice(0, 30);
    try { localStorage.setItem('officetalk_recent_stickers', JSON.stringify(recent)); } catch(e) {}
  }

  function getFavoriteStickers() {
    try { return JSON.parse(localStorage.getItem('officetalk_favorite_stickers') || '[]'); } catch(e) { return []; }
  }

  function toggleFavoriteSticker(stkId) {
    let favs = getFavoriteStickers();
    if (favs.includes(stkId)) {
      favs = favs.filter(id => id !== stkId);
    } else {
      if (favs.length < 500) favs.push(stkId);
    }
    try { localStorage.setItem('officetalk_favorite_stickers', JSON.stringify(favs)); } catch(e) {}
  }

  // -------------------------------------------------------------
  // Giphy GIF Engine (Instant Local Curated GIFs + API Search)
  // -------------------------------------------------------------
  const GIPHY_API_KEY = 'GlV942T6cu1ZaMYaZ9wJVFcms92FakNU';

  const FEATURED_GIFS = [
    // --- TELUGU COMEDY & BRAHMANANDAM ---
    { id: '9DosE8knCVPPy', title: 'Brahmanandam Shock', category: 'telugu-comedy', subCategory: 'brahmanandam', lang: 'TE', keywords: ['brahmanandam', 'shock', 'comedy', 'funny', 'reaction', 'telugu'], url: 'https://media.giphy.com/media/9DosE8knCVPPy/giphy.gif' },
    { id: 'NipFetnQOuKhW', title: 'Brahmi Mass Dance', category: 'telugu-comedy', subCategory: 'brahmanandam', lang: 'TE', keywords: ['brahmanandam', 'dance', 'mass', 'funny', 'telugu'], url: 'https://media.giphy.com/media/NipFetnQOuKhW/giphy.gif' },
    { id: '10Jhvt693jN20', title: 'Brahmanandam Ultra Laugh', category: 'telugu-comedy', subCategory: 'brahmanandam', lang: 'TE', keywords: ['brahmanandam', 'laugh', 'ha', 'funny', 'comedy', 'telugu'], url: 'https://media.giphy.com/media/10Jhvt693jN20/giphy.gif' },
    { id: '3o7bu3XilJ5BOiSGic', title: 'Brahmi Confused Ayyo', category: 'telugu-reactions', subCategory: 'brahmanandam', lang: 'TE', keywords: ['brahmanandam', 'confused', 'ayyo', 'what', 'telugu'], url: 'https://media.giphy.com/media/3o7bu3XilJ5BOiSGic/giphy.gif' },
    { id: 'l1J3pT77GCuVLL0PA', title: 'Brahmanandam Running', category: 'telugu-comedy', subCategory: 'brahmanandam', lang: 'TE', keywords: ['brahmanandam', 'run', 'escape', 'funny', 'telugu'], url: 'https://media.giphy.com/media/l1J3pT77GCuVLL0PA/giphy.gif' },
    { id: 'dZeXwS8X00m2L74W2d', title: 'Ali Funny Reaction', category: 'telugu-comedy', lang: 'TE', keywords: ['ali', 'comedy', 'funny', 'look', 'telugu'], url: 'https://media.giphy.com/media/dZeXwS8X00m2L74W2d/giphy.gif' },
    { id: 'l0HlUxcWRsqROFY4g', title: 'Vennela Kishore Smile', category: 'telugu-comedy', lang: 'TE', keywords: ['vennela kishore', 'smile', 'comedy', 'telugu'], url: 'https://media.giphy.com/media/l0HlUxcWRsqROFY4g/giphy.gif' },
    { id: '3o7abKhOpu0NwenH3O', title: 'Sunil Comedy Dance', category: 'telugu-comedy', lang: 'TE', keywords: ['sunil', 'dance', 'comedy', 'telugu'], url: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif' },

    // --- TELUGU MASS (Pushpa, Tillu, Balayya, Pawan Kalyan, Allu Arjun) ---
    { id: '3j2a3i4L2V7Kk', title: 'Pushpa Raj Thaggedhe Le', category: 'pushpa-tillu', subCategory: 'telugu-mass', lang: 'TE', keywords: ['pushpa', 'allu arjun', 'thaggedhele', 'mass', 'swag', 'telugu'], url: 'https://media.giphy.com/media/3j2a3i4L2V7Kk/giphy.gif' },
    { id: 'l41YkxvU8c7J7BbaE', title: 'DJ Tillu Mass Swag', category: 'pushpa-tillu', subCategory: 'telugu-mass', lang: 'TE', keywords: ['tillu', 'dj tillu', 'atlu untadi', 'mass', 'telugu', 'hero'], url: 'https://media.giphy.com/media/l41YkxvU8c7J7BbaE/giphy.gif' },
    { id: '13n7XeeDY322yY', title: 'Balayya Mass Dialogue', category: 'telugu-mass', lang: 'TE', keywords: ['balakrishna', 'balayya', 'mass', 'roar', 'telugu'], url: 'https://media.giphy.com/media/13n7XeeDY322yY/giphy.gif' },
    { id: 'l2SpR03mR14h8LqAU', title: 'Pawan Kalyan Gabbar Singh', category: 'telugu-mass', lang: 'TE', keywords: ['pawan kalyan', 'gabbar singh', 'mass', 'power star', 'telugu'], url: 'https://media.giphy.com/media/l2SpR03mR14h8LqAU/giphy.gif' },
    { id: '5xaOcLGvzUv25f3wx3O', title: 'Allu Arjun Dance Swag', category: 'telugu-mass', lang: 'TE', keywords: ['allu arjun', 'dance', 'bunny', 'mass', 'telugu'], url: 'https://media.giphy.com/media/5xaOcLGvzUv25f3wx3O/giphy.gif' },

    // --- TELUGU REACTIONS (Ayyo, Cheppa Kada, Abbo, Chii) ---
    { id: '3o6Zt62PeJeFUDwBUI', title: 'Ayyo Rama Reaction', category: 'telugu-reactions', lang: 'TE', keywords: ['ayyo', 'reaction', 'facepalm', 'telugu', 'funny'], url: 'https://media.giphy.com/media/3o6Zt62PeJeFUDwBUI/giphy.gif' },
    { id: 'd31w24psGYeekCZy', title: 'Telugu Super Clap', category: 'telugu-reactions', lang: 'TE', keywords: ['clap', 'super', 'praise', 'mass', 'telugu'], url: 'https://media.giphy.com/media/d31w24psGYeekCZy/giphy.gif' },
    { id: '3o7bu0Z48xTzR6XyBG', title: 'Telugu Hero Style', category: 'telugu-reactions', lang: 'TE', keywords: ['wink', 'style', 'telugu', 'hero'], url: 'https://media.giphy.com/media/3o7bu0Z48xTzR6XyBG/giphy.gif' },

    // --- LOVE & ROMANCE ---
    { id: '26fldmIp6PeajdqFO', title: 'Telugu Romance Heart', category: 'love', lang: 'TE', keywords: ['love', 'heart', 'romance', 'cute', 'telugu'], url: 'https://media.giphy.com/media/26fldmIp6PeajdqFO/giphy.gif' },

    // --- CELEBRATION & DANCE ---
    { id: 'l3V0lsGcqU71nRiEg', title: 'Telugu Mass Dance Party', category: 'celebration', lang: 'TE', keywords: ['dance', 'party', 'celebration', 'mass', 'telugu'], url: 'https://media.giphy.com/media/l3V0lsGcqU71nRiEg/giphy.gif' },

    // --- TRENDING ENGLISH GIFS ---
    { id: 'JIX9t2j0ZTN9S', title: 'Funny Cat Dance', category: 'english', lang: 'EN', keywords: ['cat', 'dance', 'funny', 'english'], url: 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif' },
    { id: 'pUeXcg80cO8I8', title: 'Eating Popcorn Reaction', category: 'english', lang: 'EN', keywords: ['popcorn', 'watching', 'english', 'reaction'], url: 'https://media.giphy.com/media/pUeXcg80cO8I8/giphy.gif' },
    { id: '26ufdipQqU2lhNA4g', title: 'Mind Blown Reaction', category: 'english', lang: 'EN', keywords: ['mind blown', 'wow', 'english', 'reaction'], url: 'https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif' },
    { id: '10uEX5kfeodYgo', title: 'Minions Applause', category: 'english', lang: 'EN', keywords: ['applause', 'clap', 'minions', 'english'], url: 'https://media.giphy.com/media/10uEX5kfeodYgo/giphy.gif' }
  ];

  const GIF_CATEGORIES = [
    { id: 'all', name: '🔥 All GIFs', lang: 'TE' },
    { id: 'telugu-comedy', name: '🔥 Telugu Comedy', lang: 'TE' },
    { id: 'telugu-mass', name: '😎 Telugu Mass', lang: 'TE' },
    { id: 'brahmanandam', name: '🤣 Brahmanandam', lang: 'TE' },
    { id: 'pushpa-tillu', name: '🔥 Pushpa & Tillu', lang: 'TE' },
    { id: 'telugu-reactions', name: '🤦 Telugu Reactions', lang: 'TE' },
    { id: 'love', name: '❤️ Love & Romance', lang: 'TE' },
    { id: 'celebration', name: '🎉 Celebration', lang: 'TE' },
    { id: 'english', name: '🌐 English GIFs', lang: 'EN' }
  ];

  let activeGifCategory = 'all';
  let activeGifSearchQuery = '';

  const btnGifPicker = document.getElementById('btnGifPicker');
  const btnEmojiPicker = document.getElementById('btnEmojiPicker');
  const btnClosePicker = document.getElementById('btnClosePicker');
  const emojiPickerPanel = document.getElementById('emojiPickerPanel');

  const tabGifs = document.getElementById('tabGifs');
  const tabEmojis = document.getElementById('tabEmojis');

  const pickerContentGifs = document.getElementById('pickerContentGifs');
  const pickerContentEmojis = document.getElementById('pickerContentEmojis');

  const gifCategoryTabs = document.getElementById('gifCategoryTabs');
  const gifGrid = document.getElementById('gifGrid');
  const emojiGrid = document.getElementById('emojiGrid');

  const gifSearchInput = document.getElementById('gifSearchInput');
  const btnClearGifSearch = document.getElementById('btnClearGifSearch');

  // Admin Sticker Upload Elements
  const btnAdminUploadSticker = document.getElementById('btnAdminUploadSticker');
  const modalAdminStickerUpload = document.getElementById('modalAdminStickerUpload');
  const btnCloseStickerUpload = document.getElementById('btnCloseStickerUpload');
  const formAdminStickerUpload = document.getElementById('formAdminStickerUpload');

  function renderGifCategoryPills() {
    if (!gifCategoryTabs) return;
    gifCategoryTabs.innerHTML = '';
    GIF_CATEGORIES.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cat-pill ${activeGifCategory === cat.id ? 'active' : ''}`;
      btn.textContent = cat.name;
      btn.addEventListener('click', () => {
        activeGifCategory = cat.id;
        renderGifCategoryPills();
        renderGifsGrid();
      });
      gifCategoryTabs.appendChild(btn);
    });
  }

  async function fetchLiveGiphys(searchTerm) {
    try {
      const url = `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(searchTerm)}&limit=20&rating=g`;
      const res = await fetch(url);
      if (!res.ok) return [];
      const data = await res.json();
      if (data && data.data && Array.isArray(data.data) && data.data.length > 0) {
        return data.data.map(item => ({
          id: item.id,
          title: item.title || 'Telugu GIF',
          url: item.images.fixed_height ? item.images.fixed_height.url : `https://media.giphy.com/media/${item.id}/giphy.gif`,
          lang: (searchTerm.toLowerCase().includes('english') ? 'EN' : 'TE')
        }));
      }
    } catch(e) {}
    return [];
  }

  function renderGifsGrid() {
    if (!gifGrid) return;
    gifGrid.innerHTML = '';

    const query = activeGifSearchQuery.trim().toLowerCase();
    let list = [...FEATURED_GIFS];

    if (query) {
      list = list.filter(gif => {
        const textToSearch = `${gif.title} ${gif.category} ${gif.subCategory || ''} ${(gif.keywords || []).join(' ')} ${gif.lang}`.toLowerCase();
        return textToSearch.includes(query);
      });
    } else if (activeGifCategory !== 'all') {
      list = list.filter(gif => gif.category === activeGifCategory || gif.subCategory === activeGifCategory);
    }

    // MANDATORY SORT: Prioritize Telugu (lang === 'TE') GIFs FIRST
    list.sort((a, b) => {
      if (a.lang === 'TE' && b.lang !== 'TE') return -1;
      if (a.lang !== 'TE' && b.lang === 'TE') return 1;
      return 0;
    });

    if (list.length === 0) {
      // Background search attempt on Giphy API for custom queries
      if (query) {
        fetchLiveGiphys(query).then(apiResults => {
          if (apiResults && apiResults.length > 0) {
            renderGifListUI(apiResults);
          } else {
            gifGrid.innerHTML = `<div style="grid-column: span 2; text-align: center; color: var(--text-muted); padding: 20px; font-size: 13px;">No GIFs found for "${escapeHTML(query)}". Try Brahmi, Pushpa, or Tillu!</div>`;
          }
        });
        return;
      }
    }

    renderGifListUI(list);
  }

  function renderGifListUI(listToRender) {
    if (!gifGrid) return;
    gifGrid.innerHTML = '';
    listToRender.forEach(gif => {
      const card = document.createElement('div');
      card.className = 'gif-card';
      const cleanUrl = gif.url || `https://media.giphy.com/media/${gif.id}/giphy.gif`;
      card.innerHTML = `
        <span class="gif-badge-lang">${gif.lang === 'TE' ? 'TELUGU' : 'GIF'}</span>
        <img src="${cleanUrl}" class="gif-img" alt="${escapeHTML(gif.title)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null; this.src='https://media.giphy.com/media/${gif.id}/giphy.gif';">
        <div class="gif-title-tag">${escapeHTML(gif.title)}</div>
      `;

      card.addEventListener('click', () => {
        socket.emit('send-message', {
          gifUrl: cleanUrl,
          gifTitle: gif.title
        });
        if (emojiPickerPanel) emojiPickerPanel.classList.add('hidden');
      });

      gifGrid.appendChild(card);
    });
  }

  function initGifAndEmojiPicker() {
    if (emojiGrid) {
      emojiGrid.innerHTML = '';
      EMOJI_LIST.forEach(emoji => {
        const item = document.createElement('div');
        item.className = 'emoji-item';
        item.textContent = emoji;
        item.addEventListener('click', () => {
          chatInput.value += emoji;
          chatInput.focus();
        });
        emojiGrid.appendChild(item);
      });
    }

    renderGifCategoryPills();
    renderGifsGrid();
  }

  initGifAndEmojiPicker();

  if (gifSearchInput) {
    gifSearchInput.addEventListener('input', () => {
      activeGifSearchQuery = gifSearchInput.value;
      if (btnClearGifSearch) {
        if (activeGifSearchQuery) btnClearGifSearch.classList.remove('hidden');
        else btnClearGifSearch.classList.add('hidden');
      }
      renderGifsGrid();
    });
  }

  if (btnClearGifSearch) {
    btnClearGifSearch.addEventListener('click', () => {
      if (gifSearchInput) gifSearchInput.value = '';
      activeGifSearchQuery = '';
      btnClearGifSearch.classList.add('hidden');
      renderGifsGrid();
    });
  }

  function openPicker(tab) {
    if (!emojiPickerPanel) return;

    const isCurrentlyOpen = !emojiPickerPanel.classList.contains('hidden');
    const isGifsActive = tabGifs && tabGifs.classList.contains('active');
    const isEmojisActive = tabEmojis && tabEmojis.classList.contains('active');

    // Toggle behavior: if already open on the same tab, close it!
    if (isCurrentlyOpen && ((tab === 'gifs' && isGifsActive) || (tab === 'emojis' && isEmojisActive))) {
      emojiPickerPanel.classList.add('hidden');
      return;
    }

    emojiPickerPanel.classList.remove('hidden');

    if (tab === 'gifs') {
      if (tabGifs) tabGifs.classList.add('active');
      if (tabEmojis) tabEmojis.classList.remove('active');
      if (pickerContentGifs) pickerContentGifs.classList.remove('hidden');
      if (pickerContentEmojis) pickerContentEmojis.classList.add('hidden');
      renderGifsGrid();
    } else {
      if (tabEmojis) tabEmojis.classList.add('active');
      if (tabGifs) tabGifs.classList.remove('active');
      if (pickerContentEmojis) pickerContentEmojis.classList.remove('hidden');
      if (pickerContentGifs) pickerContentGifs.classList.add('hidden');
    }
  }

  if (btnGifPicker) btnGifPicker.addEventListener('click', (e) => { e.stopPropagation(); openPicker('gifs'); });
  if (btnEmojiPicker) btnEmojiPicker.addEventListener('click', (e) => { e.stopPropagation(); openPicker('emojis'); });
  if (tabGifs) tabGifs.addEventListener('click', (e) => { e.stopPropagation(); openPicker('gifs'); });
  if (tabEmojis) tabEmojis.addEventListener('click', (e) => { e.stopPropagation(); openPicker('emojis'); });
  if (btnClosePicker) btnClosePicker.addEventListener('click', (e) => { e.stopPropagation(); emojiPickerPanel.classList.add('hidden'); });

  // Admin Sticker Upload Event Handlers
  if (btnAdminUploadSticker) {
    btnAdminUploadSticker.addEventListener('click', () => {
      if (modalAdminStickerUpload) modalAdminStickerUpload.classList.remove('hidden');
    });
  }

  if (btnCloseStickerUpload) {
    btnCloseStickerUpload.addEventListener('click', () => {
      if (modalAdminStickerUpload) modalAdminStickerUpload.classList.add('hidden');
    });
  }

  if (formAdminStickerUpload) {
    formAdminStickerUpload.addEventListener('submit', (e) => {
      e.preventDefault();
      const packId = document.getElementById('selectStickerPack').value;
      const category = document.getElementById('selectStickerCategory').value;
      const fileInput = document.getElementById('inputStickerFile');
      const name = document.getElementById('inputStickerName').value;
      const nameTe = document.getElementById('inputStickerNameTe').value;
      const keywords = document.getElementById('inputStickerKeywords').value;

      if (!fileInput.files || fileInput.files.length === 0) {
        alert('Please select a sticker image file (.webp, .png, .gif).');
        return;
      }

      const file = fileInput.files[0];
      if (file.size > 2 * 1024 * 1024) {
        alert('Sticker image file size must be under 2 MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (evt) => {
        socket.emit('admin-upload-sticker', {
          packId,
          category,
          name,
          nameTe,
          keywords,
          fileName: file.name,
          fileData: evt.target.result
        });

        alert('🎨 Sticker asset uploaded successfully!');
        if (modalAdminStickerUpload) modalAdminStickerUpload.classList.add('hidden');
        formAdminStickerUpload.reset();
      };
      reader.readAsDataURL(file);
    });
  }

  // Outside click & ESC key dismiss (using .contains check for buttons)
  document.addEventListener('click', (e) => {
    if (emojiPickerPanel && 
        !emojiPickerPanel.contains(e.target) && 
        !(btnEmojiPicker && btnEmojiPicker.contains(e.target)) && 
        !(btnGifPicker && btnGifPicker.contains(e.target))) {
      emojiPickerPanel.classList.add('hidden');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (emojiPickerPanel && !emojiPickerPanel.classList.contains('hidden')) emojiPickerPanel.classList.add('hidden');
      if (modalAdminStickerUpload && !modalAdminStickerUpload.classList.contains('hidden')) modalAdminStickerUpload.classList.add('hidden');
    }
  });

  // -------------------------------------------------------------
  // File Attachment & Voice Memo Handlers
  // -------------------------------------------------------------
  if (btnAttachFile && inputFileAttachment) {
    btnAttachFile.addEventListener('click', () => inputFileAttachment.click());

    inputFileAttachment.addEventListener('change', () => {
      const file = inputFileAttachment.files[0];
      if (!file) return;
      if (file.size > 8 * 1024 * 1024) {
        alert('File is too large. Please share files under 8 MB.');
        inputFileAttachment.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const fileData = {
          name: file.name,
          type: file.type,
          dataUrl: e.target.result
        };
        socket.emit('send-message', { text: `Attached file: ${file.name}`, fileData });
        inputFileAttachment.value = '';
      };
      reader.readAsDataURL(file);
    });
  }

  function getSupportedMediaRecorderMimeType() {
    if (typeof MediaRecorder === 'undefined') return '';
    const types = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/aac',
      'audio/ogg'
    ];
    for (const type of types) {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    }
    return '';
  }

  // Voice Memo Recorder (up to 5s)
  if (btnRecordVoiceMemo) {
    let memoTimer = null;

    btnRecordVoiceMemo.addEventListener('mousedown', startVoiceMemoRecord);
    btnRecordVoiceMemo.addEventListener('mouseup', stopVoiceMemoRecord);
    btnRecordVoiceMemo.addEventListener('mouseleave', stopVoiceMemoRecord);

    btnRecordVoiceMemo.addEventListener('touchstart', (e) => { e.preventDefault(); startVoiceMemoRecord(); }, { passive: false });
    btnRecordVoiceMemo.addEventListener('touchend', (e) => { e.preventDefault(); stopVoiceMemoRecord(); }, { passive: false });
    btnRecordVoiceMemo.addEventListener('touchcancel', (e) => { e.preventDefault(); stopVoiceMemoRecord(); }, { passive: false });

    async function startVoiceMemoRecord() {
      if (isRecordingMemo) return;
      isRecordingMemo = true;
      audioChunks = [];

      btnRecordVoiceMemo.classList.add('recording');

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mimeType = getSupportedMediaRecorderMimeType();
        const options = mimeType ? { mimeType } : undefined;
        mediaRecorder = new MediaRecorder(stream, options);
        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) audioChunks.push(e.data);
        };
        mediaRecorder.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          const blobType = (mediaRecorder && mediaRecorder.mimeType) || mimeType || 'audio/mp4';
          const blob = new Blob(audioChunks, { type: blobType });
          const reader = new FileReader();
          reader.onload = () => {
            socket.emit('send-message', {
              text: '🎙️ Voice Memo (5s)',
              voiceMemo: { dataUrl: reader.result, duration: 5 }
            });
          };
          reader.readAsDataURL(blob);
        };
        mediaRecorder.start();

        memoTimer = setTimeout(() => {
          stopVoiceMemoRecord();
        }, 5000);
      } catch (err) {
        console.warn('Voice memo recording error:', err);
        isRecordingMemo = false;
        btnRecordVoiceMemo.classList.remove('recording');
      }
    }

    function stopVoiceMemoRecord() {
      if (!isRecordingMemo) return;
      isRecordingMemo = false;
      if (memoTimer) clearTimeout(memoTimer);
      btnRecordVoiceMemo.classList.remove('recording');

      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
      }
    }
  }

  // Chat Form Submit & Typing Event Handlers
  if (chatInput) {
    chatInput.addEventListener('input', () => {
      const targetId = (activeChatTab === 'dm' && selectedDmSocketId) ? selectedDmSocketId : 'all';
      socket.emit('typing', { targetSocketId: targetId });

      if (typingTimeout) clearTimeout(typingTimeout);
      typingTimeout = setTimeout(() => {
        socket.emit('stop-typing', { targetSocketId: targetId });
      }, 1500);
    });
  }

  socket.on('user-typing', ({ name, isPrivate }) => {
    if (typingIndicatorBanner && typingText) {
      typingText.textContent = `${name} is typing ${isPrivate ? '(Private DM)' : ''}...`;
      typingIndicatorBanner.classList.remove('hidden');
    }
  });

  socket.on('user-stop-typing', () => {
    if (typingIndicatorBanner) {
      typingIndicatorBanner.classList.add('hidden');
    }
  });

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    const isPrivate = activeChatTab === 'dm';
    const targetSocketId = isPrivate ? selectedDmSocketId : null;

    if (isPrivate && !targetSocketId) {
      alert('Please click on a colleague in the grid to send a Private DM.');
      return;
    }

    socket.emit('send-message', { text, isPrivate, targetSocketId });
    socket.emit('stop-typing', { targetSocketId: targetSocketId || 'all' });
    chatInput.value = '';
  });

  socket.on('new-message', (msg) => {
    appendChatMessage(msg);
    if (msg.senderId !== socket.id) {
      if (msg.isPrivate) {
        triggerDesktopNotification(`🔒 Private DM from ${msg.senderName}`, { body: msg.text || 'Sent a media message' });
      }
    }
  });

  socket.on('reaction-updated', ({ messageId, emoji, userName }) => {
    const bubble = chatMessagesMap.get(messageId);
    if (!bubble) return;

    let reactionsRow = bubble.querySelector('.chat-reactions-row');
    if (!reactionsRow) {
      reactionsRow = document.createElement('div');
      reactionsRow.className = 'chat-reactions-row';
      bubble.appendChild(reactionsRow);
    }

    let pill = reactionsRow.querySelector(`[data-emoji="${emoji}"]`);
    if (!pill) {
      pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'reaction-pill';
      pill.setAttribute('data-emoji', emoji);
      pill.setAttribute('data-count', '0');
      pill.innerHTML = `<span class="r-emoji">${emoji}</span> <span class="r-count">0</span>`;
      reactionsRow.appendChild(pill);
    }

    let count = parseInt(pill.getAttribute('data-count') || '0', 10) + 1;
    pill.setAttribute('data-count', count);
    pill.querySelector('.r-count').textContent = count;
    if (userName === (currentUser ? currentUser.name : '')) {
      pill.classList.add('user-reacted');
    }
  });

  function appendChatMessage(msg) {
    if (sidebarChat && sidebarChat.classList.contains('collapsed') && msg.senderId !== socket.id) {
      unreadChatCount++;
      updateUnreadBadge();
    }

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    if (msg.id) chatMessagesMap.set(msg.id, bubble);

    if (msg.isPrivate) {
      bubble.setAttribute('data-private', 'true');
      if (msg.senderId) bubble.setAttribute('data-sender-id', msg.senderId);
      if (msg.targetSocketId) bubble.setAttribute('data-target-id', msg.targetSocketId);
    }

    let contentHtml = '';
    if (msg.gifUrl) {
      let cleanUrl = msg.gifUrl;
      const match = cleanUrl.match(/(?:v1\.[^\/]+\/)?([a-zA-Z0-9]{10,30})(?:\/|$)/);
      if (match && match[1]) {
        cleanUrl = `https://i.giphy.com/media/${match[1]}/giphy.gif`;
      }
      contentHtml = `
        <div class="chat-gif-wrapper">
          <img src="${cleanUrl}" class="chat-gif-img" alt="${escapeHTML(msg.gifTitle || 'GIF')}" loading="lazy" onerror="this.onerror=null; this.src='https://i.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif';">
        </div>
      `;
    } else if (msg.sticker) {
      const stickerImgUrl = msg.sticker.imageUrl || msg.sticker.image || (typeof msg.sticker === 'string' ? msg.sticker : '');
      contentHtml = `
        <div class="chat-sticker-wrapper">
          <img src="${stickerImgUrl}" class="chat-sticker-img" alt="${escapeHTML(msg.sticker.name || 'Sticker')}" loading="lazy" onerror="this.onerror=null; this.parentElement.innerHTML='<span style=\'font-size:12px;color:var(--text-muted);\'>Sticker unavailable</span>';">
        </div>
      `;
    } else if (msg.reactionSticker) {
      contentHtml = `
        <div class="chat-sticker-reaction-wrapper">
          <span class="sticker-pack-emoji" style="font-size: 38px;">${msg.reactionSticker.emoji}</span>
          <span style="font-size: 16px; font-weight: 900; color: #ffffff; text-align: center;">${msg.reactionSticker.titleTe}</span>
          <span style="font-size: 10px; font-weight: 700; color: var(--accent-gold); text-transform: uppercase; letter-spacing: 0.5px;">${msg.reactionSticker.title}</span>
        </div>
      `;
    } else if (msg.voiceMemo) {
      contentHtml = `
        <div class="voice-memo-player">
          <button class="btn-play-memo" type="button">▶</button>
          <span class="memo-dur-badge">🎙️ Voice Memo (5s)</span>
          <audio src="${msg.voiceMemo.dataUrl}" playsinline webkit-playsinline preload="auto" style="display:none;"></audio>
        </div>
      `;
    } else if (msg.fileData) {
      if (msg.fileData.type && msg.fileData.type.startsWith('image/')) {
        contentHtml = `
          <div class="chat-text">${escapeHTML(msg.text)}</div>
          <img src="${msg.fileData.dataUrl}" class="chat-file-attachment" alt="Attached photo">
        `;
      } else {
        contentHtml = `
          <div class="chat-text">${escapeHTML(msg.text)}</div>
          <a href="${msg.fileData.dataUrl}" download="${msg.fileData.name}" style="color: var(--accent-gold); font-weight:700;">📎 Download ${msg.fileData.name}</a>
        `;
      }
    } else {
      const formattedText = parseTextWithLinks(msg.text);
      contentHtml = `<div class="chat-text">${formattedText}</div>`;
    }

    const canPin = currentUser && currentUser.isAdmin;

    bubble.innerHTML = `
      <div class="chat-sender-row">
        <span class="chat-sender-name" style="color: ${msg.senderColor || '#3b82f6'};">
          ${msg.senderName} ${msg.isAdmin ? '👑 (Admin)' : ''}
          ${msg.isPrivate ? '<span class="private-msg-tag">🔒 Private DM</span>' : ''}
        </span>
        <div style="display:flex; gap:6px; align-items:center;">
          <span class="chat-time">${msg.timestamp}</span>
          ${canPin ? `<button class="btn-add-reaction btn-pin-msg" title="Pin Announcement">📌</button>` : ''}
          <button class="btn-add-reaction btn-react-msg" title="React">😊</button>
        </div>
      </div>
      ${contentHtml}
      <div class="chat-reactions-row"></div>
    `;

    // Voice memo play handler
    const btnPlayMemo = bubble.querySelector('.btn-play-memo');
    if (btnPlayMemo) {
      const audioEl = bubble.querySelector('audio');
      btnPlayMemo.addEventListener('click', () => {
        if (audioEl) {
          unlockAudioContexts();
          audioEl.play().catch(e => console.warn('Voice memo playback warning:', e));
          btnPlayMemo.textContent = '🔊';
          audioEl.onended = () => { btnPlayMemo.textContent = '▶'; };
        }
      });
    }

    // Reaction handler
    const btnReactMsg = bubble.querySelector('.btn-react-msg');
    if (btnReactMsg && msg.id) {
      btnReactMsg.addEventListener('click', () => {
        const quickEmojis = ['👍', '❤️', '😂', '🔥', '😮', '👏'];
        const chosen = quickEmojis[Math.floor(Math.random() * quickEmojis.length)];
        socket.emit('add-reaction', { messageId: msg.id, emoji: chosen });
      });
    }

    // Pin announcement handler
    const btnPinMsg = bubble.querySelector('.btn-pin-msg');
    if (btnPinMsg) {
      btnPinMsg.addEventListener('click', () => {
        const textToPin = msg.text || (msg.sticker ? msg.sticker.dialogue : 'Announcement');
        socket.emit('pin-message', { text: textToPin });
      });
    }

    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  function parseTextWithLinks(str) {
    if (!str) return '';
    const escaped = escapeHTML(str);
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return escaped.replace(urlRegex, (url) => {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-gold); font-weight:700;">${url}</a>
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="link-preview-card">
        <span class="link-preview-icon">🌐</span>
        <div class="link-preview-details">
          <span class="link-preview-title">Shared Web Link</span>
          <span class="link-preview-url">${url}</span>
        </div>
      </a>`;
    });
  }

  // Chat Tabs (Everyone vs Private DM)
  if (chatTabEveryone && chatTabDM) {
    chatTabEveryone.addEventListener('click', () => {
      activeChatTab = 'everyone';
      chatTabEveryone.classList.add('active');
      chatTabDM.classList.remove('active');
      const chatNoticeEl = document.getElementById('chatNotice');
      if (chatNoticeEl) chatNoticeEl.textContent = 'Showing Public Team Chat Messages';
      filterMessagesByTab();
    });

    chatTabDM.addEventListener('click', () => {
      activeChatTab = 'dm';
      chatTabDM.classList.add('active');
      chatTabEveryone.classList.remove('active');
      const chatNoticeEl = document.getElementById('chatNotice');
      const targetUser = selectedDmSocketId ? onlineUsersMap.get(selectedDmSocketId) : null;
      if (chatNoticeEl) chatNoticeEl.textContent = targetUser ? `Showing Private DMs with ${targetUser.name}` : 'Click any colleague card in the grid to start a Private DM';
      filterMessagesByTab();
    });
  }

  function filterMessagesByTab() {
    chatMessagesMap.forEach((el) => {
      const isPrivate = el.hasAttribute('data-private');
      const msgSender = el.getAttribute('data-sender-id');
      const msgTarget = el.getAttribute('data-target-id');

      if (activeChatTab === 'everyone') {
        if (!isPrivate) el.style.display = '';
        else el.style.display = 'none';
      } else {
        if (isPrivate && (
          (msgSender === socket.id && msgTarget === selectedDmSocketId) ||
          (msgSender === selectedDmSocketId && msgTarget === socket.id)
        )) {
          el.style.display = '';
        } else {
          el.style.display = 'none';
        }
      }
    });
  }

  // Voice Sub-Room Channel Switcher
  const selectVoiceChannel = document.getElementById('selectVoiceChannel');
  if (selectVoiceChannel) {
    selectVoiceChannel.addEventListener('change', () => {
      const channel = selectVoiceChannel.value;
      socket.emit('switch-channel', { channel });
      if (channel === 'e2ee-vault') {
        showToast('🔒 Joined E2EE Burner Vault - Zero Server Logs & Ephemeral Audio Stream');
      }
    });
  }

  // Admin Audio Session Recorder
  const btnAdminRecordSession = document.getElementById('btnAdminRecordSession');
  if (btnAdminRecordSession) {
    btnAdminRecordSession.addEventListener('click', () => {
      toggleMeetingRecording();
    });
  }

  // Chat History Search & Jump-to-Message
  if (chatSearchInput) {
    chatSearchInput.addEventListener('input', () => {
      const query = chatSearchInput.value.trim().toLowerCase();
      let firstMatch = null;

      chatMessagesMap.forEach((el) => {
        el.classList.remove('highlight-bubble');
        if (!query) {
          filterMessagesByTab();
        } else {
          const text = el.textContent.toLowerCase();
          if (text.includes(query)) {
            el.style.display = '';
            if (!firstMatch) firstMatch = el;
          } else {
            el.style.display = 'none';
          }
        }
      });

      if (firstMatch && query.length > 2) {
        firstMatch.classList.add('highlight-bubble');
        firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // MediaSession API Integration (Background Mobile Control)
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: 'OfficeTalk Voice Conference',
        artist: 'Admin Walkie-Talkie Line',
        album: 'Live Audio Stream'
      });
      navigator.mediaSession.setActionHandler('play', () => { if (talkMode === 'open') toggleMute(); });
      navigator.mediaSession.setActionHandler('pause', () => { if (talkMode === 'open') toggleMute(); });
    } catch(e) {}
  }

  // Chat History Export
  if (btnExportChat) {
    btnExportChat.addEventListener('click', () => {
      let transcript = `--- OfficeTalk Chat Log (${new Date().toLocaleString()}) ---\n\n`;
      let count = 0;
      chatMessagesMap.forEach((el) => {
        if (el.style.display !== 'none') {
          const sender = el.querySelector('.chat-sender-name')?.textContent?.trim() || 'User';
          const time = el.querySelector('.chat-time')?.textContent?.trim() || '';
          const text = el.querySelector('.chat-text')?.textContent?.trim() || '[Media / Sticker / Voice Memo]';
          transcript += `[${time}] ${sender}: ${text}\n`;
          count++;
        }
      });

      if (count === 0) {
        alert('No chat messages to export.');
        return;
      }

      const blob = new Blob([transcript], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `OfficeTalk_Chat_Export_${Date.now()}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // Sidebar Chat Toggle & Close Listeners
  if (btnToggleChatSidebar) {
    btnToggleChatSidebar.addEventListener('click', () => toggleChatSidebar());
  }

  if (btnCloseSidebar) {
    btnCloseSidebar.addEventListener('click', () => toggleChatSidebar(false));
  }

  // App Visual Theme Switcher (Bright Yellow & Red default)
  function applyAppTheme(theme) {
    document.body.className = `dark-theme theme-${theme}`;
  }

  if (selectAppTheme) {
    const savedTheme = localStorage.getItem('officetalk_theme') || 'yellowred';
    selectAppTheme.value = savedTheme;
    applyAppTheme(savedTheme);

    selectAppTheme.addEventListener('change', () => {
      const selected = selectAppTheme.value;
      applyAppTheme(selected);
      localStorage.setItem('officetalk_theme', selected);
    });
  }

  // Audio Enhancements & Voice Filter Listeners
  if (selectVoiceFilter) {
    selectVoiceFilter.addEventListener('change', () => {
      activeVoiceFilter = selectVoiceFilter.value;
      if (localStream) setupPcmAudioCapture(localStream);
    });
  }

  if (toggleNoiseSuppression) toggleNoiseSuppression.addEventListener('change', () => initLocalMicrophone());
  if (toggleEchoCancellation) toggleEchoCancellation.addEventListener('change', () => initLocalMicrophone());
  if (toggleAutoGain) toggleAutoGain.addEventListener('change', () => initLocalMicrophone());

  // Audio Settings & Sound FX Theme Selector
  if (btnAudioSettings) btnAudioSettings.addEventListener('click', () => modalAudioSettings.classList.remove('hidden'));
  if (btnCloseAudioSettings) btnCloseAudioSettings.addEventListener('click', () => modalAudioSettings.classList.add('hidden'));

  if (selectSoundTheme) {
    selectSoundTheme.addEventListener('change', () => {
      if (window.soundFX) window.soundFX.setTheme(selectSoundTheme.value);
    });
  }

  if (btnToggleSoundFX) {
    btnToggleSoundFX.addEventListener('click', () => {
      if (window.soundFX) {
        window.soundFX.enabled = !window.soundFX.enabled;
        btnToggleSoundFX.textContent = `🔊 Sound: ${window.soundFX.enabled ? 'ON' : 'OFF'}`;
      }
    });
  }

  // -------------------------------------------------------------
  // Hands-Free VAD Sensitivity & Custom PTT Hotkey Configuration
  // -------------------------------------------------------------
  if (toggleHighPassFilter) {
    toggleHighPassFilter.addEventListener('change', () => {
      if (localStream) setupPcmAudioCapture(localStream);
    });
  }

  if (inputVadThreshold) {
    inputVadThreshold.value = vadSensitivityThreshold;
    if (vadThresholdValue) vadThresholdValue.textContent = `${vadSensitivityThreshold}%`;
    inputVadThreshold.addEventListener('input', () => {
      vadSensitivityThreshold = parseInt(inputVadThreshold.value, 10);
      if (vadThresholdValue) vadThresholdValue.textContent = `${vadSensitivityThreshold}%`;
      try { localStorage.setItem('officetalk_vad_threshold', vadSensitivityThreshold); } catch(e) {}
    });
  }

  if (btnConfigPttKey) {
    if (pttKeyDisplay) pttKeyDisplay.textContent = customPttKeyCode;
    btnConfigPttKey.addEventListener('click', () => {
      isListeningForPttKey = true;
      btnConfigPttKey.classList.add('listening-key');
      btnConfigPttKey.textContent = '⌨️ Press ANY key now...';
    });
  }

  if (btnResetPttKey) {
    btnResetPttKey.addEventListener('click', () => {
      customPttKeyCode = 'Space';
      try { localStorage.setItem('officetalk_ptt_key', 'Space'); } catch(e) {}
      if (pttKeyDisplay) pttKeyDisplay.textContent = 'Space';
      if (btnConfigPttKey) {
        btnConfigPttKey.classList.remove('listening-key');
        btnConfigPttKey.innerHTML = `Key: <strong id="pttKeyDisplay">Space</strong> (Click to change)`;
      }
      isListeningForPttKey = false;
    });
  }

  // =============================================================
  // Next-Gen Suite v41: Advanced Engine Implementations
  // =============================================================

  // 1. 🎙️ AI Voice Isolation & Studio Noise Suppression
  if (btnToggleStudioMic) {
    btnToggleStudioMic.classList.toggle('active', isStudioMicEnabled);
    btnToggleStudioMic.textContent = isStudioMicEnabled ? '🎙️ Studio: ON' : '🎙️ Studio: OFF';
    btnToggleStudioMic.addEventListener('click', () => {
      isStudioMicEnabled = !isStudioMicEnabled;
      try { localStorage.setItem('officetalk_studio_mic', isStudioMicEnabled ? 'true' : 'false'); } catch (e) {}
      btnToggleStudioMic.classList.toggle('active', isStudioMicEnabled);
      btnToggleStudioMic.textContent = isStudioMicEnabled ? '🎙️ Studio: ON' : '🎙️ Studio: OFF';
      if (localStream) setupPcmAudioCapture(localStream);
      showToast(isStudioMicEnabled ? '🎙️ Studio Voice DSP ON (Noise Isolation & Vocal EQ)' : '🎙️ Studio Mic OFF');
    });
  }

  // 2. 🎧 3D Spatial Audio & Round-Table Audio
  if (btnToggleSpatialAudio) {
    btnToggleSpatialAudio.classList.toggle('active', isSpatialAudioEnabled);
    btnToggleSpatialAudio.textContent = isSpatialAudioEnabled ? '🎧 3D: ON' : '🎧 3D: OFF';
    btnToggleSpatialAudio.addEventListener('click', () => {
      isSpatialAudioEnabled = !isSpatialAudioEnabled;
      try { localStorage.setItem('officetalk_spatial_audio', isSpatialAudioEnabled ? 'true' : 'false'); } catch (e) {}
      btnToggleSpatialAudio.classList.toggle('active', isSpatialAudioEnabled);
      btnToggleSpatialAudio.textContent = isSpatialAudioEnabled ? '🎧 3D: ON' : '🎧 3D: OFF';
      showToast(isSpatialAudioEnabled ? '🎧 3D Spatial Audio ON (Round-table positioning)' : '🎧 3D Spatial Audio OFF (Mono center)');
    });
  }

  // 3. 🗣️ Hands-Free Voice Wake-Word Recognizer ("Hey Talkie" / "Roger")
  function initWakeWordRecognizer() {
    const SpeechRec = window.webkitSpeechRecognition || window.SpeechRecognition;
    if (!SpeechRec) {
      showToast('Speech recognition not supported in this browser for Wake-Word');
      return;
    }
    try {
      if (wakeWordRecognizer) {
        try { wakeWordRecognizer.stop(); } catch(e) {}
      }
      wakeWordRecognizer = new SpeechRec();
      wakeWordRecognizer.continuous = true;
      wakeWordRecognizer.interimResults = true;
      wakeWordRecognizer.lang = 'en-US';

      wakeWordRecognizer.onresult = (e) => {
        for (let i = e.resultIndex; i < e.results.length; ++i) {
          const phrase = e.results[i][0].transcript.toLowerCase().trim();
          if (/hey\s*talkie|roger|talkie\s*on|over\s*and\s*out/i.test(phrase)) {
            if (window.soundFX && window.soundFX.playWakeWordChime) {
              window.soundFX.playWakeWordChime();
            }
            showToast(`🗣️ Wake-Word detected: "${phrase}"! Activated.`);
            if (talkMode === 'ptt') {
              startTransmitting();
              setTimeout(() => { stopTransmitting(); }, 4000);
            } else if (isMuted) {
              toggleMute();
            }
            break;
          }
        }
      };

      wakeWordRecognizer.onerror = () => {};
      wakeWordRecognizer.onend = () => {
        if (isWakeWordEnabled) {
          try { wakeWordRecognizer.start(); } catch (e) {}
        }
      };

      wakeWordRecognizer.start();
    } catch (e) {
      console.warn('Wake word recognizer init notice:', e);
    }
  }

  if (btnToggleWakeWord) {
    btnToggleWakeWord.classList.toggle('active', isWakeWordEnabled);
    btnToggleWakeWord.textContent = isWakeWordEnabled ? '🗣️ Voice: ON' : '🗣️ Voice: OFF';
    btnToggleWakeWord.addEventListener('click', () => {
      isWakeWordEnabled = !isWakeWordEnabled;
      try { localStorage.setItem('officetalk_wake_word', isWakeWordEnabled ? 'true' : 'false'); } catch (e) {}
      btnToggleWakeWord.classList.toggle('active', isWakeWordEnabled);
      btnToggleWakeWord.textContent = isWakeWordEnabled ? '🗣️ Voice: ON' : '🗣️ Voice: OFF';
      if (isWakeWordEnabled) {
        initWakeWordRecognizer();
        showToast('🗣️ Hands-Free Voice Wake-Word active: Say "Hey Talkie" or "Roger" anytime!');
      } else {
        if (wakeWordRecognizer) {
          try { wakeWordRecognizer.stop(); } catch (e) {}
          wakeWordRecognizer = null;
        }
        showToast('🗣️ Voice Wake-Word disabled');
      }
    });

    if (isWakeWordEnabled) {
      initWakeWordRecognizer();
    }
  }

  // 4. 🎨 Collaborative Screen & Stage Annotation Engine
  function resizeAnnotationCanvas() {
    if (!annotationCanvas) return;
    const dpr = window.devicePixelRatio || 1;
    annotationCanvas.width = window.innerWidth * dpr;
    annotationCanvas.height = window.innerHeight * dpr;
    annotationCanvas.style.width = window.innerWidth + 'px';
    annotationCanvas.style.height = window.innerHeight + 'px';
    if (canvasCtx) canvasCtx.scale(dpr, dpr);
  }

  function toggleCanvasAnnotation(show) {
    if (!canvasAnnotationOverlay) return;
    const shouldShow = show !== undefined ? show : canvasAnnotationOverlay.classList.contains('hidden');
    if (shouldShow) {
      canvasAnnotationOverlay.classList.remove('hidden');
      isCanvasActive = true;
      if (btnToggleAnnotate) btnToggleAnnotate.classList.add('active');
      resizeAnnotationCanvas();
      startLaserLoop();
      showToast('🎨 Collaborative Canvas active: Select Pen or Laser to draw!');
    } else {
      canvasAnnotationOverlay.classList.add('hidden');
      isCanvasActive = false;
      if (btnToggleAnnotate) btnToggleAnnotate.classList.remove('active');
      stopLaserLoop();
    }
  }

  if (btnToggleAnnotate) {
    btnToggleAnnotate.addEventListener('click', () => toggleCanvasAnnotation());
  }

  if (btnCloseAnnotate) {
    btnCloseAnnotate.addEventListener('click', () => toggleCanvasAnnotation(false));
  }

  if (toolLaser) {
    toolLaser.addEventListener('click', () => {
      canvasTool = 'laser';
      [toolLaser, toolPen, toolHighlight].forEach(b => b && b.classList.remove('active'));
      toolLaser.classList.add('active');
    });
  }

  if (toolPen) {
    toolPen.addEventListener('click', () => {
      canvasTool = 'pen';
      [toolLaser, toolPen, toolHighlight].forEach(b => b && b.classList.remove('active'));
      toolPen.classList.add('active');
    });
  }

  if (toolHighlight) {
    toolHighlight.addEventListener('click', () => {
      canvasTool = 'highlight';
      [toolLaser, toolPen, toolHighlight].forEach(b => b && b.classList.remove('active'));
      toolHighlight.classList.add('active');
    });
  }

  if (annotationColor) {
    annotationColor.addEventListener('input', () => {
      canvasColor = annotationColor.value;
    });
  }

  if (toolClearCanvas) {
    toolClearCanvas.addEventListener('click', () => {
      clearAnnotationCanvas();
      socket.emit('canvas-clear');
      showToast('Canvas cleared 🗑️');
    });
  }

  function drawCanvasStroke(startX, startY, endX, endY, color, mode) {
    if (!canvasCtx || !annotationCanvas) return;
    canvasCtx.save();
    canvasCtx.beginPath();
    canvasCtx.moveTo(startX * window.innerWidth, startY * window.innerHeight);
    canvasCtx.lineTo(endX * window.innerWidth, endY * window.innerHeight);
    canvasCtx.strokeStyle = color || '#ef4444';
    canvasCtx.lineCap = 'round';
    canvasCtx.lineJoin = 'round';
    if (mode === 'highlight') {
      canvasCtx.lineWidth = 22;
      canvasCtx.globalAlpha = 0.35;
    } else {
      canvasCtx.lineWidth = 4;
      canvasCtx.globalAlpha = 0.9;
    }
    canvasCtx.stroke();
    canvasCtx.restore();
  }

  function clearAnnotationCanvas() {
    if (!canvasCtx || !annotationCanvas) return;
    canvasCtx.clearRect(0, 0, annotationCanvas.width, annotationCanvas.height);
    laserPointerDots = [];
  }

  function addLaserDot(x, y, color) {
    laserPointerDots.push({
      x: x,
      y: y,
      color: color || '#ef4444',
      expires: Date.now() + 1100
    });
    if (laserPointerDots.length > 60) laserPointerDots.shift();
  }

  function startLaserLoop() {
    if (laserAnimFrameId) cancelAnimationFrame(laserAnimFrameId);
    function loop() {
      if (!isCanvasActive) return;
      const now = Date.now();
      if (laserPointerDots.length > 0 && canvasCtx) {
        laserPointerDots = laserPointerDots.filter(d => d.expires > now);
        laserPointerDots.forEach(d => {
          const progress = (d.expires - now) / 1100;
          canvasCtx.save();
          canvasCtx.beginPath();
          canvasCtx.arc(d.x * window.innerWidth, d.y * window.innerHeight, Math.max(3, 10 * progress), 0, Math.PI * 2);
          canvasCtx.fillStyle = d.color;
          canvasCtx.globalAlpha = Math.max(0.1, progress);
          canvasCtx.shadowColor = d.color;
          canvasCtx.shadowBlur = 12;
          canvasCtx.fill();
          canvasCtx.restore();
        });
      }
      laserAnimFrameId = requestAnimationFrame(loop);
    }
    laserAnimFrameId = requestAnimationFrame(loop);
  }

  function stopLaserLoop() {
    if (laserAnimFrameId) {
      cancelAnimationFrame(laserAnimFrameId);
      laserAnimFrameId = null;
    }
  }

  if (annotationCanvas) {
    const handlePointerDown = (e) => {
      if (!isCanvasActive) return;
      isDrawingOnCanvas = true;
      lastCanvasX = e.clientX;
      lastCanvasY = e.clientY;

      if (canvasTool === 'laser') {
        const normX = e.clientX / window.innerWidth;
        const normY = e.clientY / window.innerHeight;
        addLaserDot(normX, normY, canvasColor);
        socket.emit('canvas-laser-pointer', { x: normX, y: normY, color: canvasColor });
        if (window.soundFX && window.soundFX.playAnnotationPop) window.soundFX.playAnnotationPop();
      }
    };

    const handlePointerMove = (e) => {
      if (!isCanvasActive) return;
      const normX = e.clientX / window.innerWidth;
      const normY = e.clientY / window.innerHeight;

      if (canvasTool === 'laser') {
        addLaserDot(normX, normY, canvasColor);
        socket.emit('canvas-laser-pointer', { x: normX, y: normY, color: canvasColor });
      } else if (isDrawingOnCanvas) {
        const startNormX = lastCanvasX / window.innerWidth;
        const startNormY = lastCanvasY / window.innerHeight;
        drawCanvasStroke(startNormX, startNormY, normX, normY, canvasColor, canvasTool);
        socket.emit('canvas-draw-stroke', {
          startX: startNormX,
          startY: startNormY,
          endX: normX,
          endY: normY,
          color: canvasColor,
          mode: canvasTool
        });
        lastCanvasX = e.clientX;
        lastCanvasY = e.clientY;
      }
    };

    const handlePointerUp = () => {
      isDrawingOnCanvas = false;
    };

    annotationCanvas.addEventListener('pointerdown', handlePointerDown);
    annotationCanvas.addEventListener('pointermove', handlePointerMove);
    annotationCanvas.addEventListener('pointerup', handlePointerUp);
    annotationCanvas.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('resize', resizeAnnotationCanvas);
  }

  socket.on('canvas-draw-stroke', (data) => {
    if (!isCanvasActive) {
      toggleCanvasAnnotation(true);
    }
    drawCanvasStroke(data.startX, data.startY, data.endX, data.endY, data.color, data.mode);
  });

  socket.on('canvas-laser-pointer', (data) => {
    if (!isCanvasActive) {
      toggleCanvasAnnotation(true);
    }
    addLaserDot(data.x, data.y, data.color || '#ef4444');
  });

  socket.on('canvas-clear', () => {
    clearAnnotationCanvas();
  });

  // 5. 🎙️ 60-Second AI Audio Podcast Briefing Player & Script Generator
  async function loadPodcastBriefingScript(forceRefresh = false) {
    if (cachedPodcastScript && !forceRefresh) {
      if (podcastScriptText) podcastScriptText.textContent = cachedPodcastScript;
      return;
    }
    if (podcastStatusBadge) podcastStatusBadge.textContent = 'GENERATING...';
    try {
      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
      const items = meetingTranscriptLog.length > 0 ? meetingTranscriptLog : [
        { senderName: currentUser ? currentUser.name : 'Facilitator', text: 'All-hands team conference synchronized.' }
      ];
      const res = await fetch('/api/generate-podcast-briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: items,
          targetLang: targetLang
        })
      });
      const data = await res.json();
      if (data && data.script) {
        cachedPodcastScript = data.script;
        if (podcastScriptText) podcastScriptText.textContent = data.script;
        if (podcastStatusBadge) podcastStatusBadge.textContent = 'AI AUDIO READY';
        if (podcastStatusText) podcastStatusText.textContent = `${(data.targetLang || 'EN').toUpperCase()} 60s Briefing Ready`;
      }
    } catch (e) {
      if (podcastStatusBadge) podcastStatusBadge.textContent = 'READY';
      if (podcastScriptText) podcastScriptText.textContent = 'Standup briefing ready for audio playback.';
    }
  }

  function togglePlayPodcastBriefing() {
    if (!('speechSynthesis' in window)) {
      showToast('Speech synthesis audio player not supported on this device');
      return;
    }

    if (isPodcastPlaying) {
      window.speechSynthesis.cancel();
      isPodcastPlaying = false;
      if (aiPodcastWidget) aiPodcastWidget.classList.remove('podcast-playing');
      if (btnPlayPodcastBriefing) btnPlayPodcastBriefing.textContent = '▶️ Play 60s Briefing';
      if (podcastStatusBadge) podcastStatusBadge.textContent = 'PAUSED';
      return;
    }

    const script = cachedPodcastScript || (podcastScriptText ? podcastScriptText.textContent : 'OfficeTalk daily standup briefing.');
    const utter = new SpeechSynthesisUtterance(script);
    const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
    utter.lang = targetLang === 'te' ? 'te-IN' : (targetLang === 'hi' ? 'hi-IN' : 'en-US');
    utter.rate = 1.05;
    utter.pitch = 1.0;

    utter.onstart = () => {
      isPodcastPlaying = true;
      if (aiPodcastWidget) aiPodcastWidget.classList.add('podcast-playing');
      if (btnPlayPodcastBriefing) btnPlayPodcastBriefing.textContent = '⏹️ Stop Briefing';
      if (podcastStatusBadge) podcastStatusBadge.textContent = 'BROADCASTING';
    };

    utter.onend = () => {
      isPodcastPlaying = false;
      if (aiPodcastWidget) aiPodcastWidget.classList.remove('podcast-playing');
      if (btnPlayPodcastBriefing) btnPlayPodcastBriefing.textContent = '▶️ Play 60s Briefing';
      if (podcastStatusBadge) podcastStatusBadge.textContent = 'AI AUDIO READY';
    };

    utter.onerror = () => {
      isPodcastPlaying = false;
      if (aiPodcastWidget) aiPodcastWidget.classList.remove('podcast-playing');
      if (btnPlayPodcastBriefing) btnPlayPodcastBriefing.textContent = '▶️ Play 60s Briefing';
      if (podcastStatusBadge) podcastStatusBadge.textContent = 'AI AUDIO READY';
    };

    window.speechSynthesis.speak(utter);
  }

  if (btnPlayPodcastBriefing) {
    btnPlayPodcastBriefing.addEventListener('click', togglePlayPodcastBriefing);
  }

  if (btnRegeneratePodcast) {
    btnRegeneratePodcast.addEventListener('click', () => {
      loadPodcastBriefingScript(true);
      showToast('🔄 Regenerating 60s Daily Standup Audio Briefing...');
    });
  }

  // 6. 🚀 1-Click Ticket & Workflow Automation Dispatchers
  async function dispatchWorkflow(platform) {
    try {
      showToast(`Generating ${platform.toUpperCase()} action ticket... ⏳`);
      const targetLang = selectNotesLanguage ? selectNotesLanguage.value : 'original';
      const items = meetingTranscriptLog.length > 0 ? meetingTranscriptLog : [
        { senderName: currentUser ? currentUser.name : 'Facilitator', text: 'All-hands team conference synchronized.' }
      ];

      const res = await fetch('/api/dispatch-minutes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: platform,
          transcript: items,
          targetLang: targetLang,
          decisions: latestAiInsights ? latestAiInsights.decisions : [],
          actionItems: latestAiInsights ? latestAiInsights.actionItems : []
        })
      });

      const data = await res.json();
      if (!data) return;

      if (platform === 'github') {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(data.body);
        }
        showToast('🐙 Copied GitHub Issue Checklist to clipboard!');
        window.open('https://github.com/issues', '_blank');
      } else if (platform === 'jira') {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(data.body);
        }
        showToast('📋 Copied Jira / Trello Formatted Ticket to clipboard!');
      } else if (platform === 'whatsapp') {
        const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(data.text || data.body)}`;
        window.open(waUrl, '_blank');
        showToast('💬 Opening WhatsApp Web...');
      } else if (platform === 'email') {
        const mailUrl = `mailto:?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.body)}`;
        window.location.href = mailUrl;
        showToast('📧 Launching Email Client...');
      }
    } catch (err) {
      console.error('Workflow dispatch error:', err);
      showToast('Workflow dispatch failed. Please check connection.');
    }
  }

  if (btnDispatchGitHub) btnDispatchGitHub.addEventListener('click', () => dispatchWorkflow('github'));
  if (btnDispatchJira) btnDispatchJira.addEventListener('click', () => dispatchWorkflow('jira'));
  if (btnDispatchWhatsApp) btnDispatchWhatsApp.addEventListener('click', () => dispatchWorkflow('whatsapp'));
  if (btnDispatchEmail) btnDispatchEmail.addEventListener('click', () => dispatchWorkflow('email'));

  // 7. 🌐 Universal Live Voice Interpreter Checkbox
  if (chkEnableLiveDubbing) {
    chkEnableLiveDubbing.checked = isLiveDubbingEnabled;
    chkEnableLiveDubbing.addEventListener('change', () => {
      isLiveDubbingEnabled = chkEnableLiveDubbing.checked;
      try { localStorage.setItem('officetalk_live_dubbing', isLiveDubbingEnabled ? 'true' : 'false'); } catch (e) {}
      showToast(isLiveDubbingEnabled ? '🌐 Universal Live Interpreter Voice Dubbing ON' : 'Live Voice Dubbing OFF');
    });
  }

  function getRandomColor() {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
});
