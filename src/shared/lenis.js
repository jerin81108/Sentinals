import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-page Lenis instance for the pitch deck, synchronized with GSAP ScrollTrigger.
 */
export function initDeckLenis({ reducedMotion = false } = {}) {
  if (reducedMotion) {
    return {
      lenis: null,
      pause() {},
      resume() {},
      scrollTo(target) {
        if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: 'auto' });
        } else if (target instanceof HTMLElement) {
          target.scrollIntoView({ behavior: 'auto' });
        }
      },
      destroy() {},
    };
  }

  const lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    syncTouch: false,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    pause() {
      lenis.stop();
    },
    resume() {
      lenis.start();
    },
    scrollTo(target) {
      lenis.scrollTo(target, {
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    },
    destroy() {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    },
  };
}

/**
 * Scoped per-panel Lenis instance for scrollable simulator containers
 * (Silence Log, Help, Pitch). Never binds to the 3D canvas.
 */
export function createPanelLenis(wrapper, content, { reducedMotion = false } = {}) {
  if (!wrapper || !content || reducedMotion) {
    return {
      resize() {},
      pause() {},
      resume() {},
      scrollToTop() {
        if (wrapper) wrapper.scrollTop = 0;
      },
      destroy() {},
    };
  }

  const lenis = new Lenis({
    wrapper,
    content,
    lerp: 0.12,
    smoothWheel: true,
    syncTouch: false,
    eventsTarget: wrapper,
  });

  const onTick = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);

  return {
    resize: () => lenis.resize(),
    pause: () => lenis.stop(),
    resume: () => lenis.start(),
    scrollToTop: () => lenis.scrollTo(0, { immediate: true }),
    destroy() {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    },
  };
}
