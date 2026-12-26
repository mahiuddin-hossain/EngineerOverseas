/**
 * Engineer Overseas - Admin Panel Client Interactions
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const sidebar = document.getElementById('adminSidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');

    // Sidebar Toggle Handler
    function openSidebar() {
      if (sidebar) sidebar.classList.add('open');
      if (sidebarOverlay) sidebarOverlay.classList.add('show');
    }

    function closeSidebar() {
      if (sidebar) sidebar.classList.remove('open');
      if (sidebarOverlay) sidebarOverlay.classList.remove('show');
    }

    if (sidebarToggle) sidebarToggle.addEventListener('click', openSidebar);
    if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeSidebar);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

    // Close mobile sidebar when clicking a nav link on mobile
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function () {
        if (window.innerWidth < 992) {
          closeSidebar();
        }
      });
    });

    // User Profile Dropdown Toggle
    if (userMenuBtn && userDropdown) {
      userMenuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isShow = userDropdown.classList.contains('show');
        userDropdown.classList.toggle('show');
        userMenuBtn.setAttribute('aria-expanded', !isShow);
      });

      document.addEventListener('click', function () {
        if (userDropdown.classList.contains('show')) {
          userDropdown.classList.remove('show');
          userMenuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Confirmation Modal Helper
    const modal = document.getElementById('adminConfirmModal');
    const cancelBtn = document.getElementById('modalCancelBtn');
    const confirmBtn = document.getElementById('modalConfirmBtn');

    if (modal && cancelBtn && confirmBtn) {
      let pendingForm = null;

      document.querySelectorAll('[data-confirm-delete]').forEach(btn => {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          pendingForm = this.closest('form');
          const title = this.getAttribute('data-confirm-title') || 'Are you sure?';
          const body = this.getAttribute('data-confirm-body') || 'This action cannot be undone.';
          document.getElementById('modalConfirmTitle').textContent = title;
          document.getElementById('modalConfirmBody').textContent = body;
          modal.style.display = 'flex';
        });
      });

      cancelBtn.addEventListener('click', function () {
        modal.style.display = 'none';
        pendingForm = null;
      });

      confirmBtn.addEventListener('click', function () {
        if (pendingForm) {
          pendingForm.submit();
        }
        modal.style.display = 'none';
      });
    }

    // Re-initialize Lucide Icons
    if (typeof window.renderLucideIcons === 'function') {
      window.renderLucideIcons();
    }
  });
})();
