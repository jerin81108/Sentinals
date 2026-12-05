import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initialize Lenis smooth scrolling and bind it cleanly to GSAP ScrollTrigger.
 * Returns null if the user prefers reduced motion (native instant scroll).
 *
 * @param {{ reducedMotion?: boolean }} options
 * @returns {{ lenis: Lenis | null, scrollTo: (target: HTMLElement | number) => void, destroy: () => void }}
 */
export function initLenis({ reducedMotion = false } = {}) {
  if (reducedMotion) {
    return {
      lenis: null,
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
