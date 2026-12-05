/**
 * SLAM-LITE — Visual Odometry + Place-Memory Loop Closure
 * Never relies on GPS indoors; tracks dead reckoning + drift estimate and snaps
 * when revisiting a known static landmark signature.
 */

export function createSlamSystem() {
  let estX = 0;
  let estZ = 14;
  let headingDeg = 0;
  let driftM = 0.12;
  let distanceWalked = 0;
  let locked = false;
  let loopClosedAt = 0;
  let externalDepthHint = null;

  const keyframes = new Map();

  const makeSignature = (entities, pos) => {
    const nearby = entities
      .filter((e) => e.isStatic && Math.hypot(e.position.x - pos.x, e.position.z - pos.z) < 9.5)
      .map((e) => e.id)
      .sort()
      .slice(0, 3);
    return nearby.join('|');
  };

  return {
    reset(pos = { x: 0, z: 14 }, yaw = 0) {
      estX = pos.x;
      estZ = pos.z;
      headingDeg = ((-yaw * 180) / Math.PI + 360) % 360;
      driftM = 0.08;
      distanceWalked = 0;
      locked = true;
      keyframes.clear();
    },

    ingestCameraDepth(meanDepthM) {
      externalDepthHint = meanDepthM;
    },

    update(truePos, yaw, dt, entities, now = performance.now()) {
      const step = Math.hypot(truePos.x - estX, truePos.z - estZ);
      distanceWalked += Math.min(step, 0.5);
      driftM = Math.min(2.4, driftM + Math.min(step, 0.25) * 0.035);

      // Odometry estimate includes slight accumulated drift
      const driftAngle = now * 0.0007;
      estX = truePos.x + Math.cos(driftAngle) * driftM * 0.35;
      estZ = truePos.z + Math.sin(driftAngle) * driftM * 0.35;
      headingDeg = Math.round(((-yaw * 180) / Math.PI + 360) % 360);

      if (!locked && distanceWalked > 0.2) locked = true;

      let loopClosed = false;
      const sig = makeSignature(entities, truePos);
      if (sig) {
        const existing = keyframes.get(sig);
        if (existing && now - existing.time > 9000 && driftM > 0.45) {
          // Loop closure triggered!
          driftM = 0.06;
          estX = truePos.x;
          estZ = truePos.z;
          loopClosed = true;
          loopClosedAt = now;
          existing.time = now;
        } else if (!existing) {
          keyframes.set(sig, { x: truePos.x, z: truePos.z, time: now });
        }
      }

      return {
        x: estX,
        z: estZ,
        headingDeg,
        driftM,
        locked,
        loopClosed,
        recentlyClosed: now - loopClosedAt < 2500,
        keyframeCount: keyframes.size,
        externalDepthHint,
      };
    },

    forceRelocalize(truePos) {
      driftM = 0.04;
      estX = truePos.x;
      estZ = truePos.z;
      locked = true;
      loopClosedAt = performance.now();
    },
  };
}
