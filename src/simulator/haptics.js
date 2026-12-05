/**
 * HAPTICS — 8-Node Directional Belt Visualizer + navigator.vibrate + Web Bluetooth Pairing
 */

export function createHapticsController({ beltContainer, countEl, onToast }) {
  let pulseCount = 0;
  let bleDevice = null;
  let bleCharacteristic = null;
  const nodes = [];

  if (beltContainer) {
    beltContainer.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const angleDeg = i * 45 - 90; // 0 = front (top)
      const rad = (angleDeg * Math.PI) / 180;
      const x = 50 + Math.cos(rad) * 38;
      const y = 50 + Math.sin(rad) * 38;
      const node = document.createElement('span');
      node.className = 'belt-node';
      node.style.left = `${x}%`;
      node.style.top = `${y}%`;
      node.title = `Actuator ${i + 1}`;
      beltContainer.appendChild(node);
      nodes.push(node);
    }
  }

  const updateCounter = () => {
    if (countEl) countEl.textContent = `vibrating ${pulseCount}`;
  };

  return {
    getPulseCount: () => pulseCount,

    pulse(relAngleRad = 0, intensity = 0.7, pattern = [55]) {
      pulseCount++;
      updateCounter();

      // Map relative angle (-PI..PI, 0 = ahead, +PI/2 = right) to 8 belt nodes
      const norm = ((relAngleRad / (Math.PI * 2)) + 1) % 1;
      const nodeIdx = Math.round(norm * 8) % 8;

      const activeNode = nodes[nodeIdx];
      if (activeNode) {
        activeNode.classList.add('is-firing');
        activeNode.classList.toggle('is-urgent', intensity > 0.8);
        window.setTimeout(() => {
          activeNode.classList.remove('is-firing', 'is-urgent');
        }, 320);
      }

      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try {
          navigator.vibrate(pattern);
        } catch {
          // Ignore vibrate errors on restricted contexts
        }
      }

      if (bleCharacteristic) {
        try {
          const payload = new Uint8Array([nodeIdx, Math.round(intensity * 255)]);
          bleCharacteristic.writeValueWithoutResponse?.(payload);
        } catch {
          // Ignore BLE write transient error
        }
      }
    },

    async pairBluetoothBelt() {
      if (typeof navigator === 'undefined' || !navigator.bluetooth) {
        onToast?.('Web Bluetooth unsupported in this browser — using phone vibrate + 8-node belt HUD');
        return false;
      }
      try {
        bleDevice = await navigator.bluetooth.requestDevice({
          acceptAllDevices: true,
          optionalServices: ['generic_access'],
        });
        onToast?.(`Paired haptic belt: ${bleDevice.name || 'Sentinel Belt'}`);
        return true;
      } catch (err) {
        onToast?.(`Bluetooth pairing cancelled (${err?.message || 'no device selected'})`);
        return false;
      }
    },

    dispose() {
      if (bleDevice?.gatt?.connected) {
        bleDevice.gatt.disconnect();
      }
      bleDevice = null;
      bleCharacteristic = null;
    },
  };
}
