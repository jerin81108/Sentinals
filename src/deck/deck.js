import './deck.css';
import { initDeckLenis } from '../shared/lenis.js';
import { createSentinelScene } from './scene.js';
import { initDeckAnimations, runPreloader } from './animations.js';

/**
 * Mounts and manages the 8-section Pitch Deck view.
 * Properly destroys Three.js, ScrollTrigger, and Lenis on route exit to /simulator.
 */
export function mountDeck({ onLaunchSimulator, cursor, reducedMotion, showPreloader }) {
  const root = document.getElementById('deck-view');
  const canvas = document.getElementById('bg-canvas');
  if (!root) return { unmount() {}, collapseScene: () => Promise.resolve() };

  root.hidden = false;
  document.body.classList.remove('is-sim-active');
  window.scrollTo(0, 0);

  // Update Slide 08 QR target label to current deployed origin + /simulator
  const qrUrlEl = document.getElementById('deck-qr-url');
  if (qrUrlEl) {
    qrUrlEl.textContent = `${window.location.host}/simulator`;
  }

  if (showPreloader && !reducedMotion) {
    document.body.classList.add('is-loading');
  }

  const lenisCtrl = initDeckLenis({ reducedMotion });
  let sceneCtrl = {
    uniforms: { uNoise: { value: 0.9 }, uCalm: { value: 0.1 }, uHue: { value: 0 }, uProgress: { value: 0 }, uCollapse: { value: 0 } },
    cameraState: { x: 0, y: 0.6, z: 12.5, lookX: 0, lookY: 0, lookZ: -4 },
    setNarratorMode() {},
    dispose() {},
  };
  let animCtrl = null;
  const cleanups = [];

  // Bind launch triggers (RUN IT pill, S04 Try the simulator, S08 LAUNCH SIMULATOR, S08 QR card)
  root.querySelectorAll('[data-launch-sim]').forEach((el) => {
    const onClick = (e) => {
      e.preventDefault();
      onLaunchSimulator();
    };
    el.addEventListener('click', onClick);
    cleanups.push(() => el.removeEventListener('click', onClick));
  });

  // S02 Silence toggle
  const btnNarrator = document.getElementById('btn-narrator');
  const btnSentinel = document.getElementById('btn-sentinel');
  const modeFeed = document.getElementById('mode-feed');
  if (btnNarrator && btnSentinel && modeFeed) {
    const setMode = (isNarrator) => {
      btnNarrator.classList.toggle('is-active', isNarrator);
      btnSentinel.classList.toggle('is-active', !isNarrator);
      btnNarrator.setAttribute('aria-pressed', String(isNarrator));
      btnSentinel.setAttribute('aria-pressed', String(!isNarrator));
      modeFeed.classList.toggle('is-narrator', isNarrator);
      sceneCtrl.setNarratorMode(isNarrator);
    };
    const onNar = () => setMode(true);
    const onSen = () => setMode(false);
    btnNarrator.addEventListener('click', onNar);
    btnSentinel.addEventListener('click', onSen);
    cleanups.push(() => {
      btnNarrator.removeEventListener('click', onNar);
      btnSentinel.removeEventListener('click', onSen);
    });
  }

  const rafId = requestAnimationFrame(() => {
    if (canvas) {
      sceneCtrl = createSentinelScene(canvas, { reducedMotion });
    }
    animCtrl = initDeckAnimations({ sceneCtrl, lenisCtrl, reducedMotion });
    cursor?.refreshCards(root);

    const dotButtons = root.querySelectorAll('.dot-btn');
    dotButtons.forEach((btn, idx) => {
      const onDot = () => animCtrl?.scrollToSection(idx);
      btn.addEventListener('click', onDot);
      cleanups.push(() => btn.removeEventListener('click', onDot));
    });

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
    cleanups.push(() => window.removeEventListener('keydown', onKeyDown));

    if (showPreloader && !reducedMotion) {
      runPreloader(() => animCtrl?.playFirstSection?.());
    } else {
      document.body.classList.remove('is-loading');
      animCtrl?.playFirstSection?.();
    }
  });

  return {
    lenisCtrl,
    sceneCtrl: () => sceneCtrl,
    unmount() {
      cancelAnimationFrame(rafId);
      cleanups.forEach((fn) => fn());
      animCtrl?.destroy();
      lenisCtrl.destroy();
      sceneCtrl.dispose();
      // Reset section inline styles & entered flags for clean remount on return
      root.querySelectorAll('.deck-section').forEach((sec) => {
        delete sec.dataset.entered;
        const inner = sec.querySelector('.section-inner');
        if (inner) inner.removeAttribute('style');
      });
      root.hidden = true;
    },
  };
}
