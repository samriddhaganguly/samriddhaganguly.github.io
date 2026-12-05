/* ============================================================================
   /site-extras.js
   Site-wide Command Palette (Cmd/Ctrl + K), Keyboard Shortcuts &
   Radial Iris Theme Controller (Light-first Moon Haze + Obsidian Dark)
   ============================================================================ */
(function () {
  'use strict';

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. THEME CONTROLLER (LIGHT-FIRST DEFAULT)
     -------------------------------------------------------------------------- */
  function getStoredTheme() {
    try {
      return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function getActiveTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    return getStoredTheme();
  }

  function applyThemeInternal(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    if (document.body) {
      document.body.classList.toggle('light', next === 'light');
    }
    try {
      localStorage.setItem('theme', next);
    } catch (e) {}

    window.dispatchEvent(new CustomEvent('site-theme-changed', {
      detail: { theme: next }
    }));
  }

  function toggleTheme(event) {
    const current = getActiveTheme();
    const next = current === 'dark' ? 'light' : 'dark';

    let x = window.innerWidth * 0.5;
    let y = window.innerHeight * 0.5;
    if (event && typeof event.clientX === 'number' && typeof event.clientY === 'number' && (event.clientX !== 0 || event.clientY !== 0)) {
      x = event.clientX;
      y = event.clientY;
    } else if (event && event.currentTarget && event.currentTarget.getBoundingClientRect) {
      const rect = event.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width * 0.5;
      y = rect.top + rect.height * 0.5;
    }

    document.documentElement.style.setProperty('--sg-tx', `${x}px`);
    document.documentElement.style.setProperty('--sg-ty', `${y}px`);

    if (document.startViewTransition && !prefersReducedMotion()) {
      document.startViewTransition(() => applyThemeInternal(next));
    } else {
      applyThemeInternal(next);
    }
  }

  /* --------------------------------------------------------------------------
     2. SITE INDEX FOR COMMAND PALETTE
     -------------------------------------------------------------------------- */
  const SITE_ITEMS = [
    { group: 'Pages', title: 'Start Here', sub: '3D Sculptural Landing Page', href: '/', keywords: 'landing intro start 3d' },
    { group: 'Pages', title: 'Home', sub: 'Overview, bio, and recent updates', href: '/home/', keywords: 'index main profile' },
    { group: 'Pages', title: 'Research', sub: 'Superconductivity, topology, and quantum matter', href: '/research/', keywords: 'thesis cea grenoble iiser bhopal physics' },
    { group: 'Pages', title: 'Publications', sub: 'Journal articles and conference posters', href: '/research/#publications', keywords: 'papers ieee jpcm magnons' },
    { group: 'Pages', title: 'About Me / CV', sub: 'Curriculum Vitae, education, and experience', href: '/cv/', keywords: 'resume academic background' },
    { group: 'Pages', title: 'Blog', sub: 'Essays and technical notes', href: '/blog/', keywords: 'writing posts articles' },
    { group: 'Pages', title: 'Resources', sub: 'Curated physics textbooks, reviews, and lecture notes', href: '/resources/', keywords: 'library books arxiv references' },
    { group: 'Pages', title: 'open_board', sub: 'Peer-to-peer interdisciplinary talk series at IISERB', href: '/open_board/', keywords: 'talks lectures pedagogy entanglement' },
    { group: 'Pages', title: 'Courses', sub: 'Completed physics and mathematics coursework', href: '/courses/', keywords: 'classes syllabus grades' },
    { group: 'Pages', title: 'Gallery', sub: 'Visual archive of labs, travels, and life', href: '/gallery/', keywords: 'photos europe grenoble cern barcelona' },
    { group: 'Pages', title: 'Interests', sub: 'Reading room and cinema archive', href: '/interests/', keywords: 'outside physics hobbies' },
    { group: 'Pages', title: 'Reading Room', sub: 'Books for pleasure and academic reading stack', href: '/reading/', keywords: 'books papers bulgakov feynman' },
    { group: 'Pages', title: 'Cinema Room', sub: 'Favourite films, director studies, and trivia', href: '/movies/', keywords: 'films letterboxd kubrick tarkovsky wong kar-wai' },
    { group: 'Pages', title: 'Contact', sub: 'Correspondence and academic links', href: '/contact/', keywords: 'email social reach out' },
    { group: 'Actions', title: 'Toggle Light / Dark Theme', sub: 'Switch between Moon Haze and Obsidian (Shift+T)', action: 'theme', keywords: 'mode appearance color dark light' },
    { group: 'Actions', title: 'GitHub Profile', sub: 'github.com/samriddhaganguly', href: 'https://github.com/samriddhaganguly', external: true, keywords: 'code repositories' },
    { group: 'Actions', title: 'Letterboxd', sub: 'boxd.it/3eINx', href: 'https://boxd.it/3eINx', external: true, keywords: 'movies diary' }
  ];

  /* --------------------------------------------------------------------------
     3. INJECT SCOPED STYLES FOR COMMAND PALETTE
     -------------------------------------------------------------------------- */
  function injectStyles() {
    if (document.getElementById('sg-extras-styles')) return;
    const style = document.createElement('style');
    style.id = 'sg-extras-styles';
    style.textContent = `
      .sg-cmd-backdrop {
        --sg-bg: rgba(41, 51, 47, 0.96);
        --sg-well: rgba(32, 39, 37, 0.88);
        --sg-hover: rgba(52, 65, 59, 0.55);
        --sg-ink: #D8D0BF;
        --sg-muted: #929D96;
        --sg-dim: #B0AAA0;
        --sg-accent: #9BB9A9;
        --sg-brass: #C2A878;
        --sg-border: rgba(83, 103, 94, 0.52);
        --sg-rule: rgba(119, 107, 84, 0.3);
        --sg-shadow: 0 28px 72px -18px rgba(8, 10, 9, 0.85), inset 0 1px 0 rgba(216, 208, 191, 0.14);

        position: fixed;
        inset: 0;
        z-index: 2000;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding: clamp(3.5rem, 12vh, 7.5rem) 16px 24px;
        background: rgba(14, 17, 16, 0.62);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transition: opacity 0.22s ease, visibility 0.22s ease;
      }

      [data-theme="light"] .sg-cmd-backdrop {
        --sg-bg: rgba(242, 235, 226, 0.96);
        --sg-well: rgba(226, 216, 204, 0.86);
        --sg-hover: rgba(58, 64, 78, 0.08);
        --sg-ink: #232636;
        --sg-muted: #3a404e;
        --sg-dim: #656875;
        --sg-accent: #3a404e;
        --sg-brass: #232636;
        --sg-border: rgba(35, 38, 54, 0.22);
        --sg-rule: rgba(35, 38, 54, 0.14);
        --sg-shadow: 0 26px 64px -16px rgba(35, 38, 54, 0.3), inset 0 1px 0 rgba(250, 246, 240, 0.92);
        background: rgba(35, 38, 54, 0.34);
      }

      .sg-cmd-backdrop.open {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
      }

      .sg-cmd-dialog {
        width: 100%;
        max-width: 560px;
        border-radius: 8px;
        background: var(--sg-bg);
        border: 1px solid var(--sg-border);
        box-shadow: var(--sg-shadow);
        overflow: hidden;
        transform: translateY(10px) scale(0.985);
        transition: transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        color: var(--sg-ink);
      }

      .sg-cmd-backdrop.open .sg-cmd-dialog {
        transform: translateY(0) scale(1);
      }

      .sg-cmd-head {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 13px 16px;
        border-bottom: 1px solid var(--sg-rule);
      }

      .sg-cmd-input {
        flex: 1;
        min-width: 0;
        background: transparent;
        border: 0;
        outline: none;
        color: var(--sg-ink);
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        font-size: 14.5px;
      }

      .sg-cmd-input::placeholder {
        color: var(--sg-dim);
      }

      .sg-cmd-kbd {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 9.5px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--sg-dim);
        border: 1px solid var(--sg-rule);
        border-radius: 4px;
        padding: 2px 6px;
        flex-shrink: 0;
      }

      .sg-cmd-list {
        max-height: min(56vh, 380px);
        overflow-y: auto;
        padding: 6px 0;
      }

      .sg-cmd-group {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 9px;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: var(--sg-accent);
        padding: 10px 16px 5px;
      }

      .sg-cmd-item {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 16px;
        background: transparent;
        border: 0;
        border-left: 2px solid transparent;
        text-align: left;
        cursor: pointer;
        color: var(--sg-ink);
        transition: background-color 0.14s ease, border-color 0.14s ease;
      }

      .sg-cmd-item.is-selected,
      .sg-cmd-item:hover {
        background: var(--sg-hover);
        border-left-color: var(--sg-brass);
      }

      .sg-cmd-title {
        font-family: 'Neue Montreal', 'Inter', sans-serif;
        font-size: 14.5px;
        font-weight: 500;
        line-height: 1.25;
        color: var(--sg-ink);
      }

      .sg-cmd-sub {
        font-size: 12px;
        color: var(--sg-muted);
        margin-top: 2px;
      }

      .sg-cmd-arrow {
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 11px;
        color: var(--sg-accent);
        flex-shrink: 0;
      }

      .sg-cmd-empty {
        padding: 28px 16px;
        text-align: center;
        font-size: 13.5px;
        color: var(--sg-muted);
      }

      .sg-cmd-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 9px 16px;
        border-top: 1px solid var(--sg-rule);
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 9px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--sg-dim);
      }

      @media (prefers-reduced-motion: reduce) {
        .sg-cmd-backdrop,
        .sg-cmd-dialog {
          transition: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
     4. COMMAND PALETTE UI & LOGIC
     -------------------------------------------------------------------------- */
  let backdropEl = null;
  let inputEl = null;
  let listEl = null;
  let filteredItems = [];
  let selectedIndex = 0;

  function ensurePaletteDOM() {
    if (backdropEl) return;
    injectStyles();

    backdropEl = document.createElement('div');
    backdropEl.className = 'sg-cmd-backdrop';
    backdropEl.setAttribute('role', 'dialog');
    backdropEl.setAttribute('aria-modal', 'true');
    backdropEl.setAttribute('aria-label', 'Site Command Palette');

    backdropEl.innerHTML = `
      <div class="sg-cmd-dialog">
        <div class="sg-cmd-head">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.65;flex-shrink:0;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" class="sg-cmd-input" placeholder="Jump to a page or run an action..." autocomplete="off" spellcheck="false" aria-label="Search site pages and actions" />
          <span class="sg-cmd-kbd">ESC</span>
        </div>
        <div class="sg-cmd-list"></div>
        <div class="sg-cmd-foot">
          <span>&uarr;&darr; Navigate &middot; Enter Open</span>
          <span>Shift+T Theme</span>
        </div>
      </div>
    `;

    inputEl = backdropEl.querySelector('.sg-cmd-input');
    listEl = backdropEl.querySelector('.sg-cmd-list');

    backdropEl.addEventListener('click', (e) => {
      if (e.target === backdropEl) closeSearch();
    });

    inputEl.addEventListener('input', () => {
      selectedIndex = 0;
      renderResults(inputEl.value);
    });

    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filteredItems.length) {
          selectedIndex = (selectedIndex + 1) % filteredItems.length;
          updateSelection();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filteredItems.length) {
          selectedIndex = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
          updateSelection();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          executeItem(filteredItems[selectedIndex]);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeSearch();
      }
    });

    document.body.appendChild(backdropEl);
  }

  function renderResults(query) {
    const q = (query || '').trim().toLowerCase();
    filteredItems = SITE_ITEMS.filter((item) => {
      if (!q) return true;
      const hay = `${item.title} ${item.sub} ${item.keywords || ''}`.toLowerCase();
      return hay.includes(q);
    });

    if (filteredItems.length === 0) {
      listEl.innerHTML = `<div class="sg-cmd-empty">No matching pages or actions.</div>`;
      return;
    }

    let html = '';
    let lastGroup = '';
    filteredItems.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        html += `<div class="sg-cmd-group">${item.group}</div>`;
      }
      const arrow = item.external ? '&nearr;' : (item.action ? '&#8635;' : '&rarr;');
      html += `
        <button type="button" class="sg-cmd-item${idx === selectedIndex ? ' is-selected' : ''}" data-idx="${idx}">
          <div>
            <div class="sg-cmd-title">${item.title}</div>
            <div class="sg-cmd-sub">${item.sub}</div>
          </div>
          <span class="sg-cmd-arrow" aria-hidden="true">${arrow}</span>
        </button>
      `;
    });

    listEl.innerHTML = html;

    listEl.querySelectorAll('.sg-cmd-item').forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        selectedIndex = parseInt(btn.dataset.idx, 10);
        updateSelection(false);
      });
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx, 10);
        if (filteredItems[idx]) executeItem(filteredItems[idx]);
      });
    });
  }

  function updateSelection(scrollIntoView = true) {
    const btns = listEl.querySelectorAll('.sg-cmd-item');
    btns.forEach((b, i) => {
      const active = i === selectedIndex;
      b.classList.toggle('is-selected', active);
      if (active && scrollIntoView) {
        b.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function executeItem(item) {
    closeSearch();
    if (item.action === 'theme') {
      toggleTheme();
      return;
    }
    if (item.href) {
      if (item.external) {
        window.open(item.href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = item.href;
      }
    }
  }

  function openSearch() {
    ensurePaletteDOM();
    selectedIndex = 0;
    inputEl.value = '';
    renderResults('');
    backdropEl.classList.add('open');
    requestAnimationFrame(() => inputEl.focus());
  }

  function closeSearch() {
    if (!backdropEl) return;
    backdropEl.classList.remove('open');
  }

  function isSearchOpen() {
    return !!(backdropEl && backdropEl.classList.contains('open'));
  }

  /* --------------------------------------------------------------------------
     5. GLOBAL KEYBOARD SHORTCUTS
     -------------------------------------------------------------------------- */
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement && document.activeElement.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || (document.activeElement && document.activeElement.isContentEditable);

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isSearchOpen()) closeSearch();
      else openSearch();
      return;
    }

    if (e.key === 'Escape' && isSearchOpen()) {
      e.preventDefault();
      closeSearch();
      return;
    }

    if (!isTyping && e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 't') {
      e.preventDefault();
      toggleTheme();
    }
  });

  /* --------------------------------------------------------------------------
     6. PUBLIC API
     -------------------------------------------------------------------------- */
  window.SGExtras = {
    getTheme: getActiveTheme,
    setTheme: applyThemeInternal,
    toggleTheme,
    openSearch,
    closeSearch
  };
})();
