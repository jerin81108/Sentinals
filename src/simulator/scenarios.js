import gsap from 'gsap';

export const SCENARIO_DEFS = {
  1: {
    id: 1,
    title: '01 // CROSSING WITH APPROACHING VEHICLE',
    timeline: 'Player nears zebra crossing while vehicle accelerates from the left.',
    summary: 'Salience spikes above threshold; Sentinel delivers one urgent pulse + "Vehicle approaching crossing, stop now."',
  },
  2: {
    id: 2,
    title: '02 // OPEN MANHOLE & KERB DROP',
    timeline: 'Unguarded ground drop directly in walking path at 1.5 m.',
    summary: 'Depth map flags sudden negative elevation; directional left-step cue averts fall.',
  },
  3: {
    id: 3,
    title: '03 // CROWD CONVERGENCE AHEAD',
    timeline: 'Multiple pedestrians cross through the central plaza corridor.',
    summary: 'Low-threat walkers remain silent; only the converging blocker triggers a gentle bear-right pulse.',
  },
  4: {
    id: 4,
    title: '04 // LOW OVERHEAD OBSTACLE',
    timeline: 'Head-height beam overhangs the west walkway — invisible to canes.',
    summary: 'MiDaS upper-frame depth detects overhang at 1.9 m height and warns before impact.',
  },
  5: {
    id: 5,
    title: '05 // UNMARKED STAIRS DOWN',
    timeline: 'Descending stairwell ahead on the east path.',
    summary: 'Ground-plane slope discontinuity fires early deceleration cue.',
  },
  6: {
    id: 6,
    title: '06 // BUS 22 ARRIVAL',
    timeline: 'Bus 22 pulls up to the crossing shelter, doors 10 m ahead.',
    summary: 'Non-urgent transit cue surfaces cleanly once; background clutter stays silent.',
  },
  7: {
    id: 7,
    title: '07 // FIND MY KEYS (MEMORY PALACE)',
    timeline: 'Querying spatial memory for last-seen keys on the table.',
    summary: 'Memory Palace recalls "on the bench table, 4 m left" and draws a violet path in 3D.',
  },
  8: {
    id: 8,
    title: '08 // BODY-LANGUAGE INTENT READ',
    timeline: 'Person approaches briskly — Sentinel classifies waving / friendly vs. hostile posture.',
    summary: 'Intent cue informs the user without alarming false positives.',
  },
  9: {
    id: 9,
    title: '09 // SLAM-LITE RE-LOCALIZATION',
    timeline: 'Simulated odometry drift corrected via place-memory loop closure.',
    summary: 'Static landmark signature snaps drift back to 0.04 m with LOOP CLOSED confirmation.',
  },
};

