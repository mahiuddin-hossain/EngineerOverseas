/**
 * Engineer Overseas - Client Side UI Initializer (Lucide Icons, Mobile Drawer & Language Dropdown)
 */

(function () {
  'use strict';

  function initLucideIcons() {
    if (typeof window.lucide !== 'undefined' && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons({
        attrs: {
          class: 'lucide-icon',
          'stroke-width': '2'
        }
      });
    }
  }

  function initMobileDrawer() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('mobileDrawerCloseBtn');
    const drawer = document.getElementById('mobileNavDrawer');
    const backdrop = document.getElementById('mobileNavBackdrop');

    if (!menuBtn || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add('active');
      backdrop.classList.add('active');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('active');
      backdrop.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    // Close drawer when any nav link inside is clicked
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    // Close drawer when pressing Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('active')) {
        closeDrawer();
      }
    });
  }

  function initLangDropdown() {
    const langBtn = document.getElementById('langDropdownBtn');
    const langMenu = document.getElementById('langDropdownMenu');

    if (!langBtn || !langMenu) return;

    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isExpanded = langBtn.getAttribute('aria-expanded') === 'true';
      langBtn.setAttribute('aria-expanded', !isExpanded);
      langMenu.classList.toggle('show');
    });

    document.addEventListener('click', function () {
      if (langMenu.classList.contains('show')) {
        langMenu.classList.remove('show');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Auto-initialize on DOMContentLoaded
  function initAll() {
    initLucideIcons();
    initMobileDrawer();
    initLangDropdown();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  window.renderLucideIcons = initLucideIcons;
})();
