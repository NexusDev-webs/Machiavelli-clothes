/**
 * MOBILE SIDEBAR NAV — injects a hamburger (3-line) button into the
 * nav's actions area on every page, plus a slide-in icon sidebar with
 * Home / Collection / Story / Contact / Cart. Hidden by default;
 * toggled open/closed by tapping the hamburger.
 */
(function () {
  const ICONS = {
    home: `<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>`,
    collection: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3 L4 6 L2 9 L5 11 L7 9.5 L7 21 L17 21 L17 9.5 L19 11 L22 9 L20 6 L16 3 C16 4.7 14.2 6 12 6 C9.8 6 8 4.7 8 3 Z"/></svg>`,
    story: `<svg viewBox="0 0 20 20" fill="currentColor"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"></path></svg>`,
    contact: `<svg viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.774a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path></svg>`,
    cart: `<svg viewBox="0 0 20 20" fill="currentColor"><path d="M2.25 2.75a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a1.75 1.75 0 001.692 1.298h6.494a1.75 1.75 0 001.72-1.428l1.1-6a1.75 1.75 0 00-1.72-2.072H6.61l-.362-1.358A1.75 1.75 0 004.636 2.75H2.25zM7 17a1 1 0 100 2 1 1 0 000-2zm7.5 0a1 1 0 100 2 1 1 0 000-2z"></path></svg>`,
  };

  const links = [
    { key: 'home', label: 'Home', href: 'home.html', icon: ICONS.home },
    { key: 'collection', label: 'Collection', href: 'collection.html', icon: ICONS.collection },
    { key: 'story', label: 'Story', href: 'story.html', icon: ICONS.story },
    { key: 'contact', label: 'Contact', href: 'contact.html', icon: ICONS.contact },
  ];

  function currentPageKey() {
    const path = (window.location.pathname.split('/').pop() || 'home.html').toLowerCase();
    if (path === '' || path === 'index.html') return 'home';
    for (const l of links) {
      if (path === l.href) return l.key;
    }
    return '';
  }

  function buildSidebar() {
    const activeKey = currentPageKey();

    const backdrop = document.createElement('div');
    backdrop.className = 'mobile-sidebar-backdrop';
    backdrop.id = 'mobileSidebarBackdrop';

    const sidebar = document.createElement('div');
    sidebar.className = 'mobile-sidebar';
    sidebar.id = 'mobileSidebar';

    const navButtons = links.map((l) => {
      const activeCls = l.key === activeKey ? ' active' : '';
      return `<a href="${l.href}" class="mobile-sidebar-btn${activeCls}" title="${l.label}" aria-label="${l.label}">${l.icon}</a>`;
    }).join('');

    sidebar.innerHTML = `
      ${navButtons}
      <button type="button" class="mobile-sidebar-btn" id="mobileSidebarCart" title="Cart" aria-label="Cart">
        ${ICONS.cart}
        <span class="mobile-sidebar-count" id="mobileSidebarCartCount">0</span>
      </button>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(sidebar);

    return { backdrop, sidebar };
  }

  function buildHamburger() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-hamburger';
    btn.id = 'navHamburger';
    btn.setAttribute('aria-label', 'Open menu');
    btn.innerHTML = '<span></span><span></span><span></span>';

    // Insert as the first child of .nav-actions so it sits before Cart/Collection.
    const navActions = document.querySelector('.nav-actions');
    if (navActions) {
      navActions.insertBefore(btn, navActions.firstChild);
    } else {
      // Fallback: append right after <nav> opens.
      const nav = document.querySelector('nav');
      if (nav) nav.appendChild(btn);
    }
    return btn;
  }

  function init() {
    const hamburger = buildHamburger();
    const { backdrop, sidebar } = buildSidebar();

    function openSidebar() {
      sidebar.classList.add('open');
      backdrop.classList.add('show');
      hamburger.classList.add('is-open');
    }
    function closeSidebar() {
      sidebar.classList.remove('open');
      backdrop.classList.remove('show');
      hamburger.classList.remove('is-open');
    }
    function toggleSidebar() {
      if (sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    }

    hamburger.addEventListener('click', toggleSidebar);
    backdrop.addEventListener('click', closeSidebar);

    // Cart icon in the sidebar opens the same cart panel cart.js manages.
    const sidebarCartBtn = document.getElementById('mobileSidebarCart');
    if (sidebarCartBtn) {
      sidebarCartBtn.addEventListener('click', () => {
        closeSidebar();
        const realCartToggle = document.getElementById('cartToggle');
        if (realCartToggle) {
          realCartToggle.click();
        }
      });
    }

    // Keep the sidebar's cart badge in sync with the main cart count.
    const mainCountEl = document.getElementById('cartCount');
    const sidebarCountEl = document.getElementById('mobileSidebarCartCount');
    if (mainCountEl && sidebarCountEl) {
      sidebarCountEl.textContent = mainCountEl.textContent;
      const observer = new MutationObserver(() => {
        sidebarCountEl.textContent = mainCountEl.textContent;
      });
      observer.observe(mainCountEl, { childList: true, characterData: true, subtree: true });
    }

    // Close sidebar automatically if resized to desktop width.
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeSidebar();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
