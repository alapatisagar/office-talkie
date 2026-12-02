// OfficeTalk responsive helpers: header quick buttons, tools menu, phone chat panel.
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var header = document.querySelector('.app-header');
    var actions = document.querySelector('.header-actions');
    var chatToggle = document.getElementById('btnToggleChatSidebar');
    var chatBadge = document.getElementById('chatUnreadBadge');
    var sidebar = document.getElementById('sidebarChat');
    if (!header || !actions) return;

    // Title shown at the top of the tools menu
    var title = document.createElement('div');
    title.className = 'tools-sheet-title';
    title.textContent = '🧰 Meeting tools & settings';
    actions.insertBefore(title, actions.firstChild);

    // Quick buttons: 💬 Chat and ☰ Tools
    var quick = document.createElement('div');
    quick.className = 'header-quick';
    quick.innerHTML =
      '<button type="button" class="quick-btn" id="btnQuickChat" aria-label="Open team chat">💬<span class="quick-label">Chat</span><span class="quick-badge" id="quickChatBadge" hidden>0</span></button>' +
      '<button type="button" class="quick-btn" id="btnQuickTools" aria-label="Open meeting tools" aria-expanded="false">☰<span class="quick-label">Tools</span></button>';
    header.appendChild(quick);

    var btnQuickChat = document.getElementById('btnQuickChat');
    var btnQuickTools = document.getElementById('btnQuickTools');
    var quickBadge = document.getElementById('quickChatBadge');
    var backdrop = null;

    function isPhone() { return window.matchMedia('(max-width: 768px)').matches; }

    function setTools(open) {
      document.body.classList.toggle('tools-open', open);
      btnQuickTools.classList.toggle('active', open);
      btnQuickTools.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && !backdrop) {
        backdrop = document.createElement('div');
        backdrop.className = 'tools-backdrop';
        backdrop.addEventListener('click', function () { setTools(false); });
        document.body.appendChild(backdrop);
      } else if (!open && backdrop) {
        backdrop.remove();
        backdrop = null;
      }
    }

    btnQuickTools.addEventListener('click', function (e) {
      e.stopPropagation();
      setTools(!document.body.classList.contains('tools-open'));
    });

    // Close the menu after picking a tool (but not for dropdowns or the download sub-menu)
    actions.addEventListener('click', function (e) {
      var btn = e.target.closest('button, .user-profile-badge');
      if (!btn || !actions.contains(btn)) return;
      if (btn.id === 'btnHeaderDownloadNotes' || btn.closest('.header-download-menu')) {
        if (btn.closest('.header-download-menu') && btn.id !== 'btnCloseHeaderDownloadMenu') {
          setTimeout(function () { setTools(false); }, 150);
        }
        return;
      }
      setTimeout(function () { setTools(false); }, 150);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setTools(false);
    });

    // Chat quick button mirrors the original chat toggle
    btnQuickChat.addEventListener('click', function () {
      setTools(false);
      if (chatToggle) chatToggle.click();
    });

    function syncChatState() {
      if (sidebar) btnQuickChat.classList.toggle('active', !sidebar.classList.contains('collapsed'));
      if (chatBadge) {
        var hidden = chatBadge.classList.contains('hidden');
        var count = (chatBadge.textContent || '0').trim();
        quickBadge.hidden = hidden || count === '0';
        quickBadge.textContent = count;
      }
    }
    if (window.MutationObserver) {
      var mo = new MutationObserver(syncChatState);
      if (chatBadge) mo.observe(chatBadge, { attributes: true, childList: true, characterData: true, subtree: true });
      if (sidebar) mo.observe(sidebar, { attributes: true, attributeFilter: ['class'] });
    }

    // On phones the chat starts closed so the talk button is visible
    if (sidebar && isPhone()) sidebar.classList.add('collapsed');
    syncChatState();
  });
})();
