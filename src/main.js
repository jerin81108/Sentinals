import './styles.css';
import { initLenis } from './lenis.js';
import { createSentinelScene } from './scene.js';
import { initAnimations, runPreloader } from './animations.js';

/**
 * Custom pointer dot + trailing ring + magnetic card tilt (max 4deg) + radial teal glow.
 */
function initPointerEffects(reducedMotion) {
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (isTouch || reducedMotion) return () => {};

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  const cards = document.querySelectorAll('.glow-card');
  const interactiveSelector = '.card, button, a';

  if (!dot || !ring) return () => {};

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let rafId = 0;

  const onMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    document.body.classList.add('has-cursor');
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

    const hovering = Boolean(e.target.closest(interactiveSelector));
    document.body.classList.toggle('cursor-hover', hovering);
  };

  const onLeave = () => {
    document.body.classList.remove('has-cursor', 'cursor-hover');
  };

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    rafId = requestAnimationFrame(animateRing);
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('mouseleave', onLeave);
  animateRing();

  const cardCleanups = [];
  cards.forEach((card) => {
    const onCardMove = (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 8; // max +-4deg
      const ry = (px - 0.5) * 8; // max +-4deg

      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      card.style.setProperty('--glow-opacity', '1');
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };

    const onCardLeave = () => {
      card.style.setProperty('--glow-opacity', '0');
      card.style.transform = '';
    };

    card.addEventListener('pointermove', onCardMove);
    card.addEventListener('pointerleave', onCardLeave);
    cardCleanups.push(() => {
      card.removeEventListener('pointermove', onCardMove);
      card.removeEventListener('pointerleave', onCardLeave);
    });
  });

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('mouseleave', onLeave);
    cardCleanups.forEach((fn) => fn());
  };
}

/**
 * Wires Section 2's NARRATOR MODE / SENTINEL MODE micro-interaction to the UI and 3D scene.
 */
function initSilenceToggle(sceneCtrl) {
  const btnNarrator = document.getElementById('btn-narrator');
  const btnSentinel = document.getElementById('btn-sentinel');
  const modeFeed = document.getElementById('mode-feed');
  if (!btnNarrator || !btnSentinel || !modeFeed) return () => {};

  const setMode = (isNarrator) => {
    btnNarrator.classList.toggle('is-active', isNarrator);
    btnSentinel.classList.toggle('is-active', !isNarrator);
    btnNarrator.setAttribute('aria-pressed', String(isNarrator));
    btnSentinel.setAttribute('aria-pressed', String(!isNarrator));
    modeFeed.classList.toggle('is-narrator', isNarrator);
    sceneCtrl.setNarratorMode(isNarrator);
  };

  const onNarrator = () => setMode(true);
  const onSentinel = () => setMode(false);

  btnNarrator.addEventListener('click', onNarrator);
  btnSentinel.addEventListener('click', onSentinel);

  return () => {
    btnNarrator.removeEventListener('click', onNarrator);
    btnSentinel.removeEventListener('click', onSentinel);
  };
}

function bootstrap() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('bg-canvas');

  if (!reducedMotion) {
    document.body.classList.add('is-loading');
  }

  const lenisCtrl = initLenis({ reducedMotion });

  // Lazy-init the WebGL scene on next frame so the preloader paints immediately
  let sceneCtrl = {
    uniforms: { uNoise: { value: 0.9 }, uCalm: { value: 0.1 }, uHue: { value: 0 }, uProgress: { value: 0 } },
    cameraState: { x: 0, y: 0.6, z: 12.5, lookX: 0, lookY: 0, lookZ: -4 },
    setNarratorMode() {},
    dispose() {},
  };
  let animCtrl = null;
  let cleanupToggle = () => {};
  const cleanupPointer = initPointerEffects(reducedMotion);

  requestAnimationFrame(() => {
    if (canvas) {
      sceneCtrl = createSentinelScene(canvas, { reducedMotion });
    }
    animCtrl = initAnimations({ sceneCtrl, lenisCtrl, reducedMotion });
    cleanupToggle = initSilenceToggle(sceneCtrl);

    // Dot navigator clicks
    const dotButtons = document.querySelectorAll('.dot-btn');
    dotButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        animCtrl?.scrollToSection(idx);
      });
    });

    // Keyboard section navigation (ArrowUp/ArrowDown/PageUp/PageDown)
    const onKeyDown = (e) => {
      if (!animCtrl) return;
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        animCtrl.scrollToSection(animCtrl.getActiveIndex() + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        animCtrl.scrollToSection(animCtrl.getActiveIndex() - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // Preloader reveal
    if (reducedMotion) {
      document.body.classList.remove('is-loading');
    } else {
      runPreloader(() => {
        animCtrl?.playFirstSection?.();
      });
    }

    const teardown = () => {
      window.removeEventListener('keydown', onKeyDown);
      cleanupToggle();
      cleanupPointer();
      animCtrl?.destroy();
      lenisCtrl.destroy();
      sceneCtrl.dispose();
    };

    window.addEventListener('beforeunload', teardown, { once: true });
    if (import.meta.hot) {
      import.meta.hot.dispose(teardown);
    }
  });
}

bootstrap();
