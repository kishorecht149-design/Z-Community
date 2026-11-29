'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { KINETIC_HOME_HTML } from './kineticHomeHtml';
import { Hero3DCanvas } from './Hero3DCanvas';
import { GlbModelViewer } from '@/components/three/GlbModelViewer';

interface MotionKit {
  live: boolean;
  box: (element: Element) => { x: number; y: number; w: number; h: number };
  set: (element: Element, vars: Record<string, string | number>) => void;
  measure: (fn: () => void) => void;
  scene: (id: string, fn: () => void) => void;
  track: (
    element: Element,
    start: string,
    end: string,
    fn: (progress: number) => void
  ) => void;
  wheel?: {
    stop: () => void;
    start: () => void;
  };
}

declare global {
  interface Window {
    motionKit?: MotionKit;
    motionReady?: Promise<void>;
  }
}

interface SlotEntry {
  el: HTMLElement;
  glb: string;
  title: string;
  visible: boolean;
}

export function KineticHomepage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [heroMount, setHeroMount] = useState<HTMLElement | null>(null);
  const [slots, setSlots] = useState<SlotEntry[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanups: Array<() => void> = [];

    // Mount Hero 3D Canvas portal
    const heroEl = root.querySelector('#hero-3d-root') as HTMLElement | null;
    setHeroMount(heroEl);

    // Observe all .z-3d-slot elements for viewport-managed 3D rendering
    const slotEls = [...root.querySelectorAll('.z-3d-slot')] as HTMLElement[];
    const initialSlots: SlotEntry[] = slotEls.map((el) => ({
      el,
      glb: el.getAttribute('data-glb') || '',
      title: el.getAttribute('data-title') || '3D Component',
      visible: false,
    }));
    setSlots(initialSlots);

    if (slotEls.length > 0) {
      const slotObs = new IntersectionObserver(
        (entries) => {
          setSlots((prev) =>
            prev.map((s) => {
              const hit = entries.find((e) => e.target === s.el);
              return hit ? { ...s, visible: hit.isIntersecting } : s;
            })
          );
        },
        { rootMargin: '120px 0px' }
      );
      slotEls.forEach((el) => slotObs.observe(el));
      cleanups.push(() => slotObs.disconnect());
    }

    // Delegated Next.js client-side navigation for internal routes
    const handleRouteClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        anchor.hasAttribute('target')
      ) {
        return;
      }
      if (href.startsWith('/')) {
        e.preventDefault();
        router.push(href);
      }
    };
    root.addEventListener('click', handleRouteClick);
    cleanups.push(() => root.removeEventListener('click', handleRouteClick));

    // motion-gate
    const live =
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
      typeof CSS !== 'undefined' &&
      CSS.supports('animation-timeline: view()');

    if (live) {
      document.documentElement.setAttribute('data-8b-live', '');
      cleanups.push(() => {
        document.documentElement.removeAttribute('data-8b-live');
      });
    }

    // motion-kit
    const measures = new Set<() => void>();
    let queuedRemeasure = false;

    const runSafe = (fn: () => void) => {
      try {
        fn();
      } catch (error) {
        console.error('[motion-kit] measure failed', error);
      }
    };

    const realign = () => {
      document.getAnimations().forEach((animation) => {
        if (
          animation.timeline &&
          animation.timeline !== document.timeline &&
          animation.playState === 'running'
        ) {
          animation.pause();
          animation.play();
        }
      });
    };

    const remeasure = () => {
      if (queuedRemeasure) return;
      queuedRemeasure = true;
      requestAnimationFrame(() => {
        queuedRemeasure = false;
        measures.forEach(runSafe);
        realign();
      });
    };

    const kit: MotionKit = {
      live,
      box(element: Element) {
        if (!(element instanceof HTMLElement)) {
          const r = element.getBoundingClientRect();
          return {
            x: r.left + window.scrollX,
            y: r.top + window.scrollY,
            w: r.width,
            h: r.height,
          };
        }
        let x = 0;
        let y = 0;
        let node: HTMLElement | null = element;
        while (node) {
          x += node.offsetLeft;
          y += node.offsetTop;
          node = node.offsetParent as HTMLElement | null;
        }
        return { x, y, w: element.offsetWidth, h: element.offsetHeight };
      },
      set(element: Element, vars: Record<string, string | number>) {
        if (element instanceof HTMLElement || element instanceof SVGElement) {
          for (const [name, value] of Object.entries(vars)) {
            element.style.setProperty(name, String(value));
          }
        }
      },
      measure(fn: () => void) {
        if (!live) return;
        measures.add(fn);
        runSafe(fn);
      },
      scene(id: string, fn: () => void) {
        if (!live) return;
        try {
          fn();
        } catch (error) {
          console.error(`[motion-kit] scene ${id} failed; its section stays static`, error);
        }
      },
      track() {},
    };

    window.motionKit = kit;
    cleanups.push(() => {
      delete window.motionKit;
      delete window.motionReady;
    });

    if (live) {
      const numberItems = () => {
        root.querySelectorAll('[data-8b-items]').forEach((group) => {
          const selector = group.getAttribute('data-8b-items');
          if (!selector) return;
          let items: Element[];
          try {
            items = [...group.querySelectorAll(selector)];
          } catch {
            return;
          }
          items.forEach((item, index) => {
            if (item instanceof HTMLElement || item instanceof SVGElement) {
              item.style.setProperty('--i', String(index));
              item.style.setProperty('--n', String(items.length));
            }
          });
        });
      };

      numberItems();
      measures.add(numberItems);
      requestAnimationFrame(realign);

      const resizeObs = new ResizeObserver(remeasure);
      resizeObs.observe(document.body);
      cleanups.push(() => resizeObs.disconnect());

      document.fonts?.ready.then(remeasure);
      window.addEventListener('load', remeasure);
      cleanups.push(() => window.removeEventListener('load', remeasure));

      window.motionReady = (document.fonts?.ready ?? Promise.resolve()).then(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
          )
      );

      // Smooth wheel scroll
      if (window.matchMedia('(pointer: fine)').matches) {
        let target = window.scrollY;
        let current = window.scrollY;
        let last = 0;
        let running = false;
        let paused = false;
        let rafId = 0;

        const hasInnerScroll = (node: EventTarget | null, dy: number) => {
          let el = node instanceof Element ? node : null;
          for (
            ;
            el && el !== document.body && el !== document.documentElement;
            el = el.parentElement
          ) {
            if (
              !/(auto|scroll)/.test(getComputedStyle(el).overflowY) ||
              el.scrollHeight <= el.clientHeight
            ) {
              continue;
            }
            if (
              dy > 0
                ? el.scrollTop + el.clientHeight < el.scrollHeight - 1
                : el.scrollTop > 0
            ) {
              return true;
            }
          }
          return false;
        };

        const step = (now: number) => {
          current +=
            (target - current) *
            (1 - Math.exp(-5.3 * Math.min(0.05, (now - last) / 1000)));
          last = now;
          if (Math.abs(target - current) < 0.5) current = target;
          window.scrollTo({ top: current, behavior: 'instant' as ScrollBehavior });
          if (current !== target) {
            rafId = requestAnimationFrame(step);
          } else {
            running = false;
          }
        };

        const onWheel = (event: WheelEvent) => {
          if (
            paused ||
            event.ctrlKey ||
            Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
            hasInnerScroll(event.target, event.deltaY)
          ) {
            return;
          }
          event.preventDefault();
          if (!running) target = current = window.scrollY;
          const unit =
            event.deltaMode === 1
              ? 40
              : event.deltaMode === 2
              ? window.innerHeight
              : 1;
          target = Math.max(
            0,
            Math.min(
              document.documentElement.scrollHeight - window.innerHeight,
              target + event.deltaY * unit * 0.95
            )
          );
          if (!running) {
            running = true;
            last = performance.now();
            rafId = requestAnimationFrame(step);
          }
        };

        window.addEventListener('wheel', onWheel, { passive: false });
        kit.wheel = {
          stop() {
            paused = true;
          },
          start() {
            paused = false;
          },
        };
        cleanups.push(() => {
          window.removeEventListener('wheel', onWheel);
          if (rafId) cancelAnimationFrame(rafId);
        });
      }

      // [data-8b-motion] reveal
      const getEnterAt = (element: Element) => {
        const own = /^(\d{1,3}(?:\.\d+)?)%$/.exec(
          (element.getAttribute('data-8b-enter') || '').trim()
        );
        return own && +own[1] <= 100 ? +own[1] / 100 : 0.88;
      };
      let pending = [...root.querySelectorAll('[data-8b-motion]')].map(
        (element) => ({
          element,
          y: 0,
          at: getEnterAt(element),
        })
      );
      let queuedCheck = false;
      const checkReveal = () => {
        queuedCheck = false;
        pending = pending.filter((item) => {
          if (item.y > window.scrollY + window.innerHeight * item.at) return true;
          item.element.classList.add('is-in');
          return false;
        });
      };
      const queueReveal = () => {
        if (!queuedCheck) {
          queuedCheck = true;
          requestAnimationFrame(checkReveal);
        }
      };
      kit.measure(() => {
        pending.forEach((item) => {
          item.y = kit.box(item.element).y;
        });
        queueReveal();
      });
      window.addEventListener('scroll', queueReveal, { passive: true });
      cleanups.push(() => window.removeEventListener('scroll', queueReveal));

      // Pause offscreen infinite animations
      if (typeof CSSStyleSheet !== 'undefined' && 'adoptedStyleSheets' in document) {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(
          '[data-8b-off],[data-8b-off]::before,[data-8b-off]::after{animation-play-state:paused!important}'
        );
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
        cleanups.push(() => {
          document.adoptedStyleSheets = document.adoptedStyleSheets.filter(
            (s) => s !== sheet
          );
        });
      }
      const offWatch = new IntersectionObserver((entries) =>
        entries.forEach((entry) =>
          entry.target.toggleAttribute('data-8b-off', !entry.isIntersecting)
        )
      );
      const watched = new WeakSet<Element>();
      const scanAnimations = () =>
        document.getAnimations().forEach((animation) => {
          const effect = animation.effect;
          if (!(effect instanceof KeyframeEffect)) return;
          const element = effect.target;
          if (
            !element ||
            watched.has(element) ||
            effect.getTiming().iterations !== Infinity ||
            animation.timeline !== document.timeline
          ) {
            return;
          }
          watched.add(element);
          offWatch.observe(element);
        });
      scanAnimations();
      window.addEventListener('load', scanAnimations);
      document.addEventListener('animationstart', scanAnimations, true);
      cleanups.push(() => {
        offWatch.disconnect();
        window.removeEventListener('load', scanAnimations);
        document.removeEventListener('animationstart', scanAnimations, true);
      });

      // kit.track
      const named: Record<string, number> = { top: 0, center: 0.5, bottom: 1 };
      const point = (text: string) =>
        text
          .trim()
          .split(/\s+/)
          .map((word) => named[word] ?? parseFloat(word) / 100);
      kit.track = (element, start, end, fn) => {
        const [s0, v0] = point(start);
        const [s1, v1] = point(end);
        let queuedTrack = false;
        const runTrack = () => {
          queuedTrack = false;
          const box = element.getBoundingClientRect();
          const vh = window.innerHeight;
          const d0 = box.top + box.height * s0 - vh * v0;
          const d1 = box.top + box.height * s1 - vh * v1;
          fn(
            d1 === d0
              ? d0 <= 0
                ? 1
                : 0
              : Math.min(1, Math.max(0, -d0 / (d1 - d0)))
          );
        };
        const onScrollTrack = () => {
          if (!queuedTrack) {
            queuedTrack = true;
            requestAnimationFrame(runTrack);
          }
        };
        window.addEventListener('scroll', onScrollTrack, { passive: true });
        cleanups.push(() => window.removeEventListener('scroll', onScrollTrack));
        kit.measure(runTrack);
      };
    } else {
      window.motionReady = Promise.resolve();
    }

    // section-script:nav
    const nav = root.querySelector('#nav') as HTMLElement | null;
    const menu = root.querySelector('#menu') as HTMLElement | null;
    const openBtn = nav?.querySelector('.nav__menu') as HTMLButtonElement | null;
    const closeBtn = menu?.querySelector('.menu__close') as HTMLButtonElement | null;

    if (nav && menu && openBtn && closeBtn) {
      let lastScroll = window.scrollY;
      const onNavScroll = () => {
        const y = window.scrollY;
        if (y > lastScroll + 2 && y > 120) nav.classList.add('is-hidden');
        else if (y < lastScroll - 2) nav.classList.remove('is-hidden');
        lastScroll = y;
      };
      const onFocusIn = () => nav.classList.remove('is-hidden');
      const setMenu = (state: boolean) => {
        menu.hidden = !state;
        openBtn.setAttribute('aria-expanded', String(state));
        if (state) {
          kit.wheel?.stop();
          closeBtn.focus();
        } else {
          kit.wheel?.start();
          openBtn.focus();
        }
      };
      const onOpen = () => setMenu(true);
      const onClose = () => setMenu(false);
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setMenu(false);
      };
      const onMenuLink = () => {
        menu.hidden = true;
        openBtn.setAttribute('aria-expanded', 'false');
        kit.wheel?.start();
      };

      window.addEventListener('scroll', onNavScroll, { passive: true });
      nav.addEventListener('focusin', onFocusIn);
      openBtn.addEventListener('click', onOpen);
      closeBtn.addEventListener('click', onClose);
      menu.addEventListener('keydown', onKeyDown);
      const menuLinks = menu.querySelectorAll('a');
      menuLinks.forEach((link) => link.addEventListener('click', onMenuLink));

      cleanups.push(() => {
        window.removeEventListener('scroll', onNavScroll);
        nav.removeEventListener('focusin', onFocusIn);
        openBtn.removeEventListener('click', onOpen);
        closeBtn.removeEventListener('click', onClose);
        menu.removeEventListener('keydown', onKeyDown);
        menuLinks.forEach((link) =>
          link.removeEventListener('click', onMenuLink)
        );
      });
    }

    // section-script:opening
    const openingSection = root.querySelector('#opening');
    const opFirst = openingSection?.querySelector('.op__s1');
    if (openingSection && opFirst) {
      const obs = new IntersectionObserver(([entry]) =>
        openingSection.classList.toggle('is-offscreen', !entry.isIntersecting)
      );
      obs.observe(opFirst);
      cleanups.push(() => obs.disconnect());
    }

    // section-script:contact
    const contactForm = root.querySelector('#contact .ct__form') as HTMLFormElement | null;
    const contactDone = contactForm?.querySelector('.ct__done') as HTMLElement | null;
    if (contactForm && contactDone) {
      const onSubmit = (event: Event) => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;
        contactDone.hidden = false;
        contactForm.reset();
      };
      contactForm.addEventListener('submit', onSubmit);
      cleanups.push(() => contactForm.removeEventListener('submit', onSubmit));
    }

    // scene-script:opening
    kit.scene('opening', () => {
      const section = root.querySelector('#opening') as HTMLElement | null;
      const second = section?.querySelector('.op__s2') as HTMLElement | null;
      const sky = section?.querySelector('.op__sky') as HTMLElement | null;
      const frame =
        (section?.querySelector('.opening__stage') as HTMLElement | null) ||
        (section?.querySelector('.op__frame') as HTMLElement | null);
      if (!section || !second || !sky || !frame) return;
      kit.measure(() =>
        kit.set(section, {
          '--opening-t': second.offsetHeight / 1.05 + 'px',
          '--opening-travel':
            second.offsetTop +
            sky.offsetHeight -
            frame.offsetTop +
            window.innerHeight * 0.55 +
            'px',
        })
      );
    });

    // scene-script:arc
    kit.scene('arc', () => {
      const section = root.querySelector('#arc') as HTMLElement | null;
      const graph = section?.querySelector('.arc__graph') as HTMLElement | null;
      const path = section?.querySelector('.arc__line') as SVGPathElement | null;
      const sun = section?.querySelector('.arc__sun') as HTMLElement | null;
      if (!section || !graph || !path || !sun) return;
      const phases = [...section.querySelectorAll('.arc__phase')];
      const starts = [0, 0.2, 0.5, 0.8];
      const length = path.getTotalLength();
      const first = path.getPointAtLength(0);
      const across = path.ownerSVGElement?.viewBox.baseVal.width || 1000;
      section.setAttribute('data-arc', '');
      kit.set(path, { 'stroke-dasharray': length });
      kit.track(section, 'top top', 'top -150%', (progress) => {
        const point = path.getPointAtLength(progress * length);
        const unit = graph.offsetWidth / across;
        kit.set(path, { 'stroke-dashoffset': length * (1 - progress) });
        kit.set(sun, {
          translate:
            (point.x - first.x) * unit +
            'px ' +
            (point.y - first.y) * unit +
            'px',
        });
        const held =
          Math.round(progress * window.innerHeight * 1.5) /
          (window.innerHeight * 1.5);
        phases.forEach((phase, index) =>
          phase.classList.toggle(
            'is-on',
            held >= starts[index] &&
              (index === phases.length - 1 || held < starts[index + 1])
          )
        );
      });
    });

    // scene-script:coaches
    kit.scene('coaches', () => {
      const section = root.querySelector('#coaches') as HTMLElement | null;
      const stage = section?.querySelector('.co__stage') as HTMLElement | null;
      const track = section?.querySelector('.co__track') as HTMLElement | null;
      if (!section || !stage || !track) return;
      const cards = [...section.querySelectorAll('.co__card')] as HTMLElement[];
      if (cards.length === 0) return;
      kit.measure(() => {
        const last = cards[cards.length - 1];
        const left = (card: Element) => kit.box(card).x;
        const width = left(last) - left(track) + last.offsetWidth * 1.162;
        const room =
          stage.clientWidth -
          parseFloat(getComputedStyle(stage).paddingLeft) * 2;
        kit.set(section, {
          '--coaches-distance': Math.max(0, width - room) + 'px',
        });
        cards.forEach((card) => {
          const from = left(card) - window.innerWidth;
          const to = left(card) - window.innerWidth * 0.68;
          kit.set(card, {
            '--coaches-from': Math.max(0, from) + 'px',
            '--coaches-to': Math.max(1, to) + 'px',
            '--coaches-left': Math.min(1, Math.max(0, to / (to - from))),
          });
        });
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [router]);

  return (
    <>
      <div
        ref={rootRef}
        className="kinetic-root"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: KINETIC_HOME_HTML }}
      />
      {heroMount && createPortal(<Hero3DCanvas />, heroMount)}
      {slots.map(
        (slot, idx) =>
          slot.visible &&
          slot.glb &&
          createPortal(
            <GlbModelViewer
              key={`${slot.glb}-${idx}`}
              url={slot.glb}
              title={slot.title}
              compact
              className="!min-h-full"
            />,
            slot.el
          )
      )}
    </>
  );
}
