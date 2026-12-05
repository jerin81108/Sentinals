# SENTINEL — Pitch Deck & Dark Room Simulator

8-section cinematic pitch deck (`/`) + interactive first-person **Dark Room Simulator** (`/simulator`), built with **Vite**, **Vanilla JS (ES Modules)**, **Three.js**, **GSAP + ScrollTrigger (Flip, MotionPath)**, **Lenis**, **onnxruntime-web**, and **vite-plugin-pwa**.

> *"silence-first, because attention is the scarce resource"*

---

## Run & Build

```bash
npm install
npm run dev
```

Production build & preview:

```bash
npm run build
npm run preview
```

### Deploying to GitHub Pages / Vercel

- **Vercel / Netlify (root `/`)**: `npm run build` and publish `dist/` with SPA fallback (`/* -> /index.html`) so `/simulator` resolves cleanly on hard refresh (hash fallback `#/simulator` is also supported).
- **GitHub Pages (subpath `/sentinel-prototype/`)**:
  ```bash
  # PowerShell
  $env:VITE_BASE="/sentinel-prototype/"; npm run build
  ```
  Or in bash: `VITE_BASE=/sentinel-prototype/ npm run build`.

---

## Tuning the Salience Threshold & 3D Scene

### Salience Brain (`src/simulator/sentinel-brain.js`)

Edit `BRAIN_CONFIG`:

- `salienceThreshold` (`0.36`): Minimum `imminence * actionability * (1 - redundancy)` required for Sentinel to act. Lower = more chatty; higher = stricter silence.
- `criticalImminence` (`0.78`): Imminence level that bypasses speech rate-limiting and turns the 3D hazard marker `--danger` (`#FF5C6C`).
- `speechCooldownMs` (`3800`): Minimum milliseconds between non-critical spoken lines.
- `entityCooldownMs` (`8000`): Per-entity redundancy suppression window.

### Pitch Deck 3D Scene (`src/deck/scene.js`)

Edit `SCENE_CONFIG`:

- `desktopParticles` (`4000`) / `mobileParticles` (`1500`)
- `bloomStrength` (`0.58`), `bloomRadius` (`0.45`), `bloomThreshold` (`0.22`)
- `maxDPR` (`2`), `parallaxStrength` (`0.55`), `parallaxLerp` (`0.05`)

---

## Simulator Control Cheat Sheet

| Key / Control | Action |
| :--- | :--- |
| `W A S D` / `ArrowUp` `ArrowDown` | Walk with smoothed acceleration & AABB collision |
| `Q` `E` / `ArrowLeft` `ArrowRight` / Drag | Turn / look around corners |
| `1` – `9` | Run scripted scenarios (1 Car, 2 Manhole, 3 Crowd, 4 Overhead, 5 Stairs, 6 Bus 22, 7 Keys, 8 Body-Language Intent, 9 SLAM Re-localize) |
| `0` | Toggle Auto Tour (hands-free plaza walk; stops on any key press) |
| `N` | Toggle Turn-by-Turn Ground Navigation |
| `F` | Fire Alarm Emergency Mode (red pulsing edge, WebAudio alarm, bright exit route) |
| `M` | Drop carried object (logged to Memory Palace) |
| `R` | Cycle Scan Mode (or **Identify Now** when live Camera Mode is active) |
| `C` | Clap-then-whistle Phone Finder (WebAudio analyser + sonar ping fallback) |
| `V` | Open / Close Silent Communication modal (type-to-speak) |
| `B` | Pair Web Bluetooth haptic belt (falls back to `navigator.vibrate` + 8-node belt HUD) |
| `DD` / Double-tap anywhere | Uplink Remote Pilot (GSAP MotionPath handshake + anonymized feed + pilot chat) |
| `?` | Open Help modal (focus-trapped) |
| `🎥 CAMERA` | Live webcam + lazy-loaded COCO-SSD object detector, metric depth estimation, `DICTATE: ON/OFF` auto-narration, and `IDENTIFY NOW` |
| `🎙️ VOICE` | Web Speech API voice commands (`"what do you see"`, `"where are my keys"`, `"run demo 6"`, `"guide me"`, `"start navigation"`, `"emergency"`) |
| `PRIVACY SHIELD` | Frosted ultrasonic sonar mode (expanding rings + echo blips) |
| `LOW POWER` | Disables bloom/grain composer and caps DPR at 1 |

---

## Test Checklist

- [ ] **Key bindings**: Test `WASD`, `Q/E`, `Arrows`, `1`–`9`, `0`, `N`, `F`, `M`, `R`, `C`, `V`, `B`, `DD`, `?`.
- [ ] **Scenarios 1–9**: Confirm each triggers its GSAP clip-reveal title card, repositions/activates target entities, and logs salience decisions.
- [ ] **Privacy Shield**: Toggle `PRIVACY SHIELD`; confirm HUD reads `SENSOR: ULTRASOUND`, frosted banner appears, and 3D world switches to sonar rings + echo blips.
- [ ] **Camera Fallback**: Click `🎥 CAMERA`; verify `"REAL ROOM · YOLOV8 MODEL LOADING…"` appears, transitions cleanly to live/simulated bounding boxes + depth bar without uncaught errors, and `✕` stops tracks/worker.
- [ ] **Route Transitions**: Click `RUN IT`, Slide 04 `Try the simulator`, Slide 08 `LAUNCH SIMULATOR`, and Slide 08 QR card -> verify GSAP iris collapse, clean Three.js disposal, simulator launch, and `EXIT TO DECK` clean return.
- [ ] **Reduced Motion**: Enable `prefers-reduced-motion: reduce`; verify pinning/bloom/shake/iris transitions degrade gracefully and static layout remains usable.
