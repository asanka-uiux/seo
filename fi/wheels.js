/* wheels.js — Sidebar navigation + FAQ accordion */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Wrap faq-section-label + section-heading into a row container ── */
  document.querySelectorAll('.guide-section').forEach(section => {
    const label   = section.querySelector(':scope > .faq-section-label');
    const heading = section.querySelector(':scope > .section-heading');
    if (label && heading) {
      const row = document.createElement('div');
      row.className = 'section-header-row';
      section.insertBefore(row, label);
      row.appendChild(heading);
      row.appendChild(label);
    }
  });

  /* ── Wrap faq-a children: outer (overflow:hidden) + inner (padding) ── */
  document.querySelectorAll('.faq-a').forEach(panel => {
    const wrap  = document.createElement('div');
    wrap.className = 'faq-a-wrap';
    const inner = document.createElement('div');
    inner.className = 'faq-a-inner';
    while (panel.firstChild) inner.appendChild(panel.firstChild);
    wrap.appendChild(inner);
    panel.appendChild(wrap);
  });

  /* ── References ─────────────────────────────────────────── */
  const navItems  = document.querySelectorAll('.sidebar-item');
  const sections  = document.querySelectorAll('.guide-section');
  const guideMain = document.querySelector('.guide-main');

  /* ── Mobile detection ────────────────────────────────────── */
  const mq       = window.matchMedia('(max-width: 820px)');
  const isMobile = () => mq.matches;

  /* ── Inject mobile chevron + empty panel after each nav item ── */
  navItems.forEach(item => {
    // Chevron arrow (only visible on mobile via CSS)
    const chevron = document.createElement('span');
    chevron.className = 'mobile-chevron';
    chevron.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
    item.appendChild(chevron);

    // Panel placeholder (sits right after the button in the DOM)
    const panel = document.createElement('div');
    panel.className = 'mobile-panel';
    panel.dataset.panel = item.dataset.target;
    item.after(panel);
  });

  /* ── Helpers ─────────────────────────────────────────────── */

  /** Move all open mobile-panel sections back to guide-main */
  function closeAllMobilePanels() {
    document.querySelectorAll('.mobile-panel').forEach(mp => {
      const section = mp.querySelector('.guide-section');
      if (section && guideMain) guideMain.appendChild(section);
      mp.classList.remove('open');
    });
    navItems.forEach(n => n.classList.remove('active'));
  }

  /** Open the mobile panel for a given sidebar item */
  function openMobilePanel(item) {
    const target      = item.dataset.target;
    const mobilePanel = item.nextElementSibling; // always the .mobile-panel we injected
    const section     = document.getElementById(target);

    item.classList.add('active');

    if (section) mobilePanel.appendChild(section);
    mobilePanel.classList.add('open');

    // Scroll so the tapped item sits just below the sticky header
    setTimeout(() => {
      item.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  /* ── Mode initialisation ─────────────────────────────────── */

  function initMobile() {
    // Restore any content that may have been placed in guide-main
    closeAllMobilePanels();
    // Open the currently active item's panel
    const activeItem = document.querySelector('.sidebar-item.active');
    if (activeItem) {
      activeItem.classList.remove('active'); // closeAllMobilePanels already removed it, but be safe
      openMobilePanel(activeItem);
    }
  }

  function initDesktop() {
    // Put all section content back into guide-main
    closeAllMobilePanels();
    // Restore the active section
    const firstItem = navItems[0];
    if (firstItem) {
      firstItem.classList.add('active');
      sections.forEach(s => {
        s.classList.toggle('active', s.id === firstItem.dataset.target);
      });
    }
  }

  // Run on load
  if (isMobile()) {
    initMobile();
  }

  // Re-run when viewport crosses the 820px breakpoint
  mq.addEventListener('change', e => {
    if (e.matches) {
      initMobile();
    } else {
      initDesktop();
    }
  });

  /* ── Sidebar click handler ───────────────────────────────── */
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = item.dataset.target;

      if (isMobile()) {
        /* ── MOBILE: inline accordion ── */
        const mobilePanel = item.nextElementSibling;
        const isOpen      = mobilePanel.classList.contains('open');

        // Close everything first
        closeAllMobilePanels();

        // Toggle: if it wasn't open, open it
        if (!isOpen) {
          openMobilePanel(item);
        }

      } else {
        /* ── DESKTOP: swap main content panel ── */
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');

        sections.forEach(section => {
          section.classList.toggle('active', section.id === target);
        });

        if (guideMain) {
          guideMain.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ── FAQ accordion ──────────────────────────────────────── */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const panel  = item.querySelector('.faq-a');
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Close siblings in the same list
      item.closest('.faq-list').querySelectorAll('.faq-item').forEach(sibling => {
        if (sibling !== item) {
          sibling.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
          sibling.querySelector('.faq-a').classList.remove('open');
        }
      });

      btn.setAttribute('aria-expanded', String(!isOpen));
      panel.classList.toggle('open', !isOpen);
    });
  });

});
