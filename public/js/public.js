/**
 * Engineer Overseas - Public Website Section Navigation & Scrollspy
 * - Sticky header offset & native/smooth section scrolling
 * - Homepage Scrollspy via IntersectionObserver
 * - Cross-page hash navigation, refresh & back/forward handling
 * - Carousel Controls for horizontal card lists
 */

(function () {
  'use strict';

  function initNavigation() {
    const header = document.querySelector('.eo-site-header');
    const langBtn = document.getElementById('langDropdownBtn');
    const langMenu = document.getElementById('langDropdownMenu');

    const sectionNavLinks = Array.from(document.querySelectorAll('a[data-section-target]'));
    const trackedSectionIds = [
      'home',
      'about',
      'services',
      'jobs',
      'destinations',
      'preparation-guide',
      'success-stories'
    ];
    const trackedSections = trackedSectionIds
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    const isHomepage = window.location.pathname === '/' && trackedSections.length > 0;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let programmaticScrollLock = false;
    let scrollUnlockTimer = null;
    let resizeRafId = null;

    function getHeaderHeight() {
      if (!header) return 0;
      return Math.ceil(header.getBoundingClientRect().height);
    }

    function updateHeaderOffset() {
      const offset = getHeaderHeight();
      document.documentElement.style.setProperty('--eo-header-offset', offset + 'px');
      return offset;
    }

    window.addEventListener('resize', function () {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(updateHeaderOffset);
    });

    // Language option label update
    if (langBtn && langMenu) {
      langMenu.querySelectorAll('[data-lang]').forEach(function (option) {
        option.addEventListener('click', function () {
          const selected = option.getAttribute('data-lang');
          const label = langBtn.querySelector('.figma-lang-current');
          if (label && selected) {
            label.textContent = selected === 'en' ? 'EN' : 'বাংলা';
          }
          langMenu.querySelectorAll('[data-lang]').forEach(function (el) {
            const isActive = el === option;
            el.classList.toggle('active', isActive);
            el.setAttribute('aria-selected', String(isActive));
          });
        });
      });
    }

    // --- Active Nav Helpers ---
    function setActiveSectionNav(sectionId) {
      if (!sectionId) return;
      sectionNavLinks.forEach(function (link) {
        const isMatch = link.getAttribute('data-section-target') === sectionId;
        link.classList.toggle('active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function releaseScrollLock() {
      programmaticScrollLock = false;
      if (scrollUnlockTimer) {
        clearTimeout(scrollUnlockTimer);
        scrollUnlockTimer = null;
      }
    }

    // --- Smooth Scroll with Sticky Header Offset ---
    function scrollToSection(sectionId, options) {
      const opts = options || {};
      const target = document.getElementById(sectionId);
      if (!target) return false;

      const headerOffset = updateHeaderOffset();
      const targetTop = sectionId === 'home'
        ? 0
        : Math.max(0, Math.round(window.scrollY + target.getBoundingClientRect().top - headerOffset));

      const behavior = reducedMotionQuery.matches
        ? 'auto'
        : (opts.behavior || 'smooth');

      programmaticScrollLock = true;
      if (scrollUnlockTimer) clearTimeout(scrollUnlockTimer);
      scrollUnlockTimer = setTimeout(releaseScrollLock, behavior === 'auto' ? 80 : 900);

      setActiveSectionNav(sectionId);

      if (opts.updateHash) {
        const nextHash = '#' + sectionId;
        if (window.location.hash !== nextHash) {
          history.pushState(null, '', nextHash);
        }
      }

      window.scrollTo({
        top: targetTop,
        behavior: behavior
      });

      return true;
    }

    if ('onscrollend' in window) {
      window.addEventListener('scrollend', releaseScrollLock, { passive: true });
    }
    window.addEventListener('wheel', releaseScrollLock, { passive: true });
    window.addEventListener('touchstart', releaseScrollLock, { passive: true });

    updateHeaderOffset();

    // --- Navigation Click Handling ---
    sectionNavLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        const targetId = link.getAttribute('data-section-target');
        if (!targetId) return;

        if (isHomepage) {
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            e.preventDefault();
            scrollToSection(targetId, { updateHash: true, behavior: 'smooth' });
          }
        }
      });
    });

    // Brand logo on homepage scrolls smoothly to top
    const brandLink = document.querySelector('.navbar-brand[href="/"]');
    if (brandLink && isHomepage) {
      brandLink.addEventListener('click', function (e) {
        e.preventDefault();
        scrollToSection('home', { updateHash: true, behavior: 'smooth' });
      });
    }

    // --- Homepage Initial Hash, Refresh & Back/Forward Support ---
    if (isHomepage) {
      function handleCurrentHash(behavior) {
        const rawHash = window.location.hash ? window.location.hash.slice(1) : '';
        if (rawHash && document.getElementById(rawHash)) {
          scrollToSection(rawHash, { updateHash: false, behavior: behavior });
        } else if (!rawHash) {
          setActiveSectionNav('home');
        }
      }

      if (window.location.hash) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            handleCurrentHash('smooth');
          });
        });
      } else {
        setActiveSectionNav('home');
      }

      window.addEventListener('hashchange', function () {
        handleCurrentHash('smooth');
      });

      window.addEventListener('popstate', function () {
        if (window.location.hash) {
          handleCurrentHash('smooth');
        } else {
          scrollToSection('home', { updateHash: false, behavior: 'smooth' });
        }
      });

      // --- Scrollspy via IntersectionObserver ---
      const sectionVisibility = new Map();

      function pickActiveSectionFromScroll() {
        if (programmaticScrollLock) return;

        if (window.scrollY <= 40) {
          setActiveSectionNav('home');
          return;
        }

        const headerOffset = getHeaderHeight();
        const atBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 24);
        if (atBottom) {
          const lastSection = trackedSections[trackedSections.length - 1];
          if (lastSection) setActiveSectionNav(lastSection.id);
          return;
        }

        let bestId = null;
        let bestScore = Infinity;

        trackedSections.forEach(function (section) {
          const ratio = sectionVisibility.get(section.id) || 0;
          if (ratio <= 0) return;
          const rect = section.getBoundingClientRect();
          const distanceFromHeader = Math.abs(rect.top - headerOffset);
          if (distanceFromHeader < bestScore) {
            bestScore = distanceFromHeader;
            bestId = section.id;
          }
        });

        if (bestId) {
          setActiveSectionNav(bestId);
        }
      }

      if ('IntersectionObserver' in window) {
        const headerOffset = getHeaderHeight();
        const observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            sectionVisibility.set(
              entry.target.id,
              entry.isIntersecting ? entry.intersectionRatio : 0
            );
          });
          pickActiveSectionFromScroll();
        }, {
          rootMargin: '-' + (headerOffset + 16) + 'px 0px -35% 0px',
          threshold: [0, 0.1, 0.25, 0.5, 0.75]
        });

        trackedSections.forEach(function (section) {
          observer.observe(section);
        });
      }
    }

    // --- Carousel Controls Initialization ---
    document.querySelectorAll('[data-carousel-prev]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const carouselId = btn.getAttribute('data-carousel-prev');
        const track = document.querySelector('[data-carousel-track="' + carouselId + '"]');
        if (track) {
          track.scrollBy({ left: -360, behavior: 'smooth' });
        }
      });
    });

    document.querySelectorAll('[data-carousel-next]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const carouselId = btn.getAttribute('data-carousel-next');
        const track = document.querySelector('[data-carousel-track="' + carouselId + '"]');
        if (track) {
          track.scrollBy({ left: 360, behavior: 'smooth' });
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
})();
