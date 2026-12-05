/**
 * SENTINEL BRAIN — Core 10 Hz Salience Engine
 * Computes imminence x actionability x (1 - redundancy) for every perceived entity,
 * surfaces at most ONE critical action (haptic + 1 short line), and logs everything else silently.
 */

export const BRAIN_CONFIG = {
  salienceThreshold: 0.36,
  criticalImminence: 0.78,
  speechCooldownMs: 3800,
  entityCooldownMs: 8000,
  perceptionRangeM: 22,
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function bearingLabel(relAngleRad) {
  const deg = (relAngleRad * 180) / Math.PI;
  if (Math.abs(deg) <= 22) return 'ahead';
  if (deg > 22 && deg <= 68) return 'ahead-right';
  if (deg > 68 && deg <= 115) return 'right';
  if (deg < -22 && deg >= -68) return 'ahead-left';
  if (deg < -68 && deg >= -115) return 'left';
  return 'behind';
}

export function createSentinelBrain() {
  let spokenCount = 0;
  let detectedCount = 0;
  let keptSilentCount = 0;
  let narratorUtterances = 0;
  let lastSpeechAt = -Infinity;
  let lastNarratorTick = 0;
  let heartRate = 72;
  let emergencyMode = false;
  let activeNavCue = null;
  let liveCameraDetections = [];

  const entityCooldowns = new Map();
  const silenceLog = [];
  const narratorFeed = [];
  const sentinelFeed = [];
  const memoryPalace = new Map();

  const recordMemory = (entity, dist, bearing, now) => {
    if (entity.category === 'object' || entity.category === 'landmark' || entity.category === 'exit') {
      memoryPalace.set(entity.id, {
        id: entity.id,
        name: entity.name,
        position: { ...entity.position },
        dist: dist.toFixed(1),
        bearing,
        locationText: entity.rememberedLocation || `${dist.toFixed(1)} m ${bearing}`,
        seenAt: now,
      });
    }
  };

  return {
    setEmergencyMode(flag) {
      emergencyMode = Boolean(flag);
    },

    setNavCue(cue) {
      activeNavCue = cue;
    },

    setLiveCameraDetections(detections) {
      liveCameraDetections = Array.isArray(detections) ? detections : [];
    },

    recordExternalDictation(line, source = 'Live Camera') {
      if (!line) return;
      spokenCount++;
      sentinelFeed.unshift(line);
      if (sentinelFeed.length > 8) sentinelFeed.length = 8;
      silenceLog.unshift({
        ts: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        entity: source,
        dist: 'live',
        bearing: 'ahead',
        salience: '0.88',
        decision: 'SPOKE',
        reason: 'live camera identification',
      });
      if (silenceLog.length > 100) silenceLog.length = 100;
    },

    seedMemories(entities) {
      const now = Date.now();
      entities.forEach((e) => {
        if (e.rememberedLocation) {
          memoryPalace.set(e.id, {
            id: e.id,
            name: e.name,
            position: { ...e.position },
            dist: '4.0',
            bearing: 'left',
            locationText: e.rememberedLocation,
            seenAt: now - 120000,
          });
        }
      });
    },

    rememberDroppedObject(obj) {
      const now = Date.now();
      memoryPalace.set(obj.id, {
        id: obj.id,
        name: obj.name,
        position: { ...obj.position },
        dist: '0.5',
        bearing: 'ahead',
        locationText: `dropped near (${obj.position.x.toFixed(1)}m, ${obj.position.z.toFixed(1)}m)`,
        seenAt: now,
      });
    },

    queryMemory(query) {
      const q = (query || '').trim().toLowerCase();
      if (!q) return null;
      const now = Date.now();
      for (const mem of memoryPalace.values()) {
        if (mem.name.toLowerCase().includes(q) || mem.id.toLowerCase().includes(q) || q.includes(mem.id.replace(/-\d+$/, ''))) {
          const mins = Math.max(0, Math.round((now - mem.seenAt) / 60000));
          const ago = mins === 0 ? 'just now' : `${mins} min ago`;
          return {
            ...mem,
            answer: `${mem.name.toLowerCase()}: ${mem.locationText}, seen ${ago}`,
          };
        }
      }
      return null;
    },

    getMemories: () => Array.from(memoryPalace.values()),

    /**
     * Runs one 10 Hz perception & salience decision cycle.
     */
    tick({ playerPos, playerYaw, playerVel, entities, now = performance.now() }) {
      const fwdX = -Math.sin(playerYaw);
      const fwdZ = -Math.cos(playerYaw);
      const rightX = Math.cos(playerYaw);
      const rightZ = -Math.sin(playerYaw);

      const evaluated = [];
      let maxImminence = 0;

      // Include live camera detections directly into perception when Camera Mode is active
      for (let i = 0; i < liveCameraDetections.length; i++) {
        const det = liveCameraDetections[i];
        const dist = Math.max(0.3, det.depthM || 2.0);
        const imminence = clamp(1 / (1 + dist * 0.48), 0.15, 0.96);
        const isCamHazard = ['person', 'car', 'bicycle', 'motorcycle', 'bus', 'truck'].includes(det.label);
        const actionable = isCamHazard ? 0.92 : 0.62;
        const id = `cam-${det.label}`;
        const prevAnnounced = entityCooldowns.get(id) ?? -Infinity;
        const elapsedSince = now - prevAnnounced;
        const redundancy = elapsedSince < BRAIN_CONFIG.entityCooldownMs
          ? clamp(1 - elapsedSince / BRAIN_CONFIG.entityCooldownMs, 0.2, 0.9)
          : 0;
        const salience = clamp(imminence * actionable * (1 - redundancy), 0, 1);

        if (imminence > maxImminence && isCamHazard) maxImminence = imminence;

        evaluated.push({
          id,
          name: `${det.label} (cam)`,
          category: 'camera',
          dist,
          bearing: det.bearing || 'ahead',
          relAngle: det.relAngle || 0,
          imminence,
          actionability: actionable,
          redundancy,
          salience,
          isCritical: isCamHazard && dist < 1.3,
          cue: `${det.label}, ${dist.toFixed(1)} meters ${det.bearing || 'ahead'}.`,
        });
      }

      for (let i = 0; i < entities.length; i++) {
        const ent = entities[i];
        if (!ent.active) continue;

        const dx = ent.position.x - playerPos.x;
        const dz = ent.position.z - playerPos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > BRAIN_CONFIG.perceptionRangeM) continue;

        const invDist = dist > 0.001 ? 1 / dist : 1;
        const dirX = dx * invDist;
        const dirZ = dz * invDist;

        // Relative bearing angle: 0 = straight ahead, + = right, - = left
        const dotFwd = clamp(dirX * fwdX + dirZ * fwdZ, -1, 1);
        const dotRight = dirX * rightX + dirZ * rightZ;
        const relAngle = Math.atan2(dotRight, dotFwd);
        const bearing = bearingLabel(relAngle);

        // Closing speed along line of sight
        const relVx = (playerVel?.x || 0) - (ent.velocity?.x || 0);
        const relVz = (playerVel?.z || 0) - (ent.velocity?.z || 0);
        const closingSpeed = relVx * dirX + relVz * dirZ;
        const effectiveSpeed = Math.max(0.35, closingSpeed);
        const ttc = dist / effectiveSpeed;

        let imminence = clamp(1 / (1 + ttc * 0.42), 0, 1);
        if (ent.isHazard && dist < 4.5) imminence = Math.max(imminence, clamp(1 - dist / 5.2, 0.25, 0.98));
        if (ent.forceSalience) imminence = Math.max(imminence, ent.forceSalience);
        if (emergencyMode && ent.category === 'exit') imminence = Math.max(imminence, 0.92);

        const actionability = emergencyMode && ent.category === 'exit' ? 1.0 : (ent.actionable ?? 0.4);

        const prevAnnounced = entityCooldowns.get(ent.id) ?? -Infinity;
        const elapsedSince = now - prevAnnounced;
        const redundancy = elapsedSince < BRAIN_CONFIG.entityCooldownMs
          ? clamp(1 - elapsedSince / BRAIN_CONFIG.entityCooldownMs, 0.15, 0.92)
          : 0;

        const salience = clamp(imminence * actionability * (1 - redundancy), 0, 1);
        if (imminence > maxImminence && ent.isHazard) {
          maxImminence = imminence;
        }

        recordMemory(ent, dist, bearing, Date.now());

        evaluated.push({
          id: ent.id,
          name: ent.name,
          category: ent.category,
          dist,
          bearing,
          relAngle,
          imminence,
          actionability,
          redundancy,
          salience,
          isCritical: imminence >= BRAIN_CONFIG.criticalImminence && ent.isHazard,
          cue: ent.cue || `${ent.name} ${dist.toFixed(1)}m ${bearing}`,
        });
      }

      evaluated.sort((a, b) => b.salience - a.salience);
      const top = evaluated[0] || null;
      detectedCount += Math.min(evaluated.length, 3);

      // Simulate Narrator app spamming all visible objects every ~750ms
      if (now - lastNarratorTick > 750 && evaluated.length > 0) {
        lastNarratorTick = now;
        const sampleCount = Math.min(3, evaluated.length);
        for (let i = 0; i < sampleCount; i++) {
          const item = evaluated[i];
          narratorUtterances++;
          narratorFeed.unshift(`${item.name} · ${item.dist.toFixed(1)}m ${item.bearing}`);
        }
        if (narratorFeed.length > 14) narratorFeed.length = 14;
      }

      // Heart rate responds gently to proximity & emergency
      const targetHr = emergencyMode
        ? 118 + Math.sin(now * 0.006) * 5
        : 72 + maxImminence * 34 + Math.sin(now * 0.0025) * 2.2;
      heartRate += (targetHr - heartRate) * 0.12;

      let action = {
        decision: 'SILENT',
        winner: top,
        spokenLine: null,
        haptic: null,
        reason: top ? 'below salience threshold' : 'clear path',
      };

      const canSpeak = now - lastSpeechAt >= BRAIN_CONFIG.speechCooldownMs || Boolean(top?.isCritical);

      if (top && top.salience >= BRAIN_CONFIG.salienceThreshold) {
        entityCooldowns.set(top.id, now);
        const hapticIntensity = clamp(0.45 + top.salience * 0.55, 0.4, 1.0);
        const haptic = {
          relAngle: top.relAngle,
          intensity: hapticIntensity,
          pattern: top.isCritical ? [90, 40, 90] : [55],
          bearing: top.bearing,
        };

        if (canSpeak) {
          lastSpeechAt = now;
          spokenCount++;
          action = {
            decision: 'SPOKE',
            winner: top,
            spokenLine: top.cue,
            haptic,
            reason: `salience ${top.salience.toFixed(2)} >= ${BRAIN_CONFIG.salienceThreshold}`,
          };
          sentinelFeed.unshift(top.cue);
          if (sentinelFeed.length > 8) sentinelFeed.length = 8;
        } else {
          keptSilentCount++;
          action = {
            decision: 'HAPTIC',
            winner: top,
            spokenLine: null,
            haptic,
            reason: 'speech rate-limited; haptic pulse sent',
          };
        }

        silenceLog.unshift({
          ts: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          entity: top.name,
          dist: `${top.dist.toFixed(1)}m`,
          bearing: top.bearing,
          salience: top.salience.toFixed(2),
          decision: action.decision,
          reason: action.reason,
        });
      } else if (activeNavCue && canSpeak) {
        lastSpeechAt = now;
        spokenCount++;
        const navLine = activeNavCue.line;
        const haptic = { relAngle: activeNavCue.relAngle, intensity: 0.5, pattern: [40], bearing: activeNavCue.bearing };
        activeNavCue = null;
        action = {
          decision: 'SPOKE',
          winner: top,
          spokenLine: navLine,
          haptic,
          reason: 'navigation waypoint cue',
        };
        sentinelFeed.unshift(navLine);
        if (sentinelFeed.length > 8) sentinelFeed.length = 8;
        silenceLog.unshift({
          ts: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          entity: 'Route Guidance',
          dist: '-',
          bearing: haptic.bearing,
          salience: '0.68',
          decision: 'SPOKE',
          reason: 'turn-by-turn cue',
        });
      } else if (top) {
        keptSilentCount++;
        if (Math.random() < 0.18) {
          silenceLog.unshift({
            ts: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            entity: top.name,
            dist: `${top.dist.toFixed(1)}m`,
            bearing: top.bearing,
            salience: top.salience.toFixed(2),
            decision: 'SILENT',
            reason: top.redundancy > 0.3 ? 'redundant / on cooldown' : 'low imminence x actionability',
          });
        }
      } else {
        keptSilentCount++;
      }

      if (silenceLog.length > 100) silenceLog.length = 100;

      const attentionSaved =
        narratorUtterances > 0
          ? Math.max(0, Math.min(99.9, ((narratorUtterances - spokenCount) / narratorUtterances) * 100))
          : 98.0;

      return {
        entities: evaluated.slice(0, 7),
        winner: top,
        action,
        heartRate: Math.round(heartRate),
        stats: {
          spokenCount,
          detectedCount,
          keptSilentCount,
          narratorUtterances,
          attentionSaved,
        },
        silenceLog,
        narratorFeed,
        sentinelFeed,
      };
    },
  };
}
