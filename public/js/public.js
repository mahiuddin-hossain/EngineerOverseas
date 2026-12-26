/**
 * Engineer Overseas - Public Website Client Interactions
 * Mobile navigation drawer & language selector dropdown
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNavDrawer = document.getElementById('mobileNavDrawer');
    const langBtn = document.getElementById('langDropdownBtn');
    const langMenu = document.getElementById('langDropdownMenu');

    if (mobileMenuBtn && mobileNavDrawer) {
      mobileMenuBtn.addEventListener('click', function () {
        const isOpen = mobileNavDrawer.classList.toggle('open');
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', function (e) {
        if (!mobileNavDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
          mobileNavDrawer.classList.remove('open');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    if (langBtn && langMenu) {
      langBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isOpen = langMenu.classList.toggle('open');
        langBtn.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', function () {
        langMenu.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
      });

      langMenu.querySelectorAll('[data-lang]').forEach(function (option) {
        option.addEventListener('click', function () {
          const selected = option.getAttribute('data-lang');
          const label = langBtn.querySelector('.figma-lang-current');
          if (label && selected) {
            label.textContent = selected === 'en' ? 'EN' : 'বাংলা';
          }
          langMenu.querySelectorAll('[data-lang]').forEach(function (el) {
            el.classList.toggle('active', el === option);
          });
          langMenu.classList.remove('open');
          langBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    if (typeof window.renderLucideIcons === 'function') {
      window.renderLucideIcons();
    }
  });
})();
