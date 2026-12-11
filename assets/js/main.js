(function () {
  const THEME_KEY = 'dinesh-portfolio-theme';
  const root = document.documentElement;

  const SUN_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const MOON_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      const iconHost = btn.querySelector('[data-theme-icon]');
      if (iconHost) {
        iconHost.innerHTML = isDark ? SUN_ICON : MOON_ICON;
      }
      const labelHost = btn.querySelector('[data-theme-label]');
      if (labelHost) {
        labelHost.textContent = isDark ? 'Light Theme' : 'Dark Theme';
      }
    });
  }

  function initTheme() {
    let saved = 'light';
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === 'dark' || stored === 'light') {
        saved = stored;
      }
    } catch (_) {
      saved = 'light';
    }
    applyTheme(saved);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (_) {
          // Ignore storage restrictions
        }
        applyTheme(next);
      });
    });
  }

  function initMobileDrawer() {
    const openBtn = document.querySelector('[data-mobile-open]');
    const drawer = document.querySelector('[data-mobile-drawer]');
    const closeBtn = document.querySelector('[data-mobile-close]');
    if (!openBtn || !drawer || !closeBtn) return;

    function setOpen(open) {
      if (open) {
        drawer.hidden = false;
        openBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
      } else {
        drawer.hidden = true;
        openBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        openBtn.focus();
      }
    }

    openBtn.addEventListener('click', () => setOpen(true));
    closeBtn.addEventListener('click', () => setOpen(false));
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
      }
    });
  }

  function initAccordions() {
    // Expertise accordion rows
    document.querySelectorAll('[data-accordion-group]').forEach((group) => {
      const rows = Array.from(group.querySelectorAll('[data-service-row]'));
      rows.forEach((row) => {
        const btn = row.querySelector('[data-service-trigger]');
        const panel = row.querySelector('[data-service-panel]');
        if (!btn || !panel) return;

        btn.addEventListener('click', () => {
          const isOpen = row.classList.contains('is-open');
          rows.forEach((other) => {
            other.classList.remove('is-open');
            const otherBtn = other.querySelector('[data-service-trigger]');
            const otherPanel = other.querySelector('[data-service-panel]');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            if (otherPanel) otherPanel.hidden = true;
          });
          if (!isOpen) {
            row.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
            panel.hidden = false;
          }
        });
      });
    });

    // FAQ accordion rows
    document.querySelectorAll('[data-faq-group]').forEach((group) => {
      const items = Array.from(group.querySelectorAll('[data-faq-item]'));
      items.forEach((item) => {
        const btn = item.querySelector('[data-faq-trigger]');
        const answer = item.querySelector('[data-faq-answer]');
        const symbol = item.querySelector('[data-faq-symbol]');
        if (!btn || !answer) return;

        btn.addEventListener('click', () => {
          const isOpen = item.classList.contains('is-open');
          items.forEach((other) => {
            other.classList.remove('is-open');
            const oBtn = other.querySelector('[data-faq-trigger]');
            const oAns = other.querySelector('[data-faq-answer]');
            const oSym = other.querySelector('[data-faq-symbol]');
            if (oBtn) oBtn.setAttribute('aria-expanded', 'false');
            if (oAns) oAns.hidden = true;
            if (oSym) oSym.textContent = '+';
          });
          if (!isOpen) {
            item.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
            answer.hidden = false;
            if (symbol) symbol.textContent = '−';
          }
        });
      });
    });
  }

  function initFaqCategories() {
    const tabList = document.querySelector('[data-faq-tabs]');
    const faqList = document.querySelector('[data-faq-group]');
    if (!tabList || !faqList) return;

    const tabs = Array.from(tabList.querySelectorAll('[data-faq-tab]'));
    const items = Array.from(faqList.querySelectorAll('[data-faq-item]'));

    function activateTab(tab) {
      const category = tab.getAttribute('data-faq-tab');
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      let firstVisible = null;
      items.forEach((item) => {
        const cats = (item.getAttribute('data-faq-category') || '').split(/\s+/);
        const show = category === 'all' || cats.includes(category);
        item.hidden = !show;
        if (show && !firstVisible) firstVisible = item;
      });

      // Ensure at least the first visible item is open
      if (firstVisible) {
        items.forEach((other) => {
          const isTarget = other === firstVisible;
          other.classList.toggle('is-open', isTarget);
          const oBtn = other.querySelector('[data-faq-trigger]');
          const oAns = other.querySelector('[data-faq-answer]');
          const oSym = other.querySelector('[data-faq-symbol]');
          if (oBtn) oBtn.setAttribute('aria-expanded', String(isTarget));
          if (oAns) oAns.hidden = !isTarget;
          if (oSym) oSym.textContent = isTarget ? '−' : '+';
        });
      }
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          activateTab(next);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          activateTab(prev);
        }
      });
    });
  }

  function initWritingFilter() {
    const search = document.querySelector('[data-writing-search]');
    const tagBtns = Array.from(document.querySelectorAll('[data-writing-tag]'));
    const cards = Array.from(document.querySelectorAll('[data-writing-card]'));
    const status = document.querySelector('[data-writing-status]');
    if (!cards.length) return;

    let activeTag = 'all';

    function updateFilter() {
      const q = (search ? search.value : '').trim().toLowerCase();
      let shown = 0;
      cards.forEach((card) => {
        const tags = (card.getAttribute('data-tags') || '').toLowerCase();
        const text = card.textContent.toLowerCase();
        const matchesTag = activeTag === 'all' || tags.includes(activeTag);
        const matchesQuery = !q || text.includes(q);
        const visible = matchesTag && matchesQuery;
        card.hidden = !visible;
        if (visible) shown += 1;
      });
      if (status) {
        status.textContent = shown === 0
          ? 'No matching notes found. Try clearing the search or topic filter.'
          : `Showing ${shown} public technical ${shown === 1 ? 'note' : 'notes'}.`;
      }
    }

    if (search) {
      search.addEventListener('input', updateFilter);
    }

    tagBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTag = (btn.getAttribute('data-writing-tag') || 'all').toLowerCase();
        tagBtns.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle('tag-pill-amber', isCurrent);
          b.classList.toggle('tag-pill-dark', !isCurrent);
          b.setAttribute('aria-pressed', String(isCurrent));
        });
        updateFilter();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileDrawer();
    initAccordions();
    initFaqCategories();
    initWritingFilter();
  });
})();
