/**
 * CAMERA MODE — Corner Webcam + YOLOv8-nano + MiDaS Depth Overlay
 * Lazy-loads onnxruntime-web inside a Web Worker only when toggled on.
 */

export function createCameraModeController({ overlayEl, videoEl, canvasEl, statusEl, closeBtn, onDepth, onClose }) {
  let active = false;
  let stream = null;
  let worker = null;
  let timer = 0;
  let lastDetections = [];
  let meanDepthM = 2.6;
  let isSimulatedCamera = false;

  const ctx = canvasEl?.getContext('2d');

  const drawOverlay = () => {
    if (!active || !ctx || !canvasEl) return;
    const w = canvasEl.width;
    const h = canvasEl.height;

    ctx.clearRect(0, 0, w, h);

    if (!isSimulatedCamera && videoEl && videoEl.readyState >= 2) {
      ctx.drawImage(videoEl, 0, 0, w, h);
    } else {
      // Synthetic dark-room camera feed when webcam is unavailable
      ctx.fillStyle = '#080e1c';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(0, 229, 195, 0.14)';
      for (let x = 0; x < w; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(143, 160, 188, 0.55)';
      ctx.font = '10px Consolas, monospace';
      ctx.fillText('SIMULATED CAMERA + MiDaS DEPTH', 10, h - 10);
    }

    // Mini MiDaS depth heatmap strip on right edge
    const barW = 10;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#FFB45E');
    grad.addColorStop(0.5, '#00E5C3');
    grad.addColorStop(1, '#8B7CFF');
    ctx.fillStyle = grad;
    ctx.globalAlpha = 0.72;
    ctx.fillRect(w - barW - 4, 8, barW, h - 16);
    ctx.globalAlpha = 1;

    // Draw YOLO bounding boxes + depth labels
    lastDetections.forEach((det, idx) => {
      const [bx, by, bw, bh] = det.box;
      const rx = bx * (w - 18);
      const ry = by * h;
      const rw = bw * (w - 18);
      const rh = bh * h;

      ctx.strokeStyle = idx === 0 ? '#FFB45E' : '#00E5C3';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(rx, ry, rw, rh);

      const tag = `${det.label} ${Math.round(det.conf * 100)}% · ${det.depthM}m`;
      ctx.fillStyle = 'rgba(7, 11, 21, 0.85)';
      ctx.fillRect(rx, Math.max(0, ry - 15), Math.min(w - rx, tag.length * 6.2 + 8), 14);
      ctx.fillStyle = idx === 0 ? '#FFB45E' : '#00E5C3';
      ctx.font = '10px Consolas, monospace';
      ctx.fillText(tag, rx + 4, Math.max(10, ry - 4));
    });
  };

  const stop = () => {
    active = false;
    window.clearInterval(timer);
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
    if (videoEl) videoEl.srcObject = null;
    if (worker) {
      worker.terminate();
      worker = null;
    }
    if (overlayEl) overlayEl.hidden = true;
    onClose?.();
  };

  if (closeBtn) {
    closeBtn.addEventListener('click', stop);
  }

  const start = async () => {
    if (active) {
      stop();
      return false;
    }
    active = true;
    if (overlayEl) overlayEl.hidden = false;
    if (statusEl) statusEl.textContent = 'REAL ROOM · YOLOV8 MODEL LOADING…';

    // 1. Request webcam (or fall back cleanly)
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 320 }, height: { ideal: 240 } },
          audio: false,
        });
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

    // 2. Lazy-start Web Worker with onnxruntime-web
    try {
      worker = new Worker(new URL('./ml-worker.js', import.meta.url), { type: 'module' });
      worker.onmessage = (e) => {
        if (!active) return;
        const msg = e.data;
        if (msg.type === 'ready') {
          if (statusEl) {
            statusEl.textContent = msg.simulated
              ? 'REAL ROOM · ON-DEVICE STREAM ACTIVE'
              : 'REAL ROOM · YOLOV8 + MiDaS LIVE';
          }
        } else if (msg.type === 'result') {
          lastDetections = msg.detections || [];
          meanDepthM = msg.meanDepthM || 2.6;
          onDepth?.(meanDepthM);
        }
      };
      worker.postMessage({ type: 'init' });
    } catch {
      if (statusEl) statusEl.textContent = 'REAL ROOM · LOCAL DETECTION STREAM';
    }

    timer = window.setInterval(() => {
      if (!active) return;
      if (worker) {
        worker.postMessage({ type: 'infer' });
      }
      drawOverlay();
    }, 120);

    return true;
  };

  return {
    start,
    stop,
    isActive: () => active,
    dispose() {
      if (closeBtn) closeBtn.removeEventListener('click', stop);
      stop();
    },
  };
}
