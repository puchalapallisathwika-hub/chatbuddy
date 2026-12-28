/* =========================================================
   ChatBuddy — Rule-Based Chatbot Engine & Web App Logic
   Uses clean functions, loops, if / else if / else rules,
   localStorage history, typing indicator & theme toggle.
   No paid APIs or API keys required.
   ========================================================= */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'chatbuddy_theme_v1',
    sessions: 'chatbuddy_sessions_v1',
    activeId: 'chatbuddy_active_session_v1',
  };

  const WELCOME_TEXT =
    "Hi there! I'm ChatBuddy, your friendly chat assistant. Ask me a question or click one of the suggested prompts below to get started!";

  // =========================================================
  // 1. Core Rule-Based Chatbot Logic (Functions, Loops, if-elif)
  // =========================================================

  /**
   * Normalizes user input using a loop to remove extra punctuation
   * and convert text to lowercase for case-insensitive matching.
   */
  function normalizeMessage(rawInput) {
    const lower = String(rawInput || '').trim().toLowerCase();
    const punctuationChars = ['?', '!', '.', ',', ';', ':', '"', "'"];
    let cleaned = '';

    for (let i = 0; i < lower.length; i++) {
      const ch = lower[i];
      if (!punctuationChars.includes(ch)) {
        cleaned += ch;
      }
    }

    // Collapse multiple consecutive spaces using a loop
    const parts = cleaned.split(' ');
    const words = [];
    for (let i = 0; i < parts.length; i++) {
      if (parts[i].length > 0) {
        words.push(parts[i]);
      }
    }

    return words.join(' ');
  }

  /**
   * Rule-based response function using clear if / else if / else conditions.
   * Supports all required predefined messages in upper, lower, or mixed case.
   */
  function getChatbotReply(userInput) {
    const message = normalizeMessage(userInput);

    if (message === '') {
      return 'Please type a message so I can chat with you!';
    } else if (message === 'hello' || message === 'hi' || message === 'hey') {
      return 'Hi! Welcome to ChatBuddy!';
    } else if (
      message === 'how are you' ||
      message === 'how are you doing' ||
      message === 'how r u'
    ) {
      return "I'm fine, thanks! How can I help you?";
    } else if (
      message === 'what is your name' ||
      message === 'whats your name' ||
      message === 'who are you'
    ) {
      return "I'm ChatBuddy, your friendly assistant!";
    } else if (
      message === 'what can you do' ||
      message === 'help' ||
      message === 'what do you do'
    ) {
      return 'I can chat with you and answer basic questions!';
    } else if (
      message === 'thank you' ||
      message === 'thanks' ||
      message === 'thank you so much' ||
      message === 'thx'
    ) {
      return "You're welcome!";
    } else if (
      message === 'bye' ||
      message === 'goodbye' ||
      message === 'see you' ||
      message === 'see ya'
    ) {
      return 'Goodbye! Have a wonderful day!';
    } else if (message === 'good morning') {
      return 'Good morning! Wishing you a bright and productive day ahead!';
    } else if (message === 'good afternoon') {
      return 'Good afternoon! Hope your day is going smoothly!';
    } else if (message === 'good evening') {
      return 'Good evening! How can I brighten your day?';
    } else if (message === 'good night') {
      return 'Good night! Sleep well and sweet dreams!';
    } else if (message === 'what time is it' || message === 'time') {
      const now = new Date();
      return `It's currently ${formatTime(now.toISOString())}.`;
    } else if (message === 'tell me a joke' || message === 'joke') {
      return 'Why do programmers prefer dark mode? Because light attracts bugs!';
    } else {
      return "I'm not sure how to answer that yet! Try asking me \"Hello\", \"How are you?\", \"What is your name?\", \"What can you do?\", \"Thank you\", or \"Bye\".";
    }
  }

  // =========================================================
  // 2. Formatting & Helper Functions
  // =========================================================

  function generateId(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function formatTime(isoString) {
    const date = isoString ? new Date(isoString) : new Date();
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function getGroupLabel(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfYesterday = new Date(startOfToday.getTime() - 86400000);

    if (date >= startOfToday) {
      return 'Today';
    } else if (date >= startOfYesterday) {
      return 'Yesterday';
    } else {
      return 'Earlier';
    }
  }

  function buildSessionTitle(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed) return 'New Conversation';
    return trimmed.length > 28 ? `${trimmed.slice(0, 28)}...` : trimmed;
  }

  function createWelcomeMessage() {
    return {
      id: generateId('msg'),
      sender: 'bot',
      text: WELCOME_TEXT,
      timestamp: new Date().toISOString(),
      reaction: null,
    };
  }

  function createSession(title = 'New Conversation', withWelcome = true) {
    const now = new Date().toISOString();
    return {
      id: generateId('chat'),
      title,
      createdAt: now,
      updatedAt: now,
      messages: withWelcome ? [createWelcomeMessage()] : [],
    };
  }

  function createSeedHistory() {
    const yesterday = new Date(Date.now() - 86400000);
    const t1 = new Date(yesterday.getTime() + 60000).toISOString();
    const t2 = new Date(yesterday.getTime() + 63000).toISOString();
    const t3 = new Date(yesterday.getTime() + 120000).toISOString();
    const t4 = new Date(yesterday.getTime() + 123000).toISOString();

    return {
      id: generateId('chat'),
      title: 'Quick Introduction',
      createdAt: yesterday.toISOString(),
      updatedAt: t4,
      messages: [
        { id: generateId('msg'), sender: 'bot', text: WELCOME_TEXT, timestamp: yesterday.toISOString(), reaction: null },
        { id: generateId('msg'), sender: 'user', text: 'What is your name?', timestamp: t1 },
        { id: generateId('msg'), sender: 'bot', text: "I'm ChatBuddy, your friendly assistant!", timestamp: t2, reaction: 'up' },
        { id: generateId('msg'), sender: 'user', text: 'Thank you', timestamp: t3 },
        { id: generateId('msg'), sender: 'bot', text: "You're welcome!", timestamp: t4, reaction: null },
      ],
    };
  }

  // =========================================================
  // 3. State & Persistence
  // =========================================================

  const state = {
    sessions: [],
    activeSessionId: null,
    isTyping: false,
    typingTimerId: null,
    searchQuery: '',
  };

  function loadState() {
    try {
      const savedSessions = JSON.parse(localStorage.getItem(STORAGE_KEYS.sessions) || 'null');
      const savedActiveId = localStorage.getItem(STORAGE_KEYS.activeId);

      if (Array.isArray(savedSessions) && savedSessions.length > 0) {
        state.sessions = savedSessions;
        const found = state.sessions.some((s) => s.id === savedActiveId);
        state.activeSessionId = found ? savedActiveId : state.sessions[0].id;
        return;
      }
    } catch (_err) {
      // Fallback to fresh session if localStorage is unavailable or malformed
    }

    const activeChat = createSession('Welcome Chat', true);
    const sampleHistory = createSeedHistory();
    state.sessions = [activeChat, sampleHistory];
    state.activeSessionId = activeChat.id;
    saveState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.sessions, JSON.stringify(state.sessions));
      localStorage.setItem(STORAGE_KEYS.activeId, state.activeSessionId || '');
    } catch (_err) {
      // Ignore quota errors gracefully
    }
  }

  function getActiveSession() {
    for (let i = 0; i < state.sessions.length; i++) {
      if (state.sessions[i].id === state.activeSessionId) {
        return state.sessions[i];
      }
    }
    return state.sessions[0] || null;
  }

  // =========================================================
  // 4. DOM References
  // =========================================================

  const els = {
    html: document.documentElement,
    header: document.getElementById('siteHeader'),
    themeToggle: document.getElementById('themeToggle'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNav: document.getElementById('mobileNav'),
    navLinks: document.querySelectorAll('.nav-link'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta'),

    chatSidebar: document.getElementById('chatSidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    openSidebarBtn: document.getElementById('openSidebarBtn'),
    closeSidebarBtn: document.getElementById('closeSidebarBtn'),
    newChatBtn: document.getElementById('newChatBtn'),
    historySearchInput: document.getElementById('historySearchInput'),
    historyList: document.getElementById('historyList'),

    activeChatSubtitle: document.getElementById('activeChatSubtitle'),
    restartChatBtn: document.getElementById('restartChatBtn'),
    clearChatBtn: document.getElementById('clearChatBtn'),
    chatMessages: document.getElementById('chatMessages'),
    suggestedChips: document.getElementById('suggestedChips'),
    chatForm: document.getElementById('chatForm'),
    messageInput: document.getElementById('messageInput'),
    sendBtn: document.getElementById('sendBtn'),
    charCount: document.getElementById('charCount'),

    codeTabs: document.querySelectorAll('.code-tab'),
    codePanelJs: document.getElementById('codePanelJs'),
    codePanelPy: document.getElementById('codePanelPy'),
    copyCodeBtn: document.getElementById('copyCodeBtn'),
    footerYear: document.getElementById('footerYear'),
    toastContainer: document.getElementById('toastContainer'),
  };

  // =========================================================
  // 5. UI Helpers (Toast, Scroll, Theme)
  // =========================================================

  function showToast(text) {
    if (!els.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = text;
    els.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  function scrollMessagesToBottom() {
    if (!els.chatMessages) return;
    requestAnimationFrame(() => {
      els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
    });
  }

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    els.html.setAttribute('data-theme', resolved);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, resolved);
    } catch (_err) {
      // Ignore storage error
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEYS.theme);
    } catch (_err) {
      saved = null;
    }

    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
    } else {
      applyTheme('light');
    }
  }

  function setSidebarOpen(open) {
    if (!els.chatSidebar || !els.sidebarOverlay) return;
    els.chatSidebar.classList.toggle('open', open);
    els.sidebarOverlay.hidden = !open;
  }

  // =========================================================
  // 6. Rendering Functions (Messages & History)
  // =========================================================

  function createSvgIcon(pathMarkup) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = pathMarkup;
    return svg;
  }

  function renderWelcomeBanner() {
    const banner = document.createElement('div');
    banner.className = 'welcome-banner';

    const img = document.createElement('img');
    img.src = 'assets/robot-avatar.jpg';
    img.alt = 'ChatBuddy waving welcome';

    const textWrap = document.createElement('div');
    const heading = document.createElement('h4');
    heading.textContent = 'Welcome to ChatBuddy!';
    const desc = document.createElement('p');
    desc.textContent =
      'Say "Hello", ask "What is your name?", or tap any quick prompt below for an instant reply.';

    textWrap.append(heading, desc);
    banner.append(img, textWrap);
    return banner;
  }

  function renderMessageRow(msg) {
    const row = document.createElement('div');
    row.className = `message-row ${msg.sender}`;
    row.dataset.msgId = msg.id;

    // Avatar
    const avatar = document.createElement('div');
    if (msg.sender === 'bot') {
      avatar.className = 'msg-avatar';
      const img = document.createElement('img');
      img.src = 'assets/robot-avatar.jpg';
      img.alt = 'ChatBuddy';
      avatar.appendChild(img);
    } else {
      avatar.className = 'msg-avatar msg-avatar-user';
      avatar.textContent = 'U';
      avatar.setAttribute('aria-label', 'You');
    }

    // Body
    const body = document.createElement('div');
    body.className = 'message-body';

    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.textContent = msg.text;

    const meta = document.createElement('div');
    meta.className = 'message-meta';

    const time = document.createElement('span');
    time.className = 'timestamp';
    time.textContent = formatTime(msg.timestamp);
    meta.appendChild(time);

    // Subtle copy & feedback tools on bot messages
    if (msg.sender === 'bot') {
      const tools = document.createElement('div');
      tools.className = `msg-tools${msg.reaction ? ' has-reaction' : ''}`;

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'msg-tool-btn';
      copyBtn.title = 'Copy reply';
      copyBtn.setAttribute('aria-label', 'Copy reply');
      copyBtn.appendChild(
        createSvgIcon(
          '<rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>'
        )
      );
      copyBtn.addEventListener('click', () => copyTextToClipboard(msg.text, 'Reply copied!'));

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = `msg-tool-btn${msg.reaction === 'up' ? ' active' : ''}`;
      upBtn.title = 'Helpful reply';
      upBtn.setAttribute('aria-label', 'Mark reply as helpful');
      upBtn.appendChild(
        createSvgIcon(
          '<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>'
        )
      );
      upBtn.addEventListener('click', () => toggleReaction(msg.id, 'up'));

      tools.append(copyBtn, upBtn);
      meta.appendChild(tools);
    }

    body.append(bubble, meta);
    row.append(avatar, body);
    return row;
  }

  function renderTypingIndicator() {
    const row = document.createElement('div');
    row.className = 'message-row bot';
    row.id = 'typingIndicator';

    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    const img = document.createElement('img');
    img.src = 'assets/robot-avatar.jpg';
    img.alt = 'ChatBuddy typing';
    avatar.appendChild(img);

    const body = document.createElement('div');
    body.className = 'message-body';

    const bubble = document.createElement('div');
    bubble.className = 'bubble typing-bubble';
    bubble.setAttribute('aria-label', 'ChatBuddy is typing');

    for (let i = 0; i < 3; i++) {
      const dot = document.createElement('span');
      dot.className = 'typing-dot';
      bubble.appendChild(dot);
    }

    body.appendChild(bubble);
    row.append(avatar, body);
    return row;
  }

  function renderClearedState() {
    const wrap = document.createElement('div');
    wrap.className = 'cleared-state';

    const img = document.createElement('img');
    img.src = 'assets/robot-avatar.jpg';
    img.alt = 'ChatBuddy ready';

    const heading = document.createElement('h4');
    heading.textContent = 'Chat cleared!';
    const text = document.createElement('p');
    text.textContent = 'Type a message below or click a suggested question to start a fresh conversation.';

    wrap.append(img, heading, text);
    return wrap;
  }

  function renderMessages() {
    const session = getActiveSession();
    if (!els.chatMessages || !session) return;

    els.chatMessages.innerHTML = '';

    if (session.messages.length === 0 && !state.isTyping) {
      els.chatMessages.appendChild(renderClearedState());
    } else {
      if (session.messages.length > 0 && session.messages[0].sender === 'bot') {
        els.chatMessages.appendChild(renderWelcomeBanner());
      }
      for (let i = 0; i < session.messages.length; i++) {
        els.chatMessages.appendChild(renderMessageRow(session.messages[i]));
      }
      if (state.isTyping) {
        els.chatMessages.appendChild(renderTypingIndicator());
      }
    }

    if (els.activeChatSubtitle) {
      const count = session.messages.length;
      const msgLabel = count === 1 ? '1 message' : `${count} messages`;
      els.activeChatSubtitle.textContent = `${session.title} • ${msgLabel}`;
    }

    scrollMessagesToBottom();
  }

  function renderHistory() {
    if (!els.historyList) return;
    els.historyList.innerHTML = '';

    const query = state.searchQuery.trim().toLowerCase();
    const sorted = [...state.sessions].sort(
      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
    );

    const filtered = sorted.filter((session) => {
      if (!query) return true;
      if (session.title.toLowerCase().includes(query)) return true;
      for (let i = 0; i < session.messages.length; i++) {
        if (session.messages[i].text.toLowerCase().includes(query)) {
          return true;
        }
      }
      return false;
    });

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'history-empty';
      empty.textContent = query ? 'No chats match your search.' : 'No conversations yet.';
      els.historyList.appendChild(empty);
      return;
    }

    const groups = { Today: [], Yesterday: [], Earlier: [] };
    for (let i = 0; i < filtered.length; i++) {
      const group = getGroupLabel(filtered[i].updatedAt);
      groups[group].push(filtered[i]);
    }

    const groupNames = ['Today', 'Yesterday', 'Earlier'];
    for (let g = 0; g < groupNames.length; g++) {
      const groupName = groupNames[g];
      const items = groups[groupName];
      if (items.length === 0) continue;

      const label = document.createElement('div');
      label.className = 'history-group-label';
      label.textContent = groupName;
      els.historyList.appendChild(label);

      for (let i = 0; i < items.length; i++) {
        const session = items[i];
        const row = document.createElement('div');
        row.className = `history-item${session.id === state.activeSessionId ? ' active' : ''}`;
        row.setAttribute('role', 'listitem');
        row.tabIndex = 0;

        const iconWrap = document.createElement('span');
        iconWrap.className = 'history-item-icon';
        iconWrap.appendChild(
          createSvgIcon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>')
        );

        const content = document.createElement('span');
        content.className = 'history-item-content';

        const title = document.createElement('span');
        title.className = 'history-item-title';
        title.textContent = session.title;

        const meta = document.createElement('span');
        meta.className = 'history-item-meta';
        const lastMsg = session.messages[session.messages.length - 1];
        meta.textContent = lastMsg
          ? `${formatTime(session.updatedAt)} • ${lastMsg.text.slice(0, 32)}`
          : 'Empty chat';

        content.append(title, meta);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'history-delete-btn';
        deleteBtn.title = 'Delete conversation';
        deleteBtn.setAttribute('aria-label', `Delete ${session.title}`);
        deleteBtn.appendChild(
          createSvgIcon(
            '<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>'
          )
        );
        deleteBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          deleteSession(session.id);
        });

        row.addEventListener('click', () => switchSession(session.id));
        row.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            switchSession(session.id);
          }
        });

        row.append(iconWrap, content, deleteBtn);
        els.historyList.appendChild(row);
      }
    }
  }

  // =========================================================
  // 7. Chat Actions
  // =========================================================

  function cancelPendingTyping() {
    if (state.typingTimerId) {
      clearTimeout(state.typingTimerId);
      state.typingTimerId = null;
    }
    state.isTyping = false;
  }

  function sendMessage(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return;

    const session = getActiveSession();
    if (!session) return;

    cancelPendingTyping();

    // Auto-title session from the first user message
    const hasUserMsg = session.messages.some((m) => m.sender === 'user');
    if (!hasUserMsg) {
      session.title = buildSessionTitle(text);
    }

    const userMsg = {
      id: generateId('msg'),
      sender: 'user',
      text,
      timestamp: new Date().toISOString(),
    };

    session.messages.push(userMsg);
    session.updatedAt = userMsg.timestamp;
    saveState();

    if (els.messageInput) {
      els.messageInput.value = '';
      updateCharCount();
      els.messageInput.focus();
    }

    // Show typing animation before replying
    state.isTyping = true;
    renderMessages();
    renderHistory();

    const replyText = getChatbotReply(text);
    const delayMs = Math.min(950, Math.max(480, replyText.length * 11));

    state.typingTimerId = setTimeout(() => {
      state.typingTimerId = null;
      state.isTyping = false;

      const botMsg = {
        id: generateId('msg'),
        sender: 'bot',
        text: replyText,
        timestamp: new Date().toISOString(),
        reaction: null,
      };

      session.messages.push(botMsg);
      session.updatedAt = botMsg.timestamp;
      saveState();
      renderMessages();
      renderHistory();
    }, delayMs);
  }

  function startNewChat() {
    cancelPendingTyping();
    const fresh = createSession('New Conversation', true);
    state.sessions.unshift(fresh);
    state.activeSessionId = fresh.id;
    saveState();
    renderMessages();
    renderHistory();
    setSidebarOpen(false);
    if (els.messageInput) els.messageInput.focus();
    showToast('Started a new chat');
  }

  function clearCurrentChat() {
    const session = getActiveSession();
    if (!session) return;

    cancelPendingTyping();
    session.messages = [];
    session.title = 'Cleared Chat';
    session.updatedAt = new Date().toISOString();
    saveState();
    renderMessages();
    renderHistory();
    showToast('Chat cleared');
  }

  function restartConversation() {
    const session = getActiveSession();
    if (!session) return;

    cancelPendingTyping();

    // Archive existing conversation if user actually chatted in it
    const hasUserMsg = session.messages.some((m) => m.sender === 'user');
    if (hasUserMsg) {
      const restarted = createSession('New Conversation', true);
      state.sessions.unshift(restarted);
      state.activeSessionId = restarted.id;
    } else {
      session.messages = [createWelcomeMessage()];
      session.title = 'Welcome Chat';
      session.updatedAt = new Date().toISOString();
    }

    saveState();
    renderMessages();
    renderHistory();
    if (els.messageInput) els.messageInput.focus();
    showToast('Conversation restarted');
  }

  function switchSession(sessionId) {
    if (sessionId === state.activeSessionId) {
      setSidebarOpen(false);
      return;
    }
    cancelPendingTyping();
    state.activeSessionId = sessionId;
    saveState();
    renderMessages();
    renderHistory();
    setSidebarOpen(false);
  }

  function deleteSession(sessionId) {
    const idx = state.sessions.findIndex((s) => s.id === sessionId);
    if (idx === -1) return;

    state.sessions.splice(idx, 1);

    if (state.sessions.length === 0) {
      const fresh = createSession('Welcome Chat', true);
      state.sessions.push(fresh);
      state.activeSessionId = fresh.id;
    } else if (state.activeSessionId === sessionId) {
      cancelPendingTyping();
      state.activeSessionId = state.sessions[0].id;
    }

    saveState();
    renderMessages();
    renderHistory();
    showToast('Conversation removed');
  }

  function toggleReaction(msgId, type) {
    const session = getActiveSession();
    if (!session) return;
    for (let i = 0; i < session.messages.length; i++) {
      if (session.messages[i].id === msgId) {
        session.messages[i].reaction = session.messages[i].reaction === type ? null : type;
        break;
      }
    }
    saveState();
    renderMessages();
  }

  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (_err) {
      showToast('Could not copy text');
    }
    area.remove();
  }

  function updateCharCount() {
    if (!els.messageInput || !els.charCount) return;
    els.charCount.textContent = `${els.messageInput.value.length}/400`;
  }

  // =========================================================
  // 8. Event Listeners & Scroll Spy
  // =========================================================

  function bindEvents() {
    // Theme toggle
    if (els.themeToggle) {
      els.themeToggle.addEventListener('click', () => {
        const current = els.html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
      });
    }

    // Mobile navbar
    if (els.mobileMenuBtn && els.mobileNav) {
      els.mobileMenuBtn.addEventListener('click', () => {
        const expanded = els.mobileMenuBtn.getAttribute('aria-expanded') === 'true';
        els.mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
        els.mobileNav.hidden = expanded;
      });

      els.mobileNavLinks.forEach((link) => {
        link.addEventListener('click', () => {
          els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
          els.mobileNav.hidden = true;
        });
      });
    }

    // Sidebar controls (mobile)
    if (els.openSidebarBtn) {
      els.openSidebarBtn.addEventListener('click', () => setSidebarOpen(true));
    }
    if (els.closeSidebarBtn) {
      els.closeSidebarBtn.addEventListener('click', () => setSidebarOpen(false));
    }
    if (els.sidebarOverlay) {
      els.sidebarOverlay.addEventListener('click', () => setSidebarOpen(false));
    }

    // Chat actions
    if (els.newChatBtn) els.newChatBtn.addEventListener('click', startNewChat);
    if (els.clearChatBtn) els.clearChatBtn.addEventListener('click', clearCurrentChat);
    if (els.restartChatBtn) els.restartChatBtn.addEventListener('click', restartConversation);

    if (els.historySearchInput) {
      els.historySearchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderHistory();
      });
    }

    if (els.chatForm) {
      els.chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (els.messageInput) sendMessage(els.messageInput.value);
      });
    }

    if (els.messageInput) {
      els.messageInput.addEventListener('input', updateCharCount);
    }

    if (els.suggestedChips) {
      els.suggestedChips.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        const prompt = chip.getAttribute('data-prompt');
        if (prompt) sendMessage(prompt);
      });
    }

    // Code showcase tabs
    els.codeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-tab');
        els.codeTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        if (els.codePanelJs && els.codePanelPy) {
          els.codePanelJs.hidden = target !== 'js';
          els.codePanelPy.hidden = target !== 'py';
        }
      });
    });

    if (els.copyCodeBtn) {
      els.copyCodeBtn.addEventListener('click', () => {
        const visible =
          els.codePanelPy && !els.codePanelPy.hidden ? els.codePanelPy : els.codePanelJs;
        if (visible) copyTextToClipboard(visible.innerText, 'Code snippet copied!');
      });
    }

    // Sticky header shadow + scroll spy
    const sections = ['home', 'chat', 'features', 'about']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    window.addEventListener(
      'scroll',
      () => {
        if (els.header) {
          els.header.classList.toggle('scrolled', window.scrollY > 12);
        }

        const scrollPos = window.scrollY + 140;
        let currentId = 'home';
        for (let i = 0; i < sections.length; i++) {
          if (sections[i].offsetTop <= scrollPos) {
            currentId = sections[i].id;
          }
        }
        els.navLinks.forEach((link) => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${currentId}`);
        });
      },
      { passive: true }
    );
  }

  // =========================================================
  // 9. Initialize App
  // =========================================================

  function init() {
    initTheme();
    loadState();
    renderMessages();
    renderHistory();
    updateCharCount();
    bindEvents();

    if (els.footerYear) {
      els.footerYear.textContent = String(new Date().getFullYear());
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
