import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SALIENCE_LINES = [
  '1  events = yolo.detect(frame)',
  '2  depths = midas.estimateMeters(frame, events)',
  '3  scored = events.map(e => imminence * actionability * redundancy)',
  '4  top    = scored.filter(s => s > THRESHOLD).pickTop()',
  '5  if (top) belt.pulse(top.bearing, top.urgency)',
  '6  if (top) voice.speakOneLine(top.cue)',
  '7  else     memoryLog.recordSilently(events)',
];

function animateCounters(section) {
  const stats = section.querySelectorAll('[data-count]');
  stats.forEach((el) => {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const step = decimals > 0 ? Math.pow(10, -decimals) : 1;
    const obj = { val: 0 };

    gsap.to(obj, {
      val: target,
      duration: 1.25,
      ease: 'power2.out',
      snap: { val: step },
      onUpdate: () => {
        const formatted = decimals > 0 ? obj.val.toFixed(decimals) : Math.round(obj.val).toString();
        el.textContent = `${prefix}${formatted}${suffix}`;
      },
    });
  });
}

function startTypewriter(codeContainer, reducedMotion) {
  const codeEl = codeContainer.querySelector('code');
  if (!codeEl || codeContainer.dataset.typed === 'true') return;
  codeContainer.dataset.typed = 'true';

  const fullText = SALIENCE_LINES.join('\n');
  if (reducedMotion) {
    codeEl.textContent = fullText;
    return;
  }

  let cursor = 0;
  codeEl.innerHTML = '<span class="code-cursor" aria-hidden="true"></span>';

  const tick = () => {
    cursor += 3;
    codeEl.textContent = fullText.slice(0, cursor);
    const caret = document.createElement('span');
    caret.className = 'code-cursor';
    caret.setAttribute('aria-hidden', 'true');
    codeEl.appendChild(caret);

    if (cursor < fullText.length) {
      window.setTimeout(tick, 18);
    }
  };
  tick();
}

export function runPreloader(onReveal) {
  const preloader = document.getElementById('preloader');
  const line = preloader?.querySelector('.preloader-line');

  if (!preloader || !line) {
    document.body.classList.remove('is-loading');
    onReveal?.();
    return;
  }

  gsap.to(line, {
    scaleX: 1,
    duration: 0.7,
    ease: 'power2.inOut',
    onComplete: () => {
      preloader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      onReveal?.();
    },
  });
}

