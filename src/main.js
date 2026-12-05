import './shared/tokens.css';
import gsap from 'gsap';
import { createRouter } from './shared/router.js';
import { initCursor } from './shared/cursor.js';
import { mountDeck } from './deck/deck.js';
import { mountSimulator } from './simulator/sim.js';

function playIrisTransition({ toSimulator, deckHandle, reducedMotion, onSwap }) {
  const iris = document.getElementById('route-iris');
  const core = iris?.querySelector('.iris-core');
  const line = iris?.querySelector('.preloader-line');

  if (!iris || reducedMotion) {
    onSwap();
    return;
  }

  iris.classList.add('is-active');
  if (toSimulator && deckHandle?.lenisCtrl) {
    deckHandle.lenisCtrl.pause();
  }

  const tl = gsap.timeline({
    onComplete: () => {
      iris.classList.remove('is-active');
      gsap.set([iris, core, line], { clearProps: 'all' });
    },
  });

  if (toSimulator) {
    const scene = deckHandle?.sceneCtrl?.();
    if (scene?.uniforms?.uCollapse) {
      tl.to(scene.uniforms.uCollapse, { value: 1, duration: 0.45, ease: 'power2.in' }, 0);
    }
    tl.fromTo(core, { scale: 0, opacity: 0 }, { scale: 1.8, opacity: 1, duration: 0.35, ease: 'power2.out' }, 0.05)
      .to(core, { scale: 0.1, opacity: 0, duration: 0.25, ease: 'power2.in' }, 0.4)
      .fromTo(iris, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.inOut' }, 0.15)
      .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, 0.45)
      .add(() => onSwap())
      .to(iris, { opacity: 0, duration: 0.45, ease: 'power2.out' }, '+=0.08');
  } else {
    tl.fromTo(iris, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.inOut' })
      .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: 'power2.inOut' }, 0.1)
      .add(() => onSwap())
      .to(iris, { opacity: 0, duration: 0.45, ease: 'power2.out' }, '+=0.08');
  }
}

function bootstrap() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cursor = initCursor(reducedMotion);

  let deckHandle = null;
  let simHandle = null;
  let transitioning = false;
  let isFirstMount = true;

  const router = createRouter((nextRoute) => {
    if (transitioning) return;
    transitioning = true;

    const toSimulator = nextRoute === '/simulator';
    playIrisTransition({
      toSimulator,
      deckHandle,
      reducedMotion,
      onSwap: () => {
        if (toSimulator) {
          deckHandle?.unmount();
          deckHandle = null;
          simHandle = mountSimulator({
            onExitToDeck: () => router.navigate('/'),
            cursor,
            reducedMotion,
          });
        } else {
          simHandle?.unmount();
          simHandle = null;
          deckHandle = mountDeck({
            onLaunchSimulator: () => router.navigate('/simulator'),
            cursor,
            reducedMotion,
            showPreloader: false,
          });
        }
        transitioning = false;
      },
    });
  });

  if (router.getCurrent() === '/simulator') {
    document.getElementById('preloader')?.classList.add('is-done');
    simHandle = mountSimulator({
      onExitToDeck: () => router.navigate('/'),
      cursor,
      reducedMotion,
    });
  } else {
    deckHandle = mountDeck({
      onLaunchSimulator: () => router.navigate('/simulator'),
      cursor,
      reducedMotion,
      showPreloader: isFirstMount,
    });
  }
  isFirstMount = false;

  const teardownAll = () => {
    deckHandle?.unmount();
    simHandle?.unmount();
    router.destroy();
    cursor.destroy();
  };

  window.addEventListener('beforeunload', teardownAll, { once: true });
  if (import.meta.hot) {
    import.meta.hot.dispose(teardownAll);
  }
}

bootstrap();
