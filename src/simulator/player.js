/**
 * PLAYER — First-person controller with smoothed acceleration, head-bob,
 * AABB static collision resolution, mouse/touch drag look, virtual joystick, and Auto Tour.
 */

const EYE_HEIGHT = 1.66;
const PLAYER_RADIUS = 0.42;

export function createPlayerController({ canvasEl, joystickEl, colliders, onManualInput, reducedMotion }) {
  const position = { x: 0, y: EYE_HEIGHT, z: 14 };
  const velocity = { x: 0, z: 0 };
  let yaw = 0; // 0 looks toward -Z
  let pitch = -0.04;
  let headBobPhase = 0;
  let autoTour = false;
  let tourIndex = 0;

  const tourWaypoints = [
    { x: 0, z: 8 },
    { x: -3.2, z: 1.5 },
    { x: -3.0, z: -6.5 },
    { x: 2.8, z: -8.5 },
    { x: 4.5, z: 1.5 },
    { x: 0, z: 11.5 },
  ];

  const keys = new Set();
  const touchMove = { x: 0, y: 0 };

  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let activeTouchLookId = null;

  const cancelAutoTour = () => {
    if (autoTour) {
      autoTour = false;
      onManualInput?.();
    }
  };

  const onKeyDown = (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'q', 'e', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      keys.add(k);
      cancelAutoTour();
    }
  };

  const onKeyUp = (e) => {
    keys.delete(e.key.toLowerCase());
  };

  const onPointerDown = (e) => {
    if (e.target !== canvasEl) return;
    if (e.pointerType === 'touch') {
      if (e.clientX > window.innerWidth * 0.38) {
        activeTouchLookId = e.pointerId;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
      }
      return;
    }
    dragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
  };

  const onPointerMove = (e) => {
    if (e.pointerType === 'touch') {
      if (e.pointerId === activeTouchLookId) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        yaw -= dx * 0.0045;
        pitch = Math.max(-0.55, Math.min(0.45, pitch - dy * 0.0035));
      }
      return;
    }
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    yaw -= dx * 0.004;
    pitch = Math.max(-0.55, Math.min(0.45, pitch - dy * 0.003));
  };

  const onPointerUp = (e) => {
    if (e.pointerId === activeTouchLookId) activeTouchLookId = null;
    dragging = false;
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp);

  // Touch left virtual joystick
  let joyCleanup = () => {};
  if (joystickEl) {
    const knob = joystickEl.querySelector('.joystick-knob');
    let joyPointerId = null;

    const updateJoy = (clientX, clientY) => {
      const rect = joystickEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxR = rect.width * 0.36;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      const clamped = Math.min(dist, maxR);
      const ang = Math.atan2(dy, dx);
      const nx = dist > 0 ? Math.cos(ang) * (clamped / maxR) : 0;
      const ny = dist > 0 ? Math.sin(ang) * (clamped / maxR) : 0;
      touchMove.x = nx;
      touchMove.y = ny;
      if (knob) knob.style.transform = `translate(${nx * maxR}px, ${ny * maxR}px)`;
    };

    const onJoyDown = (e) => {
      e.stopPropagation();
      joyPointerId = e.pointerId;
      joystickEl.setPointerCapture?.(e.pointerId);
      cancelAutoTour();
      updateJoy(e.clientX, e.clientY);
    };

    const onJoyMove = (e) => {
      if (e.pointerId !== joyPointerId) return;
      updateJoy(e.clientX, e.clientY);
    };

    const onJoyUp = (e) => {
      if (e.pointerId !== joyPointerId) return;
      joyPointerId = null;
      touchMove.x = 0;
      touchMove.y = 0;
      if (knob) knob.style.transform = '';
    };

    joystickEl.addEventListener('pointerdown', onJoyDown);
    joystickEl.addEventListener('pointermove', onJoyMove);
    joystickEl.addEventListener('pointerup', onJoyUp);
    joystickEl.addEventListener('pointercancel', onJoyUp);

    joyCleanup = () => {
      joystickEl.removeEventListener('pointerdown', onJoyDown);
      joystickEl.removeEventListener('pointermove', onJoyMove);
      joystickEl.removeEventListener('pointerup', onJoyUp);
      joystickEl.removeEventListener('pointercancel', onJoyUp);
    };
  }

  const resolveCollisions = (nx, nz) => {
    let x = Math.max(-17.5, Math.min(17.5, nx));
    let z = Math.max(-17.5, Math.min(17.5, nz));

    for (let i = 0; i < colliders.length; i++) {
      const box = colliders[i];
      const closestX = Math.max(box.minX, Math.min(x, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(z, box.maxZ));
      const dx = x - closestX;
      const dz = z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < PLAYER_RADIUS * PLAYER_RADIUS) {
        const dist = Math.sqrt(distSq) || 0.001;
        const push = PLAYER_RADIUS - dist;
        x += (dx / dist) * push;
        z += (dz / dist) * push;
      }
    }
    return { x, z };
  };

  return {
    position,
    velocity,
    getYaw: () => yaw,
    getPitch: () => pitch,
    isAutoTour: () => autoTour,

    setAutoTour(flag) {
      autoTour = Boolean(flag);
      if (autoTour) tourIndex = 0;
    },

    teleport(x, z, nextYaw = yaw) {
      position.x = x;
      position.z = z;
      position.y = EYE_HEIGHT;
      velocity.x = 0;
      velocity.z = 0;
      yaw = nextYaw;
    },

    update(dt) {
      const clampedDt = Math.min(dt, 0.05);
      let inputFwd = 0;
      let inputStrafe = 0;
      let turn = 0;

      if (autoTour) {
        const target = tourWaypoints[tourIndex];
        const dx = target.x - position.x;
        const dz = target.z - position.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1.1) {
          tourIndex = (tourIndex + 1) % tourWaypoints.length;
        } else {
          const desiredYaw = Math.atan2(-dx, -dz);
          let diff = desiredYaw - yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          yaw += diff * Math.min(1, clampedDt * 2.5);
          inputFwd = 0.72;
        }
      } else {
        if (keys.has('w') || keys.has('arrowup')) inputFwd += 1;
        if (keys.has('s') || keys.has('arrowdown')) inputFwd -= 1;
        if (keys.has('d')) inputStrafe += 1;
        if (keys.has('a')) inputStrafe -= 1;
        if (keys.has('q') || keys.has('arrowleft')) turn += 1;
        if (keys.has('e') || keys.has('arrowright')) turn -= 1;

        if (Math.abs(touchMove.y) > 0.05) inputFwd = -touchMove.y;
        if (Math.abs(touchMove.x) > 0.05) inputStrafe = touchMove.x;
      }

      yaw += turn * 1.9 * clampedDt;

      const fwdX = -Math.sin(yaw);
      const fwdZ = -Math.cos(yaw);
      const rightX = Math.cos(yaw);
      const rightZ = -Math.sin(yaw);

      const moveSpeed = 4.4;
      const len = Math.hypot(inputFwd, inputStrafe);
      const normFwd = len > 1 ? inputFwd / len : inputFwd;
      const normStrafe = len > 1 ? inputStrafe / len : inputStrafe;

      const targetVx = (fwdX * normFwd + rightX * normStrafe) * moveSpeed;
      const targetVz = (fwdZ * normFwd + rightZ * normStrafe) * moveSpeed;

      const accel = 1 - Math.exp(-10 * clampedDt);
      velocity.x += (targetVx - velocity.x) * accel;
      velocity.z += (targetVz - velocity.z) * accel;

      const nextX = position.x + velocity.x * clampedDt;
      const nextZ = position.z + velocity.z * clampedDt;
      const resolved = resolveCollisions(nextX, nextZ);
      position.x = resolved.x;
      position.z = resolved.z;

      const speed = Math.hypot(velocity.x, velocity.z);
      if (!reducedMotion && speed > 0.2) {
        headBobPhase += clampedDt * speed * 2.4;
        position.y = EYE_HEIGHT + Math.sin(headBobPhase) * 0.032;
      } else {
        position.y += (EYE_HEIGHT - position.y) * 0.15;
      }
    },

    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      joyCleanup();
    },
  };
}
