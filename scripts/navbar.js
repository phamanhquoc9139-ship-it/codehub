/* ============================================================================
   HỌC VIỆN CODEHUB — HOMEPAGE NAVBAR INTERACTION CONTROLLER (scripts/navbar.js)
   Supports: Hover (desktop), Click, Touch, Keyboard (Enter/Space/Arrows/Esc),
   Outside-click auto-close, Hamburger drawer + Accordions, Visit counter sync
   ============================================================================ */
(function () {
  'use strict';

  function initCodeHubNavbar() {
    const nav = document.getElementById('codehub-main-nav');
    if (!nav) return;

    const dropdownItems = Array.from(nav.querySelectorAll('.ch-nav-item.has-dropdown'));
    const hamburgerBtn = document.getElementById('ch-hamburger-btn');
    const mobileDrawer = document.getElementById('ch-mobile-drawer');
    const mobileBackdrop = document.getElementById('ch-mobile-backdrop');
    const iconOpen = document.getElementById('ch-hamburger-open');
    const iconClose = document.getElementById('ch-hamburger-close');
    const mobileAccordions = mobileDrawer ? Array.from(mobileDrawer.querySelectorAll('.ch-mobile-acc')) : [];
    const hoverTimers = new WeakMap();
    const openSource = new WeakMap(); // 'hover' | 'click' | 'keyboard'

    const isHoverPointer = () => window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    function closeDropdown(item, returnFocus) {
      if (!item) return;
      const trigger = item.querySelector('.ch-dropdown-trigger');
      item.classList.remove('is-open');
      openSource.delete(item);
      if (trigger) {
        trigger.setAttribute('aria-expanded', 'false');
        if (returnFocus) trigger.focus();
      }
    }

    function closeAllDropdowns(exceptItem) {
      dropdownItems.forEach((item) => {
        if (item !== exceptItem) closeDropdown(item, false);
      });
    }

    function openDropdown(item, focusMode, source) {
      if (!item) return;
      closeAllDropdowns(item);
      const trigger = item.querySelector('.ch-dropdown-trigger');
      item.classList.add('is-open');
      openSource.set(item, source || 'click');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
      if (focusMode) {
        const menuLinks = item.querySelectorAll('.ch-dropdown-link');
        const target = focusMode === 'last' ? menuLinks[menuLinks.length - 1] : menuLinks[0];
        if (target) {
          // Force layout flush so visibility:visible is active before focusing
          void item.offsetHeight;
          target.focus();
          requestAnimationFrame(() => target.focus());
        }
      }
    }

    // Bind each desktop dropdown (Hover + Click + Touch + Keyboard)
    dropdownItems.forEach((item) => {
      const trigger = item.querySelector('.ch-dropdown-trigger');
      const menu = item.querySelector('.ch-dropdown-menu');
      if (!trigger || !menu) return;

      const links = Array.from(menu.querySelectorAll('.ch-dropdown-link'));

      // Desktop hover open/close with gentle exit grace period
      item.addEventListener('mouseenter', () => {
        if (!isHoverPointer()) return;
        clearTimeout(hoverTimers.get(item));
        if (!item.classList.contains('is-open')) {
          openDropdown(item, false, 'hover');
        }
      });

      item.addEventListener('mouseleave', () => {
        if (!isHoverPointer()) return;
        // If user explicitly pinned via click, keep open until outside click/Escape/second click
        if (openSource.get(item) === 'click') return;
        const t = setTimeout(() => closeDropdown(item, false), 150);
        hoverTimers.set(item, t);
      });

      // Click / Touch toggle (hover-opened menu pins cleanly on first click instead of closing)
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        clearTimeout(hoverTimers.get(item));
        const isOpen = item.classList.contains('is-open');
        const src = openSource.get(item);
        if (isOpen && src === 'click') {
          closeDropdown(item, false);
        } else {
          openDropdown(item, false, 'click');
        }
      });

      // Trigger keyboard support
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          openDropdown(item, 'first', 'keyboard');
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          openDropdown(item, 'last', 'keyboard');
        } else if (e.key === 'Escape') {
          closeDropdown(item, true);
        }
      });

      // Inside-menu keyboard navigation (Arrows, Home, End, Escape)
      links.forEach((link, idx) => {
        link.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            links[(idx + 1) % links.length].focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            links[(idx - 1 + links.length) % links.length].focus();
          } else if (e.key === 'Home') {
            e.preventDefault();
            links[0].focus();
          } else if (e.key === 'End') {
            e.preventDefault();
            links[links.length - 1].focus();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            closeDropdown(item, true);
          }
        });
      });

      // Close when tabbing completely outside the dropdown item
      item.addEventListener('focusout', (e) => {
        if (!item.contains(e.relatedTarget)) {
          closeDropdown(item, false);
        }
      });
    });

    // Mobile / Tablet Hamburger Drawer
    function setMobileOpen(open) {
      if (!hamburgerBtn || !mobileDrawer || !mobileBackdrop) return;
      hamburgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileDrawer.classList.toggle('is-open', open);
      mobileBackdrop.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (iconOpen && iconClose) {
        iconOpen.style.display = open ? 'none' : 'block';
        iconClose.style.display = open ? 'block' : 'none';
      }
    }

    if (hamburgerBtn) {
      hamburgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextOpen = hamburgerBtn.getAttribute('aria-expanded') !== 'true';
        closeAllDropdowns(null);
        setMobileOpen(nextOpen);
      });
    }

    if (mobileBackdrop) {
      mobileBackdrop.addEventListener('click', () => setMobileOpen(false));
    }

    // Mobile Accordion Lab Groups
    mobileAccordions.forEach((acc) => {
      const btn = acc.querySelector('.ch-mobile-acc-btn');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const next = !acc.classList.contains('is-open');
        acc.classList.toggle('is-open', next);
        btn.setAttribute('aria-expanded', next ? 'true' : 'false');
      });
    });

    // Close mobile drawer when clicking any link inside it
    if (mobileDrawer) {
      mobileDrawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => setMobileOpen(false));
      });
    }

    // Outside click closes dropdowns & mobile drawer
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target)) closeAllDropdowns(null);
    });

    // Global Escape closes open menus
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllDropdowns(null);
        if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
          setMobileOpen(false);
          if (hamburgerBtn) hamburgerBtn.focus();
        }
      }
    });

    // Auto-close mobile drawer if window resizes to desktop width
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1140) setMobileOpen(false);
    });

    // Keep mobile drawer visit count mirror synchronized with real #visit-count
    const mainVisit = document.getElementById('visit-count');
    const mobileVisit = document.getElementById('visit-count-mobile');
    if (mainVisit && mobileVisit) {
      const syncVisit = () => { mobileVisit.textContent = mainVisit.textContent; };
      syncVisit();
      if (typeof MutationObserver !== 'undefined') {
        new MutationObserver(syncVisit).observe(mainVisit, { childList: true, characterData: true, subtree: true });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCodeHubNavbar);
  } else {
    initCodeHubNavbar();
  }
})();
