/* search.js — Site-wide search with Fuse.js fuzzy matching */

(function () {
  /* ── Type icons ────────────────────────────────────────────── */
  const TYPE_ICON = {
    category: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 2h5v5H2V2zm7 0h5v5H9V2zM2 9h5v5H2V9zm7 0h5v5H9V9z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
    section:  `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M2 8h8M2 12h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    faq:      `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.4"/><path d="M8 5.5c0-1 .8-1.5 1.5-1a1.5 1.5 0 0 1-1.5 2.5V8m0 2.5v.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  };

  /* ── Determine current page ─────────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  /* ── Navigate to a result ───────────────────────────────────── */
  function navigateTo(item) {
    const isSamePage = item.page === currentPage ||
      (currentPage === '' && item.page === 'index.html') ||
      (currentPage === 'index.html' && item.page === 'index.html');

    if (isSamePage && item.section) {
      // Guide page: trigger sidebar click
      const sidebarBtn = document.querySelector(`.sidebar-item[data-target="${item.section}"]`);
      if (sidebarBtn) {
        sidebarBtn.click();
        setTimeout(() => sidebarBtn.scrollIntoView({ behavior: (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'), block: 'start' }), 80);
        return;
      }
      // Fallback: scroll to section
      const section = document.getElementById(item.section);
      if (section) { section.scrollIntoView({ behavior: (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'), block: 'start' }); return; }
    }

    // Different page — pass section as hash
    const url = item.section ? `${item.page}#${item.section}` : item.page;
    window.location.href = url;
  }

  /* ── On page load: auto-open section from URL hash ─────────── */
  function handleHashNavigation() {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const sidebarBtn = document.querySelector(`.sidebar-item[data-target="${hash}"]`);
    if (sidebarBtn) {
      setTimeout(() => sidebarBtn.click(), 100);
    }
  }

  /* ── Build dropdown HTML ─────────────────────────────────────── */
  function buildDropdown(results, query) {
    if (!results.length) {
      return `<div class="search-no-results">No results for "<strong>${escHtml(query)}</strong>"</div>`;
    }

    // Group by subtitle (section grouping)
    const groups = {};
    results.forEach(r => {
      const key = r.item.subtitle;
      if (!groups[key]) groups[key] = [];
      groups[key].push(r.item);
    });

    let html = '';
    Object.entries(groups).forEach(([group, items]) => {
      html += `<div class="search-group-label">${escHtml(group)}</div>`;
      items.forEach(item => {
        const icon = TYPE_ICON[item.type] || TYPE_ICON.section;
        const badge = item.type === 'faq' ? '<span class="search-badge">FAQ</span>' : '';
        html += `
          <button class="search-result-item" data-page="${item.page}" data-section="${item.section || ''}">
            <span class="search-result-icon">${icon}</span>
            <span class="search-result-text">
              <span class="search-result-title">${highlightMatch(item.title, query)}</span>
              ${badge}
            </span>
            <span class="search-result-arrow">→</span>
          </button>`;
      });
    });
    return html;
  }

  function escHtml(str) {
    return str.replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  }

  function highlightMatch(text, query) {
    if (!query) return escHtml(text);
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    return escHtml(text).replace(regex, '<mark>$1</mark>');
  }

  /* ── Position dropdown relative to input (body-appended) ────── */
  function positionDropdown(dropdown, inputEl) {
    const rect = inputEl.getBoundingClientRect();
    dropdown.style.position = 'fixed';
    dropdown.style.top  = (rect.bottom + 8) + 'px';
    dropdown.style.left = rect.left + 'px';
    dropdown.style.width = rect.width + 'px';
    // Never taller than the space actually visible below the input (keeps the
    // list from covering the whole screen when the mobile keyboard is open)
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    const room = vh - (rect.bottom + 8) - 12;
    dropdown.style.maxHeight = Math.max(140, Math.min(420, room)) + 'px';
  }

  /* ── Init a single search input ─────────────────────────────── */
  function initSearch(inputEl) {
    if (!inputEl || inputEl._searchInit) return;
    inputEl._searchInit = true;

    // Append dropdown to body so overflow:hidden on ancestors can't clip it
    const dropdown = document.createElement('div');
    dropdown.className = 'search-dropdown';
    dropdown.setAttribute('role', 'listbox');
    document.body.appendChild(dropdown);

    let activeIndex = -1;
    let lastResults = [];

    // Fuse instance
    const fuse = new Fuse(SEARCH_INDEX, {
      keys: [
        { name: 'title',    weight: 0.6 },
        { name: 'keywords', weight: 0.3 },
        { name: 'subtitle', weight: 0.1 },
      ],
      threshold: 0.4,       // 0 = exact, 1 = match anything
      includeScore: true,
      ignoreLocation: true,
      minMatchCharLength: 2,
    });

    function showDropdown(html) {
      dropdown.innerHTML = html;
      positionDropdown(dropdown, inputEl);
      dropdown.classList.add('open');
      activeIndex = -1;

      // Attach click listeners
      dropdown.querySelectorAll('.search-result-item').forEach((btn, i) => {
        btn.addEventListener('mousedown', e => {
          e.preventDefault();
          const item = lastResults[i] ? lastResults[i].item : null;
          if (item) {
            inputEl.value = '';
            hideDropdown();
            navigateTo(item);
          }
        });
        btn.addEventListener('mouseenter', () => setActive(i));
      });
    }

    function hideDropdown() {
      dropdown.classList.remove('open');
      dropdown.innerHTML = '';
      activeIndex = -1;
    }

    function setActive(index) {
      const items = dropdown.querySelectorAll('.search-result-item');
      items.forEach(el => el.classList.remove('active'));
      if (index >= 0 && index < items.length) {
        items[index].classList.add('active');
        activeIndex = index;
      }
    }

    inputEl.addEventListener('input', () => {
      const q = inputEl.value.trim();
      if (q.length < 2) { hideDropdown(); return; }

      lastResults = fuse.search(q, { limit: 8 });
      showDropdown(buildDropdown(lastResults, q));
    });

    inputEl.addEventListener('keydown', e => {
      const items = dropdown.querySelectorAll('.search-result-item');
      if (!items.length) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive(Math.min(activeIndex + 1, items.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive(Math.max(activeIndex - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeIndex >= 0 && lastResults[activeIndex]) {
          inputEl.value = '';
          hideDropdown();
          navigateTo(lastResults[activeIndex].item);
        }
      } else if (e.key === 'Escape') {
        hideDropdown();
        inputEl.blur();
      }
    });

    // Close when clicking outside the input or dropdown
    document.addEventListener('click', e => {
      if (!inputEl.contains(e.target) && !dropdown.contains(e.target)) hideDropdown();
    });

    // Reposition on scroll/resize so it tracks the input
    window.addEventListener('scroll', () => { if (dropdown.classList.contains('open')) positionDropdown(dropdown, inputEl); }, true);
    window.addEventListener('resize', () => { if (dropdown.classList.contains('open')) positionDropdown(dropdown, inputEl); });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => { if (dropdown.classList.contains('open')) positionDropdown(dropdown, inputEl); });
    }

    inputEl.addEventListener('focus', () => {
      if (inputEl.value.trim().length >= 2) {
        lastResults = fuse.search(inputEl.value.trim(), { limit: 8 });
        showDropdown(buildDropdown(lastResults, inputEl.value.trim()));
      }
    });
  }

  /* ── Bootstrap ───────────────────────────────────────────────── */
  function bootstrap() {
    // Header search bar (all pages)
    const headerInput = document.querySelector('.header-search input');
    if (headerInput) initSearch(headerInput);

    // Shared .co-header search box on pages that do not load script.js
    // (script.js wires this input itself on index.html)
    const coInput = document.querySelector('.co-search input');
    if (coInput && !document.querySelector('script[src$="script.js"]')) initSearch(coInput);

    // Hero search bar (index.html)
    const heroInput = document.querySelector('.hero-search-wrap input');
    if (heroInput) initSearch(heroInput);

    // Handle URL hash navigation (guide pages)
    handleHashNavigation();
  }

  // Wait for Fuse.js to be available
  if (typeof Fuse !== 'undefined') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      const interval = setInterval(() => {
        if (typeof Fuse !== 'undefined') {
          clearInterval(interval);
          bootstrap();
        }
      }, 50);
    });
  }

})();
