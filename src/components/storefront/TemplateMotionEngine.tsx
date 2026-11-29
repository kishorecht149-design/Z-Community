'use client';

import { useEffect } from 'react';

export function TemplateMotionEngine() {
  useEffect(() => {
    const live =
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
      typeof CSS !== 'undefined' &&
      CSS.supports('animation-timeline: view()');

    if (live) {
      document.documentElement.setAttribute('data-8b-live', '');
    }

    // 1. Navigation scroll hide/solid + full-screen menu toggle
    const nav = document.getElementById('nav');
    const toggle = nav?.querySelector('.nav-toggle') as HTMLButtonElement | null;
    const closeBtn = nav?.querySelector('.nav-close') as HTMLButtonElement | null;
    const menu = document.getElementById('menu') as HTMLElement | null;

    let lastY = window.scrollY;
    let travel = 0;
    let ticking = false;

    const updateNav = () => {
      ticking = false;
      if (!nav || !menu) return;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      nav.toggleAttribute('data-solid', y > window.innerHeight * 0.85);
      if (!menu.hidden) return;
      if (y < 120) {
        nav.removeAttribute('data-hidden');
        travel = 0;
        return;
      }
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (travel > 24) nav.setAttribute('data-hidden', '');
      else if (travel < -12) nav.removeAttribute('data-hidden');
    };

    const onScrollNav = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateNav);
      }
    };
    window.addEventListener('scroll', onScrollNav, { passive: true });
    updateNav();

    const openMenu = () => {
      if (!nav || !menu || !toggle || !closeBtn) return;
      nav.removeAttribute('data-hidden');
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    };
    const closeMenu = (focusToggle = true) => {
      if (!menu || !toggle) return;
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (focusToggle) toggle.focus();
    };
    const onMenuClick = (e: Event) => {
      if ((e.target as HTMLElement).closest('a')) closeMenu(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menu && !menu.hidden) closeMenu();
    };

    toggle?.addEventListener('click', openMenu);
    closeBtn?.addEventListener('click', () => closeMenu());
    menu?.addEventListener('click', onMenuClick);
    document.addEventListener('keydown', onKeyDown);

    // 2. Motion-kit numbering & scene measurements
    if (!live) {
      return () => {
        window.removeEventListener('scroll', onScrollNav);
        toggle?.removeEventListener('click', openMenu);
        menu?.removeEventListener('click', onMenuClick);
        document.removeEventListener('keydown', onKeyDown);
      };
    }

    const numberItems = () => {
      document.querySelectorAll('[data-8b-items]').forEach((group) => {
        const sel = group.getAttribute('data-8b-items');
        if (!sel) return;
        try {
          const items = [...group.querySelectorAll(sel)] as HTMLElement[];
          items.forEach((item, index) => {
            item.style.setProperty('--i', String(index));
            item.style.setProperty('--n', String(items.length));
          });
        } catch {
          // ignore invalid selector
        }
      });
    };

    const measureScenes = () => {
      numberItems();

      // scene:opening
      const opRow = document.querySelector('#opening .op-strips') as HTMLElement | null;
      if (opRow) {
        const strips = [...opRow.querySelectorAll('.op-strip')] as HTMLElement[];
        strips.forEach((strip) => {
          strip.style.setProperty(
            '--opening-strip-x',
            `${opRow.offsetWidth / 2 - (strip.offsetLeft + strip.offsetWidth / 2)}px`
          );
        });
      }

      // scene:origins
      const orSection = document.getElementById('origins');
      const orStage = orSection?.querySelector('.or-stage') as HTMLElement | null;
      const orPhoto = orSection?.querySelector('.or-tile--c .or-photo') as HTMLElement | null;
      if (orSection && orStage && orPhoto) {
        const others = [...orSection.querySelectorAll('.or-tile:not(.or-tile--c)')] as HTMLElement[];
        const centre = (el: HTMLElement) => {
          let x = el.offsetWidth / 2;
          let y = el.offsetHeight / 2;
          let node: HTMLElement | null = el;
          while (node && node !== orStage) {
            x += node.offsetLeft;
            y += node.offsetTop;
            node = node.offsetParent as HTMLElement | null;
          }
          return { x, y };
        };
        const width = orStage.clientWidth;
        const height = orStage.clientHeight;
        const own = centre(orPhoto);
        orPhoto.style.setProperty('--origins-x', `${width / 2 - own.x}px`);
        orPhoto.style.setProperty('--origins-y', `${height / 2 - own.y}px`);
        orPhoto.style.setProperty(
          '--origins-scale',
          String(Math.max(width / (orPhoto.offsetWidth || 1), height / (orPhoto.offsetHeight || 1)) * 1.04)
        );
        const reach = Math.hypot(width, height) * 0.62;
        others.forEach((tile) => {
          const { x, y } = centre(tile);
          const dx = x - width / 2;
          const dy = y - height / 2;
          const len = Math.hypot(dx, dy) || 1;
          tile.style.setProperty('--origins-x', `${(dx / len) * reach}px`);
          tile.style.setProperty('--origins-y', `${(dy / len) * reach}px`);
        });
      }

      // scene:cabinet
      const cbSection = document.getElementById('cabinet');
      const cbTitle = cbSection?.querySelector('.cb-title') as HTMLElement | null;
      const cbWords = cbSection?.querySelectorAll('.cb-word');
      const cbDeck = cbSection?.querySelector('.cb-deck') as HTMLElement | null;
      if (cbSection && cbTitle && cbWords && cbWords.length >= 2 && cbDeck) {
        const first = cbWords[0] as HTMLElement;
        const second = cbWords[1] as HTMLElement;
        const cards = [...cbSection.querySelectorAll('.cb-card')] as HTMLElement[];
        const gap = parseFloat(getComputedStyle(cbTitle).fontSize) * 0.24;
        const closed = (cbTitle.clientWidth - first.offsetWidth - gap - second.offsetWidth) / 2;
        first.style.setProperty('--cabinet-x', `${closed - first.offsetLeft}px`);
        second.style.setProperty('--cabinet-x', `${closed + first.offsetWidth + gap - second.offsetLeft}px`);
        cards.forEach((card) => {
          card.style.setProperty(
            '--cabinet-x',
            `${cbDeck.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2)}px`
          );
          card.style.setProperty(
            '--cabinet-y',
            `${cbDeck.clientHeight / 2 - (card.offsetTop + card.offsetHeight / 2)}px`
          );
        });
      }
    };

    // 3. Motion reveal observer (is-in)
    const revealEls = [...document.querySelectorAll('[data-8b-motion]')] as HTMLElement[];
    const checkReveal = () => {
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const enterAttr = parseFloat(el.getAttribute('data-8b-enter') || '88');
        const threshold = enterAttr >= 0 && enterAttr <= 100 ? enterAttr / 100 : 0.88;
        if (rect.top <= window.innerHeight * threshold) {
          el.classList.add('is-in');
        }
      });
    };

    measureScenes();
    checkReveal();
    const ro = new ResizeObserver(measureScenes);
    ro.observe(document.body);
    window.addEventListener('scroll', checkReveal, { passive: true });
    document.fonts?.ready.then(measureScenes);

    return () => {
      document.documentElement.removeAttribute('data-8b-live');
      ro.disconnect();
      window.removeEventListener('scroll', onScrollNav);
      window.removeEventListener('scroll', checkReveal);
      toggle?.removeEventListener('click', openMenu);
      menu?.removeEventListener('click', onMenuClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return null;
}
