import gsap from 'gsap';

export function createHudController({ root, reducedMotion }) {
  const topBar = root.querySelector('.sim-topbar');
  const hrEl = root.querySelector('#hud-hr');
  const sensorEl = root.querySelector('#hud-sensor');
  const locEl = root.querySelector('#hud-loc');
  const locDetailEl = root.querySelector('#hud-loc-detail');
  const reticleEl = root.querySelector('#sim-reticle');
  const silenceEl = root.querySelector('#hud-silence-dot');
  const captionEl = root.querySelector('#hud-caption');
  const ariaLiveEl = root.querySelector('#sim-aria-live');
  const toastEl = root.querySelector('#hud-toast');
  const privacyOverlayEl = root.querySelector('#privacy-shield-overlay');

  let captionTimeout = 0;
  let toastTimeout = 0;
  let silenceTimeout = 0;
  let ambientIdx = 0;

  const ambientMessages = [
    'Environment — dry · 22°C · ambient 41 dB',
    'Bus 22 — arriving in 2 min · doors 10 m ahead',
    'Privacy posture: 100% on-device · nothing leaves your device',
  ];

  const ambientInterval = window.setInterval(() => {
    ambientIdx = (ambientIdx + 1) % ambientMessages.length;
    showToast(ambientMessages[ambientIdx], 3800);
  }, 14000);

  function showToast(msg, duration = 3600) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, duration);
  }

  function showSpokenCaption(line) {
    if (!line) return;
    if (ariaLiveEl) ariaLiveEl.textContent = line;
    if (!captionEl) return;

    captionEl.textContent = line;
    captionEl.classList.add('is-visible');
    root.classList.remove('is-silent-emphasis');

    if (reticleEl && !reducedMotion) {
      gsap.fromTo(
        reticleEl,
        { scale: 1 },
        { scale: 1.55, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' }
      );
    }

    window.clearTimeout(captionTimeout);
    captionTimeout = window.setTimeout(() => {
      captionEl.classList.remove('is-visible');
    }, 3400);
  }

  function pulseSilence() {
    if (!silenceEl) return;
    silenceEl.classList.add('is-visible');
    root.classList.add('is-silent-emphasis');
    window.clearTimeout(silenceTimeout);
    silenceTimeout = window.setTimeout(() => {
      silenceEl.classList.remove('is-visible');
      root.classList.remove('is-silent-emphasis');
    }, 1100);
  }

  function playEntrance() {
    if (reducedMotion || !topBar) return;
    const chips = topBar.querySelectorAll('.hud-chip, .hud-btn');
    const panels = root.querySelectorAll('.sim-panel');
    gsap.fromTo(chips, { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'power2.out' });
    gsap.fromTo(panels, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.12 });
  }

  return {
    playEntrance,
    showToast,
    showSpokenCaption,
    pulseSilence,

    setPrivacyShield(active) {
      if (sensorEl) {
        sensorEl.textContent = active ? 'SENSOR: ULTRASOUND' : 'SENSOR: CAMERA+ULTRASOUND';
        sensorEl.classList.toggle('is-violet', active);
      }
      if (privacyOverlayEl) {
        privacyOverlayEl.hidden = !active;
      }
    },

    updateTelemetry({ heartRate, slamState }) {
      if (hrEl) {
        hrEl.textContent = `♥ ${heartRate} bpm`;
        hrEl.classList.toggle('is-danger', heartRate >= 100);
      }
      if (locEl && slamState) {
        locEl.textContent = slamState.locked ? '📍 LOCKED' : '📍 ACQUIRING';
        locEl.classList.toggle('is-teal', slamState.locked);
        if (locDetailEl) {
          locDetailEl.textContent = `x:${slamState.x.toFixed(1)}m · z:${slamState.z.toFixed(1)}m · hdg:${slamState.headingDeg}° · drift:${slamState.driftM.toFixed(2)}m — odometry + place-memory loop closure — never GPS indoors; GPS only as a sensor-fusion fallback on mobile`;
        }
      }
    },

    dispose() {
      window.clearTimeout(captionTimeout);
      window.clearTimeout(toastTimeout);
      window.clearTimeout(silenceTimeout);
      window.clearInterval(ambientInterval);
    },
  };
}
