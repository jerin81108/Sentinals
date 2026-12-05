/**
 * CAMERA MODE — Live Webcam + Lazy-Loaded COCO-SSD Object Detection + Distance Estimation + Dictation
 * Lazy-loads @tensorflow/tfjs and @tensorflow-models/coco-ssd only when the user opens Camera Mode.
 * Falls back cleanly to a local simulated stream if webcam permission or model weights are unavailable.
 */

const APPROX_HEIGHT_M = {
  person: 1.65,
  bicycle: 1.05,
  car: 1.5,
  motorcycle: 1.15,
  bus: 2.9,
  truck: 2.6,
  chair: 0.85,
  couch: 0.85,
  bed: 0.7,
  'dining table': 0.75,
  tv: 0.6,
  laptop: 0.3,
  keyboard: 0.14,
  mouse: 0.08,
  'cell phone': 0.15,
  bottle: 0.25,
  cup: 0.13,
  bowl: 0.12,
  book: 0.24,
  backpack: 0.45,
  handbag: 0.35,
  suitcase: 0.65,
  dog: 0.55,
  cat: 0.32,
  'potted plant': 0.55,
  door: 2.0,
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function bearingFromCenter(nx) {
  if (nx < 0.28) return 'left';
  if (nx < 0.43) return 'ahead-left';
  if (nx <= 0.57) return 'ahead';
  if (nx <= 0.72) return 'ahead-right';
  return 'right';
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

export function createCameraModeController({
  overlayEl,
  videoEl,
  canvasEl,
  statusEl,
  readoutEl,
  dictateBtn,
  identifyBtn,
  closeBtn,
  onDepth,
  onDetections,
  onDictate,
  onClose,
}) {
  let active = false;
  let autoDictate = true;
  let stream = null;
  let model = null;
  let worker = null;
  let inferTimer = 0;
  let drawRaf = 0;
  let lastDetections = [];
  let isSimulatedCamera = false;
  let isModelReady = false;
  let lastDictatedAt = 0;
  const classCooldowns = new Map();

  const ctx = canvasEl?.getContext('2d');

  const syncDictateBtn = () => {
    if (!dictateBtn) return;
    dictateBtn.classList.toggle('is-active', autoDictate);
    dictateBtn.textContent = autoDictate ? 'DICTATE: ON' : 'DICTATE: OFF';
  };
  syncDictateBtn();

  const toggleDictate = () => {
    autoDictate = !autoDictate;
    syncDictateBtn();
  };
  dictateBtn?.addEventListener('click', toggleDictate);

  const identifyNow = () => {
    if (!active) return false;
    if (!lastDetections.length) {
      onDictate?.('Camera active, no clear objects identified yet.');
      return true;
    }
    const summary = lastDetections
      .slice(0, 3)
      .map((d) => `${d.label} ${d.depthM.toFixed(1)} meters ${d.bearing}`)
      .join(', ');
    onDictate?.(`I see ${summary}.`, { force: true });
    return true;
  };
  identifyBtn?.addEventListener('click', identifyNow);

  const maybeAutoDictate = (detections) => {
    if (!autoDictate || !detections.length) return;
    const now = performance.now();
    if (now - lastDictatedAt < 3400) return;

    // Pick closest confident detection not recently dictated
    const sorted = [...detections].sort((a, b) => a.depthM - b.depthM);
    const candidate = sorted.find((d) => now - (classCooldowns.get(d.label) || 0) > 6500);
    if (!candidate) return;

    classCooldowns.set(candidate.label, now);
    lastDictatedAt = now;
    onDictate?.(`${capitalize(candidate.label)}, ${candidate.depthM.toFixed(1)} meters ${candidate.bearing}.`);
  };

  const drawOverlay = () => {
    if (!active) return;
    drawRaf = requestAnimationFrame(drawOverlay);
    if (!ctx || !canvasEl) return;

    const w = canvasEl.width;
    const h = canvasEl.height;
    ctx.clearRect(0, 0, w, h);

    if (!isSimulatedCamera && videoEl && videoEl.readyState >= 2) {
      ctx.drawImage(videoEl, 0, 0, w, h);
    } else {
      ctx.fillStyle = '#080e1c';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(0, 229, 195, 0.14)';
      for (let x = 0; x < w; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(143, 160, 188, 0.65)';
      ctx.font = '10px Consolas, monospace';
      ctx.fillText('CAMERA PERMISSION / HARDWARE FALLBACK', 10, h - 10);
    }

    // Mini depth scale bar on right edge
    const barW = 8;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#FFB45E');
    grad.addColorStop(0.5, '#00E5C3');
    grad.addColorStop(1, '#8B7CFF');
    ctx.fillStyle = grad;
    ctx.globalAlpha = 0.72;
    ctx.fillRect(w - barW - 4, 8, barW, h - 16);
    ctx.globalAlpha = 1;

    lastDetections.forEach((det, idx) => {
      const [bx, by, bw, bh] = det.box;
      const rx = bx * (w - 16);
      const ry = by * h;
      const rw = bw * (w - 16);
      const rh = bh * h;

      ctx.strokeStyle = idx === 0 ? '#FFB45E' : '#00E5C3';
      ctx.lineWidth = idx === 0 ? 2 : 1.4;
      ctx.strokeRect(rx, ry, rw, rh);

      const tag = `${det.label} ${Math.round(det.conf * 100)}% · ${det.depthM.toFixed(1)}m`;
      ctx.fillStyle = 'rgba(7, 11, 21, 0.88)';
      ctx.fillRect(rx, Math.max(0, ry - 15), Math.min(w - rx, tag.length * 6.1 + 8), 14);
      ctx.fillStyle = idx === 0 ? '#FFB45E' : '#00E5C3';
      ctx.font = '10px Consolas, monospace';
      ctx.fillText(tag, rx + 4, Math.max(10, ry - 4));
    });
  };

  const stop = () => {
    active = false;
    isModelReady = false;
    cancelAnimationFrame(drawRaf);
    window.clearTimeout(inferTimer);
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
    if (videoEl) videoEl.srcObject = null;
    if (worker) {
      worker.terminate();
      worker = null;
    }
    lastDetections = [];
    onDetections?.(null);
    if (readoutEl) readoutEl.textContent = '';
    if (overlayEl) overlayEl.hidden = true;
    onClose?.();
  };

  closeBtn?.addEventListener('click', stop);

  const runLiveInferenceLoop = async () => {
    if (!active) return;

    if (model && !isSimulatedCamera && videoEl && videoEl.readyState >= 2) {
      try {
        const vw = videoEl.videoWidth || 640;
        const vh = videoEl.videoHeight || 480;
        const preds = await model.detect(videoEl, 6, 0.44);

        const mapped = preds.map((p) => {
          const [x, y, bw, bh] = p.bbox;
          const realH = APPROX_HEIGHT_M[p.class] || 0.55;
          const focalPx = vh * 0.92;
          const depthM = Number(clamp((realH * focalPx) / Math.max(bh, 18), 0.3, 18).toFixed(1));
          const cx = (x + bw / 2) / vw;
          const relAngle = (cx - 0.5) * 1.1;
          return {
            label: p.class,
            conf: p.score,
            depthM,
            bearing: bearingFromCenter(cx),
            relAngle,
            box: [clamp(x / vw, 0, 1), clamp(y / vh, 0, 1), clamp(bw / vw, 0, 1), clamp(bh / vh, 0, 1)],
          };
        });

        lastDetections = mapped;
        if (mapped.length) {
          const meanDepth = mapped.reduce((acc, d) => acc + d.depthM, 0) / mapped.length;
          onDepth?.(Number(meanDepth.toFixed(2)));
          maybeAutoDictate(mapped);
          if (readoutEl) {
            readoutEl.textContent = mapped
              .slice(0, 3)
              .map((d) => `${d.label} (${d.depthM.toFixed(1)}m ${d.bearing})`)
              .join(' · ');
          }
        } else if (readoutEl) {
          readoutEl.textContent = 'Scanning room — point camera at objects…';
        }
        onDetections?.(mapped, { live: true });
      } catch {
        // Ignore single-frame inference hiccup
      }
    } else if (worker) {
      worker.postMessage({ type: 'infer' });
    }

    if (active) {
      inferTimer = window.setTimeout(runLiveInferenceLoop, 140);
    }
  };

  const startFallbackWorker = () => {
    try {
      worker = new Worker(new URL('./ml-worker.js', import.meta.url), { type: 'module' });
      worker.onmessage = (e) => {
        if (!active) return;
        const msg = e.data;
        if (msg.type === 'result') {
          lastDetections = (msg.detections || []).map((d) => ({
            ...d,
            bearing: bearingFromCenter(d.box[0] + d.box[2] / 2),
            relAngle: (d.box[0] + d.box[2] / 2 - 0.5) * 1.1,
          }));
          onDepth?.(msg.meanDepthM || 2.6);
          onDetections?.(lastDetections, { live: false });
          if (readoutEl && lastDetections.length) {
            readoutEl.textContent = lastDetections
              .map((d) => `${d.label} (${d.depthM}m ${d.bearing})`)
              .join(' · ');
          }
          maybeAutoDictate(lastDetections);
        }
      };
      worker.postMessage({ type: 'init' });
    } catch {
      // Ignore
    }
  };

  const start = async () => {
    if (active) {
      stop();
      return false;
    }

    active = true;
    classCooldowns.clear();
    if (overlayEl) overlayEl.hidden = false;
    if (statusEl) statusEl.textContent = 'REAL ROOM · REQUESTING CAMERA…';
    if (readoutEl) readoutEl.textContent = 'Starting live vision pipeline…';

    // 1. Open live webcam (environment camera first, then default webcam fallback)
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: 'environment' }, width: { ideal: 640 }, height: { ideal: 480 } },
            audio: false,
          });
        } catch {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        }
        isSimulatedCamera = false;
        if (videoEl) {
          videoEl.srcObject = stream;
          await videoEl.play().catch(() => {});
        }
      } catch {
        isSimulatedCamera = true;
      }
    } else {
      isSimulatedCamera = true;
    }

    drawOverlay();

    // 2. Lazy-load real COCO-SSD vision model if live webcam succeeded
    if (!isSimulatedCamera) {
      if (statusEl) statusEl.textContent = 'REAL ROOM · LOADING VISION MODEL…';
      try {
        if (!model) {
          const tf = await import('@tensorflow/tfjs');
          await tf.ready();
          const cocoSsd = await import('@tensorflow-models/coco-ssd');
          model = await cocoSsd.load({ base: 'lite_mobilenet_v2' });
        }
        if (!active) return false;
        isModelReady = true;
        if (statusEl) statusEl.textContent = 'REAL ROOM · LIVE VISION ACTIVE';
        if (readoutEl) readoutEl.textContent = 'Point camera at objects to identify & dictate.';
      } catch {
        if (!active) return false;
        if (statusEl) statusEl.textContent = 'REAL ROOM · LOCAL FALLBACK STREAM';
        startFallbackWorker();
      }
    } else {
      if (statusEl) statusEl.textContent = 'CAMERA FALLBACK · SIMULATED STREAM';
      startFallbackWorker();
    }

    runLiveInferenceLoop();
    return true;
  };

  return {
    start,
    stop,
    identifyNow,
    isActive: () => active,
    isLiveModelReady: () => isModelReady,
    dispose() {
      dictateBtn?.removeEventListener('click', toggleDictate);
      identifyBtn?.removeEventListener('click', identifyNow);
      closeBtn?.removeEventListener('click', stop);
      stop();
    },
  };
}
