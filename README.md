# SENTINEL — Cinematic Pitch Deck

Scroll-driven 8-section pitch deck for **SENTINEL** (*"silence-first, because attention is the scarce resource"*), built with **Vite**, **Vanilla ES Modules**, **Three.js**, **GSAP + ScrollTrigger**, and **Lenis**.

## Setup & Run

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## File Structure

- `index.html` — Semantic 8-section markup, HUD chrome, preloader, and font fallbacks
- `src/styles.css` — Design tokens, glass cards, responsive grid, and reduced-motion rules
- `src/main.js` — App bootstrap, custom cursor + magnetic card tilt, keyboard nav, S2 mode toggle
- `src/lenis.js` — Lenis smooth scroll (`lerp: 0.08`) synced to `ScrollTrigger`
- `src/scene.js` — Fixed full-screen Three.js background, custom `ShaderMaterial`, and `UnrealBloomPass`
- `src/animations.js` — Preloader, master 3D ScrollTrigger timeline, section pinning, counters, and typewriter
- `public/qr.png` — Scannable QR code pointing to `https://sanju-zxt.github.io/sentinel-prototype`

## Tuning Scene Parameters

Edit `SCENE_CONFIG` at the top of `src/scene.js`:

- `desktopParticles` (`4000`) / `mobileParticles` (`1500`): Adjust point cloud density for target hardware.
- `bokehCount` (`42`): Number of blurred noise sprites visible in Section 01 and Narrator Mode.
- `bloomStrength` (`0.58`), `bloomRadius` (`0.45`), `bloomThreshold` (`0.22`): Controls `UnrealBloomPass` glow intensity.
- `maxDPR` (`2`): Caps device pixel ratio to keep 60fps on high-DPI displays.
- `parallaxStrength` (`0.55`) & `parallaxLerp` (`0.05`): Mouse parallax amplitude and smoothing.
- `orbBaseScale` (`0.65`): Radius of the central Sentinel orb.
