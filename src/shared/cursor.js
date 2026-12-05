/**
 * Shared custom cursor (teal dot + trailing ring) and magnetic card tilt + glow.
 */
export function initCursor(reducedMotion = false) {
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (isTouch || reducedMotion) {
    return {
      refreshCards() {},
      destroy() {},
    };
  }

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  const interactiveSelector = '.card, button, a, input, [role="tab"]';

  if (!dot || !ring) {
    return {
      refreshCards() {},
      destroy() {},
    };
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let rafId = 0;
  let cardCleanups = [];

  const onMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    document.body.classList.add('has-cursor');
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    const hovering = Boolean(e.target?.closest?.(interactiveSelector));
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

  const refreshCards = (root = document) => {
    cardCleanups.forEach((fn) => fn());
    cardCleanups = [];

    const cards = root.querySelectorAll('.glow-card');
    cards.forEach((card) => {
      const onCardMove = (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 8;
        const ry = (px - 0.5) * 8;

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
  };

  refreshCards();

  return {
    refreshCards,
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cardCleanups.forEach((fn) => fn());
      cardCleanups = [];
    },
  };
}