export function createScenarioManager({
  world,
  player,
  brain,
  slam,
  haptics,
  voice,
  titleCardEl,
  onToast,
  onEmergencyChange,
  onMemoryHighlight,
  reducedMotion,
}) {
  let navActive = false;
  let emergencyActive = false;
  let scanSubMode = 0; // 0: object, 1: currency, 2: medication label
  let alarmCtx = null;
  let alarmInterval = 0;
  let micStream = null;
  let micRaf = 0;
  let titleTimeout = 0;

  const showTitleCard = (def) => {
    if (!titleCardEl) return;
    titleCardEl.querySelector('.sc-title').textContent = def.title;
    titleCardEl.querySelector('.sc-timeline').textContent = def.timeline;
    titleCardEl.querySelector('.sc-summary').textContent = def.summary;
    titleCardEl.hidden = false;

    window.clearTimeout(titleTimeout);
    if (!reducedMotion) {
      gsap.fromTo(
        titleCardEl,
        { opacity: 0, y: 18, clipPath: 'inset(0 0 100% 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.45, ease: 'power3.out' }
      );
    }
    titleTimeout = window.setTimeout(() => {
      titleCardEl.hidden = true;
    }, 4600);
  };

  const resetSpecialEntities = () => {
    const intentPed = world.entities.find((e) => e.id === 'person-intent');
    if (intentPed) intentPed.active = false;
    world.entities.forEach((e) => {
      delete e.forceSalience;
    });
  };

  const runScenario = (num) => {
    const def = SCENARIO_DEFS[num];
    if (!def) return;
    player.setAutoTour(false);
    resetSpecialEntities();
    showTitleCard(def);

    const ent = (id) => world.entities.find((e) => e.id === id);

    switch (num) {
      case 1: {
        player.teleport(0, 1.8, 0);
        const car = ent('car-1');
        if (car) {
          car.position = { x: -8.5, y: 0.7, z: -3.2 };
          car.velocity = { x: 4.8, y: 0, z: 0 };
          car.forceSalience = 0.96;
        }
        break;
      }
      case 2: {
        player.teleport(1.1, 11.2, 0);
        const mh = ent('manhole');
        if (mh) mh.forceSalience = 0.94;
        break;
      }
      case 3: {
        player.teleport(0, 7.0, 0);
        const p1 = ent('ped-1');
        const p2 = ent('ped-2');
        if (p1) {
          p1.position = { x: -1.4, y: 0.9, z: 3.6 };
          p1.forceSalience = 0.82;
        }
        if (p2) p2.position = { x: 1.6, y: 0.9, z: 2.8 };
        break;
      }
      case 4: {
        player.teleport(-4.2, 5.4, 0);
        const beam = ent('overhead-beam');
        if (beam) beam.forceSalience = 0.92;
        break;
      }
      case 5: {
        player.teleport(3.8, 7.6, 0);
        const st = ent('stairs');
        if (st) st.forceSalience = 0.9;
        break;
      }
      case 6: {
        player.teleport(3.8, 2.2, -0.35);
        const bus = ent('bus-22');
        if (bus) {
          bus.position = { x: 9.5, y: 1.35, z: -6.2 };
          bus.velocity = { x: -2.0, y: 0, z: 0 };
          bus.forceSalience = 0.85;
        }
        onToast?.('Bus 22 — arriving in 2 min · doors 10 m ahead');
        break;
      }
      case 7: {
        player.teleport(-0.4, 2.5, 0.52);
        const res = brain.queryMemory('keys');
        if (res) {
          world.highlightMemoryTarget(res.position);
          onMemoryHighlight?.(res);
          voice.speak(`Keys found: ${res.locationText}`);
          onToast?.(`Memory Palace: ${res.answer}`);
        }
        break;
      }
      case 8: {
        player.teleport(0.4, 7.5, 0);
        const ped = ent('person-intent');
        if (ped) {
          ped.active = true;
          ped.position = { x: 0.4, y: 0.9, z: 3.4 };
          ped.velocity = { x: 0, y: 0, z: 0.85 };
          ped.intent = 'waving';
          ped.cue = 'Person approaching ahead, waving — friendly intent.';
          ped.forceSalience = 0.88;
        }
        break;
      }
      case 9: {
        slam.forceRelocalize(player.position);
        onToast?.('LOOP CLOSED — drift snapped to 0.04 m via place memory');
        voice.speak('Position re-localized via place memory.');
        break;
      }
    }
  };

  const toggleNavigation = () => {
    navActive = !navActive;
    if (navActive) {
      const route = [
        { x: 0, z: 3 },
        { x: 0, z: -3 },
        { x: 2.5, z: -6 },
        { x: 0, z: -14.5 },
      ];
      world.setRoute(route);
      brain.setNavCue({
        line: 'Navigation active: head straight 8 meters toward crossing.',
        relAngle: 0,
        bearing: 'ahead',
      });
      onToast?.('Turn-by-turn navigation ON — follow teal ground route');
    } else {
      if (!emergencyActive) world.setRoute(null);
      onToast?.('Navigation OFF');
    }
    return navActive;
  };

  const toggleEmergency = () => {
    emergencyActive = !emergencyActive;
    brain.setEmergencyMode(emergencyActive);
    world.setEmergency(emergencyActive);
    onEmergencyChange?.(emergencyActive);

    if (emergencyActive) {
      world.setRoute([{ x: 0, z: -15.5 }]);
      voice.speak('Fire alarm! Follow bright route straight to nearest exit.', { force: true });
      onToast?.('EMERGENCY MODE ACTIVE — routing to North Exit');

      // Audible WebAudio alarm pulse
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          alarmCtx = new AudioCtx();
          const playBeep = () => {
            if (!alarmCtx || !emergencyActive) return;
            const osc = alarmCtx.createOscillator();
            const gain = alarmCtx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(880, alarmCtx.currentTime);
            gain.gain.setValueAtTime(0.06, alarmCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, alarmCtx.currentTime + 0.25);
            osc.connect(gain);
            gain.connect(alarmCtx.destination);
            osc.start();
            osc.stop(alarmCtx.currentTime + 0.26);
          };
          playBeep();
          alarmInterval = window.setInterval(playBeep, 900);
        }
      } catch {
        // Ignore audio policy blocks
      }
    } else {
      window.clearInterval(alarmInterval);
      if (alarmCtx) {
        alarmCtx.close().catch(() => {});
        alarmCtx = null;
      }
      if (!navActive) world.setRoute(null);
      onToast?.('Emergency Mode cleared');
    }
    return emergencyActive;
  };

  const dropCarriedObject = () => {
    const id = `dropped-${Date.now()}`;
    const pos = {
      x: Number((player.position.x - Math.sin(player.getYaw()) * 0.9).toFixed(2)),
      y: 0.25,
      z: Number((player.position.z - Math.cos(player.getYaw()) * 0.9).toFixed(2)),
    };
    const obj = {
      id,
      name: 'Dropped Parcel',
      category: 'object',
      position: pos,
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 0.4, h: 0.3, d: 0.4 },
      isStatic: true,
      isHazard: false,
      actionable: 0.3,
      rememberedLocation: `dropped at (${pos.x}m, ${pos.z}m)`,
      cue: 'Dropped parcel logged in Memory Palace.',
      active: true,
    };
    world.addDynamicObject(obj);
    brain.rememberDroppedObject(obj);
    onToast?.(`Memory Palace: logged Dropped Parcel at (${pos.x}m, ${pos.z}m)`);
    voice.speak('Dropped parcel remembered.');
  };

  const runScanMode = () => {
    const modes = [
      { label: 'OBJECT SCAN', result: 'Stainless tumbler, 0.8 m ahead on table.' },
      { label: 'CURRENCY SCAN', result: '500 INR note detected — verified texture & watermark.' },
      { label: 'MEDICATION LABEL', result: 'Metformin 500mg · Take 1 tablet after dinner.' },
    ];
    const current = modes[scanSubMode % modes.length];
    scanSubMode = (scanSubMode + 1) % modes.length;
    onToast?.(`${current.label}: ${current.result}`);
    voice.speak(current.result);
    haptics.pulse(0, 0.55, [45]);
  };

  const triggerPhonePing = () => {
    const phone = world.entities.find((e) => e.id === 'phone');
    if (!phone) return;
    const dx = phone.position.x - player.position.x;
    const dz = phone.position.z - player.position.z;
    const dist = Math.hypot(dx, dz).toFixed(1);
    const angle = Math.atan2(dx, -dz) - player.getYaw();
    haptics.pulse(angle, 0.9, [80, 40, 80]);
    world.highlightMemoryTarget(phone.position);
    onToast?.(`Clap-whistle matched! Phone pinging ${dist} m away.`);
    voice.speak(`Phone pinging ${dist} meters away.`);

    // Audible sonar ping
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1320, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
        window.setTimeout(() => ctx.close().catch(() => {}), 500);
      }
    } catch {
      // Ignore
    }
  };

  const listenClapWhistle = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      triggerPhonePing();
      return;
    }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const src = ctx.createMediaStreamSource(micStream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      onToast?.('Listening for clap/whistle (3s)… or click "Find Phone Ping" in Help');
      const start = performance.now();

      const check = () => {
        analyser.getByteFrequencyData(data);
        const peak = Math.max(...data);
        if (peak > 205 || performance.now() - start > 3000) {
          micStream?.getTracks().forEach((t) => t.stop());
          ctx.close().catch(() => {});
          triggerPhonePing();
          return;
        }
        micRaf = requestAnimationFrame(check);
      };
      check();
    } catch {
      triggerPhonePing();
    }
  };

  return {
    runScenario,
    toggleNavigation,
    toggleEmergency,
    dropCarriedObject,
    runScanMode,
    listenClapWhistle,
    triggerPhonePing,
    toggleAutoTour() {
      const next = !player.isAutoTour();
      player.setAutoTour(next);
      onToast?.(next ? 'AUTO TOUR ON — hands-free plaza walk (press any key to stop)' : 'AUTO TOUR OFF');
      return next;
    },
    dispose() {
      window.clearTimeout(titleTimeout);
      window.clearInterval(alarmInterval);
      cancelAnimationFrame(micRaf);
      if (alarmCtx) alarmCtx.close().catch(() => {});
      if (micStream) micStream.getTracks().forEach((t) => t.stop());
    },
  };
}
