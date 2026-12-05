import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { createPanelLenis } from '../shared/lenis.js';

gsap.registerPlugin(Flip, MotionPathPlugin);

export function createUiPanels({ root, brain, world, voice, onToast, onEmergencyTrigger, onPhonePing, reducedMotion }) {
  const perceiveList = root.querySelector('#perceive-list');
  const countSpokenEl = root.querySelector('#count-spoken');
  const countDetectedEl = root.querySelector('#count-detected');
  const countSilentEl = root.querySelector('#count-silent');

  const tabButtons = root.querySelectorAll('.sim-tab-btn');
  const tabPanels = root.querySelectorAll('.sim-tab-panel');

  const narratorListEl = root.querySelector('#narrator-feed-list');
  const sentinelListEl = root.querySelector('#sentinel-feed-list');
  const attentionSavedEl = root.querySelector('#attention-saved-pct');

  const silenceLogEl = root.querySelector('#silence-log-list');
  const memoryInput = root.querySelector('#memory-query-input');
  const memoryAskBtn = root.querySelector('#memory-ask-btn');
  const memoryAnswerEl = root.querySelector('#memory-answer');

  const pilotConnectBtn = root.querySelector('#pilot-uplink-btn');
  const pilotAnonToggle = root.querySelector('#pilot-anon-toggle');
  const pilotStatusEl = root.querySelector('#pilot-status');
  const pilotVideoWrap = root.querySelector('#pilot-video-wrap');
  const pilotChatEl = root.querySelector('#pilot-chat-list');
  const pilotDot = root.querySelector('#pilot-handshake-dot');

  const sparklinePoly = root.querySelector('#health-sparkline-poly');
  const healthStressBtn = root.querySelector('#health-stress-demo');
  const healthAlertBox = root.querySelector('#health-alert-box');

  const silentModal = root.querySelector('#silent-comm-modal');
  const silentInput = root.querySelector('#silent-comm-input');
  const silentSpeakBtn = root.querySelector('#silent-comm-speak');
  const silentCloseBtn = root.querySelector('#silent-comm-close');

  const helpModal = root.querySelector('#help-modal');
  const helpCloseBtn = root.querySelector('#help-modal-close');

  // Per-panel Lenis instances (never attached to 3D canvas)
  const panelLenisList = [];
  root.querySelectorAll('[data-lenis-panel]').forEach((wrapper) => {
    const content = wrapper.firstElementChild;
    if (content) {
      panelLenisList.push(createPanelLenis(wrapper, content, { reducedMotion }));
    }
  });

  // Tab switching
  const switchTab = (tabName) => {
    tabButtons.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    tabPanels.forEach((panel) => {
      const active = panel.dataset.panel === tabName;
      panel.hidden = !active;
    });
    panelLenisList.forEach((p) => p.resize());
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Smooth GSAP snap counters
  const counterState = { spoken: 0, detected: 0, silent: 0, saved: 98 };
  let lastOrderKey = '';
  const hrHistory = Array(20).fill(72);
  let pilotTimer = 0;

  const updateCounters = (stats) => {
    if (reducedMotion) {
      if (countSpokenEl) countSpokenEl.textContent = `${stats.spokenCount} SPOKEN`;
      if (countDetectedEl) countDetectedEl.textContent = `${stats.detectedCount} DETECTED`;
      if (countSilentEl) countSilentEl.textContent = `${stats.keptSilentCount} KEPT SILENT`;
      if (attentionSavedEl) attentionSavedEl.textContent = `${stats.attentionSaved.toFixed(1)}%`;
      return;
    }

    gsap.to(counterState, {
      spoken: stats.spokenCount,
      detected: stats.detectedCount,
      silent: stats.keptSilentCount,
      saved: stats.attentionSaved,
      duration: 0.45,
      snap: { spoken: 1, detected: 1, silent: 1 },
      overwrite: 'auto',
      onUpdate: () => {
        if (countSpokenEl) countSpokenEl.textContent = `${Math.round(counterState.spoken)} SPOKEN`;
        if (countDetectedEl) countDetectedEl.textContent = `${Math.round(counterState.detected)} DETECTED`;
        if (countSilentEl) countSilentEl.textContent = `${Math.round(counterState.silent)} KEPT SILENT`;
        if (attentionSavedEl) attentionSavedEl.textContent = `${counterState.saved.toFixed(1)}%`;
      },
    });
  };

  const renderPerceiveList = (entities, winnerId) => {
    if (!perceiveList) return;
    const orderKey = entities.map((e) => e.id).join(',');
    const orderChanged = orderKey !== lastOrderKey && lastOrderKey !== '';
    lastOrderKey = orderKey;

    let flipState = null;
    if (orderChanged && !reducedMotion && perceiveList.children.length > 0) {
      flipState = Flip.getState(perceiveList.children);
    }

    const existing = new Map();
    Array.from(perceiveList.children).forEach((el) => existing.set(el.dataset.eid, el));

    const nextNodes = entities.map((ent) => {
      let row = existing.get(ent.id);
      if (!row) {
        row = document.createElement('li');
        row.className = 'perceive-item';
        row.dataset.eid = ent.id;
        row.innerHTML = `
          <div class="perceive-top">
            <span class="p-name"></span>
            <span class="p-meta"></span>
          </div>
          <div class="p-bar-track"><div class="p-bar-fill"></div></div>
        `;
      }
      row.classList.toggle('is-winner', ent.id === winnerId);
      row.classList.toggle('is-critical', ent.id === winnerId && ent.isCritical);
      row.querySelector('.p-name').textContent = ent.name;
      row.querySelector('.p-meta').textContent = `${ent.dist.toFixed(1)}m · ${ent.bearing} · ${ent.category}`;
      const fill = row.querySelector('.p-bar-fill');
      fill.style.width = `${Math.round(ent.salience * 100)}%`;
      return row;
    });

    perceiveList.replaceChildren(...nextNodes);

    if (flipState) {
      Flip.from(flipState, { duration: 0.32, ease: 'power2.out', absolute: false });
    }
  };

  // Memory Palace Ask
  const handleMemoryAsk = () => {
    const q = memoryInput?.value || 'keys';
    const result = brain.queryMemory(q);
    if (result) {
      if (memoryAnswerEl) memoryAnswerEl.textContent = result.answer;
      world.highlightMemoryTarget(result.position);
      voice.speak(result.answer);
      onToast?.(`Memory Palace: ${result.answer}`);
    } else {
      const msg = `No recent memory matching "${q}". Try "keys", "phone", "pills", or drop an item (M).`;
      if (memoryAnswerEl) memoryAnswerEl.textContent = msg;
      onToast?.(msg);
    }
  };
  memoryAskBtn?.addEventListener('click', handleMemoryAsk);
  memoryInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleMemoryAsk();
  });

  // Remote Pilot Uplink + MotionPath handshake + scripted chat
  let anonymized = true;
  pilotAnonToggle?.addEventListener('click', () => {
    anonymized = !anonymized;
    pilotAnonToggle.textContent = anonymized
      ? 'FEED ANONYMIZED — face-blurred · no name · no face'
      : 'FEED STANDARD — anonymized protection paused';
    pilotAnonToggle.classList.toggle('is-active', anonymized);
    pilotVideoWrap?.classList.toggle('is-blurred', anonymized);
  });

  const triggerPilotUplink = () => {
    switchTab('pilot');
    if (pilotStatusEl) pilotStatusEl.textContent = 'UPLINKING TO TRUSTED PILOT NETWORK…';
    if (pilotVideoWrap) pilotVideoWrap.hidden = false;
    if (pilotChatEl) pilotChatEl.innerHTML = '';

    if (pilotDot && !reducedMotion) {
      gsap.set(pilotDot, { opacity: 1 });
      gsap.to(pilotDot, {
        duration: 1.1,
        repeat: 1,
        ease: 'power1.inOut',
        motionPath: {
          path: 'M 14 28 C 60 4, 140 52, 196 28',
          autoRotate: false,
        },
        onComplete: () => gsap.set(pilotDot, { opacity: 0 }),
      });
    }

    const messages = [
      { who: 'PILOT', text: 'Connected. Feed is anonymized — I only see spatial edges and crosswalk ahead.' },
      { who: 'PILOT', text: 'Clear curb 2 meters left. Bus 22 is pulling up to the shelter.' },
      { who: 'SENTINEL', text: 'Handing local salience back when crossing clears.' },
    ];

    window.clearTimeout(pilotTimer);
    pilotTimer = window.setTimeout(() => {
      if (pilotStatusEl) pilotStatusEl.textContent = 'PILOT CONNECTED · ENCRYPTED ANONYMIZED STREAM';
      voice.speak('Remote pilot connected.');
      messages.forEach((m, idx) => {
        window.setTimeout(() => {
          if (!pilotChatEl) return;
          const item = document.createElement('div');
          item.className = `pilot-msg ${m.who === 'PILOT' ? 'is-pilot' : 'is-sys'}`;
          item.innerHTML = `<strong>${m.who}:</strong> ${m.text}`;
          pilotChatEl.appendChild(item);
        }, idx * 950);
      });
    }, 950);
  };
  pilotConnectBtn?.addEventListener('click', triggerPilotUplink);

  // Health fall/stress alert demo
  healthStressBtn?.addEventListener('click', () => {
    if (healthAlertBox) {
      healthAlertBox.hidden = false;
      healthAlertBox.textContent = 'STRESS / FALL SPIKE DETECTED — HR elevated. Tap twice to notify Remote Pilot or press F for exit.';
    }
    onEmergencyTrigger?.();
  });

  // Phone ping button inside Help tab
  root.querySelector('#help-phone-ping-btn')?.addEventListener('click', () => onPhonePing?.());

  // Silent Communication Modal (V)
  const openSilentModal = () => {
    if (!silentModal) return;
    silentModal.hidden = false;
    silentInput?.focus();
  };
  const closeSilentModal = () => {
    if (!silentModal) return;
    silentModal.hidden = true;
  };
  silentSpeakBtn?.addEventListener('click', () => {
    const text = silentInput?.value?.trim();
    if (!text) return;
    voice.speak(text, { force: true });
    onToast?.(`Spoke out loud: "${text}"`);
    if (silentInput) silentInput.value = '';
  });
  silentCloseBtn?.addEventListener('click', closeSilentModal);

  // Help Modal (?) with Focus Trap
  let lastFocused = null;
  const openHelpModal = () => {
    if (!helpModal) return;
    lastFocused = document.activeElement;
    helpModal.hidden = false;
    helpCloseBtn?.focus();
  };
  const closeHelpModal = () => {
    if (!helpModal) return;
    helpModal.hidden = true;
    lastFocused?.focus?.();
  };
  helpCloseBtn?.addEventListener('click', closeHelpModal);

  const onModalKeyDown = (e) => {
    if (e.key === 'Escape') {
      if (silentModal && !silentModal.hidden) closeSilentModal();
      if (helpModal && !helpModal.hidden) closeHelpModal();
      return;
    }
    if (e.key === 'Tab' && helpModal && !helpModal.hidden) {
      const focusables = helpModal.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  window.addEventListener('keydown', onModalKeyDown);

  return {
    switchTab,
    triggerPilotUplink,
    openSilentModal,
    closeSilentModal,
    isSilentModalOpen: () => Boolean(silentModal && !silentModal.hidden),
    openHelpModal,
    closeHelpModal,

    update(brainResult) {
      renderPerceiveList(brainResult.entities, brainResult.winner?.id);
      updateCounters(brainResult.stats);

      if (narratorListEl) {
        narratorListEl.innerHTML = brainResult.narratorFeed
          .slice(0, 6)
          .map((line) => `<li>${line}</li>`)
          .join('');
      }

      if (sentinelListEl) {
        sentinelListEl.innerHTML = brainResult.sentinelFeed.length
          ? brainResult.sentinelFeed.slice(0, 4).map((line) => `<li>${line}</li>`).join('')
          : '<li class="is-quiet">… silent — monitoring world</li>';
      }

      if (silenceLogEl) {
        silenceLogEl.innerHTML = brainResult.silenceLog
          .slice(0, 35)
          .map(
            (row) => `
            <li class="log-row">
              <span class="log-ts">${row.ts}</span>
              <span class="log-badge badge-${row.decision.toLowerCase()}">${row.decision}</span>
              <span class="log-entity">${row.entity} (${row.dist})</span>
              <span class="log-score">S:${row.salience}</span>
              <span class="log-reason">${row.reason}</span>
            </li>`
          )
          .join('');
      }

      if (sparklinePoly) {
        hrHistory.push(brainResult.heartRate);
        if (hrHistory.length > 20) hrHistory.shift();
        const pts = hrHistory
          .map((hr, idx) => {
            const x = (idx / 19) * 180;
            const y = 40 - Math.max(4, Math.min(36, ((hr - 60) / 70) * 32));
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(' ');
        sparklinePoly.setAttribute('points', pts);
      }
    },

    dispose() {
      window.clearTimeout(pilotTimer);
      window.removeEventListener('keydown', onModalKeyDown);
      panelLenisList.forEach((p) => p.destroy());
    },
  };
}
