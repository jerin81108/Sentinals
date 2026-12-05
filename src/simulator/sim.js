import './simulator.css';
import { createDarkPlazaWorld } from './world.js';
import { createPlayerController } from './player.js';
import { createSentinelBrain } from './sentinel-brain.js';
import { createSlamSystem } from './slam.js';
import { createHapticsController } from './haptics.js';
import { createVoiceController } from './voice.js';
import { createCameraModeController } from './camera-mode.js';
import { createScenarioManager } from './scenarios.js';
import { createHudController } from './hud.js';
import { createUiPanels } from './ui-panels.js';

/**
 * Mounts the full-viewport SENTINEL Dark Room Simulator.
 * Returns an unmount() handle that cleanly disposes Three.js, loops, audio, and camera.
 */
export function mountSimulator({ onExitToDeck, cursor, reducedMotion }) {
  const root = document.getElementById('sim-view');
  if (!root) return { unmount() {} };

  root.hidden = false;
  document.body.classList.add('is-sim-active');
  document.body.classList.remove('is-loading');

  const viewport = root.querySelector('#sim-viewport');
  const joystickEl = root.querySelector('#touch-joystick');
  const beltContainer = root.querySelector('#belt-visualizer');
  const hapticsCountEl = root.querySelector('#hud-haptics');
  const titleCardEl = root.querySelector('#scenario-title-card');

  const world = createDarkPlazaWorld(viewport, { reducedMotion });
  const brain = createSentinelBrain();
  brain.seedMemories(world.entities);

  const slam = createSlamSystem();
  const hud = createHudController({ root, reducedMotion });
  hud.playEntrance();

  const player = createPlayerController({
    canvasEl: viewport.querySelector('canvas'),
    joystickEl,
    colliders: world.colliders,
    onManualInput: () => hud.showToast('Manual control resumed'),
    reducedMotion,
  });
  slam.reset(player.position, player.getYaw());

  const haptics = createHapticsController({
    beltContainer,
    countEl: hapticsCountEl,
    onToast: (msg) => hud.showToast(msg),
  });

  let scenarios = null;
  let panels = null;
  let cameraMode = null;

  const voice = createVoiceController({
    onStatus: (listening) => {
      root.querySelector('#btn-sim-voice')?.classList.toggle('is-active', listening);
    },
    onToast: (msg) => hud.showToast(msg),
    onCommand: async (cmd) => {
      if (cmd.includes('what do you see') || cmd.includes('identify') || cmd.includes('look')) {
        if (!cameraMode?.isActive()) {
          await cameraMode?.start();
        }
        cameraMode?.identifyNow();
      } else if (cmd.includes('key')) {
        scenarios?.runScenario(7);
      } else if (cmd.includes('demo 6') || cmd.includes('bus')) {
        scenarios?.runScenario(6);
      } else if (cmd.includes('guide') || cmd.includes('tour')) {
        scenarios?.toggleAutoTour();
      } else if (cmd.includes('navigation') || cmd.includes('navigate')) {
        scenarios?.toggleNavigation();
      } else if (cmd.includes('emergency') || cmd.includes('fire')) {
        scenarios?.toggleEmergency();
      } else {
        const match = cmd.match(/demo\s*(\d)/);
        if (match) scenarios?.runScenario(Number(match[1]));
      }
    },
  });

  scenarios = createScenarioManager({
    world,
    player,
    brain,
    slam,
    haptics,
    voice,
    titleCardEl,
    onToast: (msg) => hud.showToast(msg),
    onEmergencyChange: (active) => {
      root.classList.toggle('is-emergency', active);
    },
    onMemoryHighlight: (res) => {
      const memAns = root.querySelector('#memory-answer');
      if (memAns && res) memAns.textContent = res.answer;
    },
    reducedMotion,
  });

  panels = createUiPanels({
    root,
    brain,
    world,
    voice,
    onToast: (msg) => hud.showToast(msg),
    onEmergencyTrigger: () => scenarios.toggleEmergency(),
    onPhonePing: () => scenarios.triggerPhonePing(),
    reducedMotion,
  });

  cameraMode = createCameraModeController({
    overlayEl: root.querySelector('#camera-overlay'),
    videoEl: root.querySelector('#camera-video'),
    canvasEl: root.querySelector('#camera-canvas'),
    statusEl: root.querySelector('#camera-status'),
    readoutEl: root.querySelector('#camera-readout'),
    dictateBtn: root.querySelector('#camera-dictate-btn'),
    identifyBtn: root.querySelector('#camera-identify-btn'),
    closeBtn: root.querySelector('#camera-close'),
    onDepth: (d) => slam.ingestCameraDepth(d),
    onDetections: (detections) => {
      brain.setLiveCameraDetections(detections);
    },
    onDictate: (line, opts) => {
      hud.showSpokenCaption(line);
      voice.speak(line, opts);
      brain.recordExternalDictation(line, 'Live Camera');
    },
    onClose: () => {
      brain.setLiveCameraDetections(null);
      root.querySelector('#btn-sim-camera')?.classList.remove('is-active');
    },
  });

  // Top HUD button handlers
  let privacyShield = false;
  let lowPower = false;
  const cleanups = [];
  const bindBtn = (sel, fn) => {
    const el = root.querySelector(sel);
    if (!el) return;
    el.addEventListener('click', fn);
    cleanups.push(() => el.removeEventListener('click', fn));
  };

  bindBtn('#btn-sim-camera', async () => {
    const on = await cameraMode.start();
    root.querySelector('#btn-sim-camera')?.classList.toggle('is-active', on);
  });
  bindBtn('#btn-sim-voice', () => voice.toggleListening());
  bindBtn('#btn-sim-privacy', () => {
    privacyShield = !privacyShield;
    world.setPrivacyShield(privacyShield);
    hud.setPrivacyShield(privacyShield);
    root.querySelector('#btn-sim-privacy')?.classList.toggle('is-active', privacyShield);
  });
  bindBtn('#btn-sim-lowpower', () => {
    lowPower = !lowPower;
    world.setLowPower(lowPower);
    root.querySelector('#btn-sim-lowpower')?.classList.toggle('is-active', lowPower);
    hud.showToast(lowPower ? 'Low-Power mode ON (bloom & high DPR off)' : 'Low-Power mode OFF');
  });
  bindBtn('#btn-sim-help', () => panels.openHelpModal());
  bindBtn('#btn-sim-exit', () => onExitToDeck());
  bindBtn('#hud-loc', () => {
    const detail = root.querySelector('#hud-loc-detail');
    if (detail) detail.hidden = !detail.hidden;
  });

  // Touch / quick action buttons
  bindBtn('#act-tour', () => scenarios.toggleAutoTour());
  bindBtn('#act-nav', () => scenarios.toggleNavigation());
  bindBtn('#act-scan', () => scenarios.runScanMode());
  bindBtn('#act-alarm', () => scenarios.toggleEmergency());
  bindBtn('#act-drop', () => scenarios.dropCarriedObject());
  bindBtn('#act-phone', () => scenarios.listenClapWhistle());

  // Scenario quick buttons inside Help tab
  root.querySelectorAll('[data-scenario]').forEach((btn) => {
    const fn = () => scenarios.runScenario(Number(btn.dataset.scenario));
    btn.addEventListener('click', fn);
    cleanups.push(() => btn.removeEventListener('click', fn));
  });

  // Double-tap anywhere in the 3D viewport -> Remote Pilot uplink
  let lastTapAt = 0;
  const onViewportTap = (e) => {
    if (e.target.closest('button, input, .sim-panel, .sim-modal')) return;
    const now = performance.now();
    if (now - lastTapAt < 380) {
      lastTapAt = 0;
      panels.triggerPilotUplink();
    } else {
      lastTapAt = now;
    }
  };
  viewport.addEventListener('pointerup', onViewportTap);
  cleanups.push(() => viewport.removeEventListener('pointerup', onViewportTap));

  // Keyboard shortcuts
  let lastDKeyAt = 0;
  const onKeyDown = (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase();

    if (/^[1-9]$/.test(k)) {
      scenarios.runScenario(Number(k));
    } else if (k === '0') {
      scenarios.toggleAutoTour();
    } else if (k === 'n') {
      scenarios.toggleNavigation();
    } else if (k === 'f') {
      scenarios.toggleEmergency();
    } else if (k === 'm') {
      scenarios.dropCarriedObject();
    } else if (k === 'r') {
      if (cameraMode.isActive()) cameraMode.identifyNow();
      else scenarios.runScanMode();
    } else if (k === 'c') {
      scenarios.listenClapWhistle();
    } else if (k === 'v') {
      e.preventDefault();
      if (panels.isSilentModalOpen()) panels.closeSilentModal();
      else panels.openSilentModal();
    } else if (k === 'b') {
      haptics.pairBluetoothBelt();
    } else if (k === '?') {
      panels.openHelpModal();
    } else if (k === 'd') {
      const now = performance.now();
      if (now - lastDKeyAt < 380) {
        lastDKeyAt = 0;
        panels.triggerPilotUplink();
      } else {
        lastDKeyAt = now;
      }
    }
  };
  window.addEventListener('keydown', onKeyDown);
  cleanups.push(() => window.removeEventListener('keydown', onKeyDown));

  cursor?.refreshCards(root);

  // Main 60fps render loop + 10Hz Sentinel Brain tick
  let rafId = 0;
  let lastFrameTime = performance.now();
  let lastBrainTime = 0;
  let lastBrainResult = null;
  let isPaused = false;

  const loop = (now) => {
    if (isPaused) return;
    rafId = requestAnimationFrame(loop);

    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    player.update(dt);
    const slamState = slam.update(player.position, player.getYaw(), dt, world.entities, now);

    if (now - lastBrainTime >= 100) {
      lastBrainTime = now;
      lastBrainResult = brain.tick({
        playerPos: player.position,
        playerYaw: player.getYaw(),
        playerVel: player.velocity,
        entities: world.entities,
        now,
      });

      if (lastBrainResult.action.haptic) {
        const h = lastBrainResult.action.haptic;
        haptics.pulse(h.relAngle, h.intensity, h.pattern);
      }

      if (lastBrainResult.action.decision === 'SPOKE' && lastBrainResult.action.spokenLine) {
        hud.showSpokenCaption(lastBrainResult.action.spokenLine);
        voice.speak(lastBrainResult.action.spokenLine);
      } else if (lastBrainResult.action.decision === 'SILENT') {
        hud.pulseSilence();
      }

      if (slamState.loopClosed) {
        hud.showToast('LOOP CLOSED — drift corrected via place memory');
      }

      hud.updateTelemetry({ heartRate: lastBrainResult.heartRate, slamState });
      panels.update(lastBrainResult);
    }

    if (world.isWebGL) {
      world.update(dt, player.position, player.getYaw(), player.getPitch(), lastBrainResult);
    } else {
      world.update(dt, player.position, player.getYaw(), lastBrainResult);
    }
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      isPaused = true;
      cancelAnimationFrame(rafId);
    } else {
      isPaused = false;
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);
  cleanups.push(() => document.removeEventListener('visibilitychange', onVisibilityChange));

  rafId = requestAnimationFrame(loop);

  return {
    unmount() {
      cancelAnimationFrame(rafId);
      cleanups.forEach((fn) => fn());
      cameraMode.dispose();
      scenarios.dispose();
      panels.dispose();
      hud.dispose();
      voice.dispose();
      haptics.dispose();
      player.dispose();
      world.dispose();
      document.body.classList.remove('is-sim-active');
      root.classList.remove('is-emergency', 'is-silent-emphasis');
      root.hidden = true;
    },
  };
}