export function initDeckAnimations({ sceneCtrl, lenisCtrl, reducedMotion }) {
  const sections = gsap.utils.toArray('.deck-section');
  const dotButtons = gsap.utils.toArray('.dot-btn');
  const progressBar = document.getElementById('top-progress-bar');
  const counterEl = document.getElementById('section-counter');
  const codeBlock = document.getElementById('salience-code');

  let activeIndex = 0;

  const setActiveSectionUI = (index) => {
    activeIndex = index;
    const numStr = String(index + 1).padStart(2, '0');
    if (counterEl) counterEl.textContent = `${numStr} / 08`;
    dotButtons.forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
  };

  if (reducedMotion) {
    if (codeBlock) startTypewriter(codeBlock, true);
    const roadmapLine = document.getElementById('roadmap-line');
    if (roadmapLine) gsap.set(roadmapLine, { scaleX: 1 });

    sections.forEach((sec, idx) => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => setActiveSectionUI(idx),
        onEnterBack: () => setActiveSectionUI(idx),
      });
    });

    ScrollTrigger.create({
      trigger: '#deck',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (progressBar) progressBar.style.transform = `scaleX(${self.progress})`;
      },
    });

    return {
      playFirstSection() {},
      getActiveIndex: () => activeIndex,
      scrollToSection(idx) {
        const clamped = Math.max(0, Math.min(sections.length - 1, idx));
        lenisCtrl.scrollTo(sections[clamped]);
      },
      destroy: () => ScrollTrigger.getAll().forEach((st) => st.kill()),
    };
  }

  const mm = gsap.matchMedia();
  const sectionPinTriggers = [];

  const playSectionEnter = (section, idx) => {
    if (section.dataset.entered === 'true') return;
    section.dataset.entered = 'true';

    const titleSpans = section.querySelectorAll('.title-line > span');
    const sub = section.querySelector('.section-sub');
    const pipeline = section.querySelector('.pipeline');
    const cards = section.querySelectorAll('.card, .status-chip');
    const banner = section.querySelector('.section-banner, .section-footer-row');
    const closeExtra = section.querySelectorAll('.close-thanks-block');

    const tl = gsap.timeline();

    if (titleSpans.length) {
      tl.fromTo(
        titleSpans,
        { y: 40, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.72, stagger: 0.1, ease: 'power3.out' }
      );
    }
    if (sub) tl.fromTo(sub, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, '-=0.42');
    if (pipeline) tl.fromTo(pipeline.children, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.045, ease: 'power2.out' }, '-=0.35');
    if (cards.length) tl.fromTo(cards, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.58, stagger: 0.08, ease: 'power3.out' }, '-=0.32');
    if (closeExtra.length) tl.fromTo(closeExtra, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.38');
    if (banner) tl.fromTo(banner, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.28');

    animateCounters(section);
    if (idx === 3 && codeBlock) startTypewriter(codeBlock, false);
  };

  const masterTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#deck',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        if (progressBar) progressBar.style.transform = `scaleX(${self.progress})`;
      },
    },
  });

  masterTl
    .to(sceneCtrl.uniforms.uProgress, { value: 1, duration: 1, ease: 'none' }, 0)
    .to(sceneCtrl.uniforms.uNoise, { value: 0.06, duration: 0.7, ease: 'power2.out' }, 0.25)
    .to(sceneCtrl.uniforms.uCalm, { value: 1.0, duration: 0.7, ease: 'power2.out' }, 0.25)
    .to(sceneCtrl.uniforms.uHue, { value: 0.85, duration: 0.8, ease: 'sine.inOut' }, 0.2)
    .to(sceneCtrl.cameraState, { x: 0, y: 0.8, z: 10.2, lookY: 0, duration: 1, ease: 'none' }, 0)
    .to(sceneCtrl.uniforms.uProgress, { value: 2, duration: 1, ease: 'none' }, 1)
    .to(sceneCtrl.uniforms.uHue, { value: 0.3, duration: 0.8 }, 1)
    .to(sceneCtrl.cameraState, { x: 2.1, y: 1.0, z: 9.8, lookY: 0, duration: 0.5, ease: 'sine.inOut' }, 1)
    .to(sceneCtrl.cameraState, { x: -1.8, y: 0.9, z: 10.0, duration: 0.5, ease: 'sine.inOut' }, 1.5)
    .to(sceneCtrl.uniforms.uProgress, { value: 3, duration: 1, ease: 'none' }, 2)
    .to(sceneCtrl.uniforms.uHue, { value: 0.0, duration: 0.6 }, 2)
    .to(sceneCtrl.cameraState, { x: 0, y: 3.4, z: 10.8, lookY: -0.9, duration: 1, ease: 'none' }, 2)
    .to(sceneCtrl.uniforms.uProgress, { value: 4, duration: 1, ease: 'none' }, 3)
    .to(sceneCtrl.cameraState, { x: 0, y: 0.35, z: 12.2, lookY: 0, duration: 1, ease: 'none' }, 3)
    .to(sceneCtrl.uniforms.uProgress, { value: 5, duration: 1, ease: 'none' }, 4)
    .to(sceneCtrl.cameraState, { x: 0, y: 2.3, z: 14.8, lookY: -0.2, duration: 1, ease: 'none' }, 4)
    .to(sceneCtrl.uniforms.uProgress, { value: 6, duration: 1, ease: 'none' }, 5)
    .to(sceneCtrl.cameraState, { x: 0.6, y: 1.15, z: 9.4, lookY: 0.1, duration: 1, ease: 'none' }, 5)
    .to(sceneCtrl.uniforms.uProgress, { value: 7, duration: 1, ease: 'none' }, 6)
    .to(sceneCtrl.cameraState, { x: 0, y: 0.4, z: 13.6, lookY: 0.2, duration: 1, ease: 'none' }, 6);

  mm.add('(min-width: 961px)', () => {
    sectionPinTriggers.length = 0;

    sections.forEach((section, idx) => {
      const inner = section.querySelector('.section-inner');

      if (idx > 0) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 76%',
          onEnter: () => playSectionEnter(section, idx),
        });
      }

      const pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: idx === sections.length - 1 ? '+=45%' : '+=90%',
          pin: true,
          scrub: 0.6,
          onEnter: () => {
            setActiveSectionUI(idx);
            playSectionEnter(section, idx);
          },
          onEnterBack: () => setActiveSectionUI(idx),
        },
      });

      if (idx === 1) {
        const chips = section.querySelectorAll('.pipe-chip');
        pinTl.to(
          {},
          {
            duration: 0.65,
            onUpdate: function () {
              const activeChip = Math.min(chips.length - 1, Math.floor(this.progress() * chips.length));
              chips.forEach((chip, cIdx) => chip.classList.toggle('is-pulse', cIdx === activeChip));
            },
          },
          0.02
        );
      }

      if (idx === 5) {
        const roadmapLine = document.getElementById('roadmap-line');
        if (roadmapLine) {
          pinTl.fromTo(roadmapLine, { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: 'none' }, 0.05);
        }
      }

      if (idx < sections.length - 1 && inner) {
        pinTl.to(inner, { y: -28, opacity: 0, duration: 0.28, ease: 'none' }, 0.72);
      }

      sectionPinTriggers.push(pinTl.scrollTrigger);
    });

    return () => {
      sectionPinTriggers.length = 0;
    };
  });

  mm.add('(max-width: 960px)', () => {
    const roadmapLine = document.getElementById('roadmap-line');
    if (roadmapLine) gsap.set(roadmapLine, { scaleX: 1 });

    sections.forEach((section, idx) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 72%',
        end: 'bottom 45%',
        onEnter: () => {
          setActiveSectionUI(idx);
          playSectionEnter(section, idx);
        },
        onEnterBack: () => setActiveSectionUI(idx),
      });
    });
  });

  return {
    playFirstSection() {
      playSectionEnter(sections[0], 0);
    },
    getActiveIndex: () => activeIndex,
    scrollToSection(idx) {
      const clamped = Math.max(0, Math.min(sections.length - 1, idx));
      const pinSt = sectionPinTriggers[clamped];
      if (pinSt) lenisCtrl.scrollTo(pinSt.start + 6);
      else lenisCtrl.scrollTo(sections[clamped]);
    },
    destroy() {
      mm.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    },
  };
}
