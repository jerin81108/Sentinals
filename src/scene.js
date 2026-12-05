import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/**
 * Tunable parameters for the Sentinel 3D background.
 * Documented in README.md for quick visual adjustments.
 */
export const SCENE_CONFIG = {
  desktopParticles: 4000,
  mobileParticles: 1500,
  bokehCount: 42,
  bloomStrength: 0.58,
  bloomRadius: 0.45,
  bloomThreshold: 0.22,
  maxDPR: 2,
  parallaxStrength: 0.55,
  parallaxLerp: 0.05,
  orbBaseScale: 0.65,
};

// Palette constants matching CSS design tokens
const COLORS = {
  bg: 0x070b15,
  teal: new THREE.Color('#00E5C3'),
  amber: new THREE.Color('#FFB45E'),
  violet: new THREE.Color('#8B7CFF'),
  danger: new THREE.Color('#FF5A65'),
};

/**
 * Compact deterministic 2D simplex-style gradient noise for the S4 terrain mesh.
 */
function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise2D(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm2D(x, y) {
  let v = 0;
  let amp = 0.5;
  let freq = 1.0;
  for (let i = 0; i < 3; i++) {
    v += amp * (valueNoise2D(x * freq, y * freq) * 2 - 1);
    freq *= 2.05;
    amp *= 0.5;
  }
  return v;
}

/**
 * Generates a soft radial glow texture in memory (zero network asset dependency).
 */
function createRadialTexture(innerColor, outerColor) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.4, outerColor);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const POINTS_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uNoise;
  uniform float uCalm;
  uniform float uProgress;
  uniform float uPixelRatio;

  attribute vec3 aLanePos;
  attribute vec3 aTerrainPos;
  attribute vec3 aGlobePos;
  attribute vec3 aStarPos;
  attribute vec3 aSeed;
  attribute float aLaneGroup;
  attribute float aGlobeAngle;

  varying float vAlpha;
  varying float vNoiseMix;
  varying float vHueShift;
  varying float vHighlight;

  // Smooth band weight around a target section index
  float band(float p, float center, float width) {
    return smoothstep(center - width, center, p) * (1.0 - smoothstep(center, center + width, p));
  }

  void main() {
    // Morph weights across the 8 sections (0..7)
    float wLane = smoothstep(0.35, 1.0, uProgress) * (1.0 - smoothstep(1.65, 2.35, uProgress));
    float wTerrain = band(uProgress, 3.0, 0.85);
    float wGlobe = band(uProgress, 4.0, 0.85);
    float wStars = smoothstep(6.15, 7.0, uProgress);

    // Base street tunnel position with gentle forward drift
    vec3 basePos = position;
    basePos.z = mod(basePos.z + uTime * (1.4 + uNoise * 2.2) + 28.0, 56.0) - 28.0;

    // Blend smoothly toward current section formation
    vec3 pos = basePos;
    pos = mix(pos, aLanePos, wLane * 0.92);
    pos = mix(pos, aTerrainPos, wTerrain * 0.95);
    pos = mix(pos, aGlobePos, wGlobe * 0.95);
    pos = mix(pos, aStarPos, wStars * 0.95);

    // S5 Globe: expand outward gently with progress around 4.0
    float globeExpand = 1.0 + wGlobe * 0.14 * sin(uTime * 0.6);
    pos = mix(pos, pos * globeExpand, wGlobe);

    // S1 & Narrator mode jitter
    float jitterAmp = uNoise * (0.42 + 0.25 * sin(uTime * 6.0 + aSeed.x * 18.0));
    pos.x += sin(uTime * 7.5 + aSeed.y * 24.0) * jitterAmp;
    pos.y += cos(uTime * 6.8 + aSeed.z * 21.0) * jitterAmp;
    pos.z += sin(uTime * 5.2 + aSeed.x * 15.0) * jitterAmp * 0.6;

    // Subtle organic breathing in calm states
    pos.y += sin(uTime * 0.9 + aSeed.x * 6.28) * 0.05 * (1.0 - wStars * 0.7);

    // S2 Chosen hazard lane highlight (lane index 2 = center-right hazard lane)
    float isChosenLane = step(1.5, aLaneGroup) * step(aLaneGroup, 2.5);
    float silencePhase = smoothstep(0.85, 1.25, uProgress) * (1.0 - smoothstep(1.55, 2.0, uProgress));
    float laneDim = mix(1.0, mix(0.18, 1.6, isChosenLane), silencePhase * uCalm);

    // S5 Contracting <1% served sliver along globe azimuth
    float sliverWidth = mix(0.65, 0.055, smoothstep(3.5, 4.35, uProgress));
    float angleDiff = abs(aGlobeAngle - mod(uTime * 0.18, 6.28318));
    angleDiff = min(angleDiff, 6.28318 - angleDiff);
    float inSliver = 1.0 - smoothstep(sliverWidth * 0.5, sliverWidth, angleDiff);
    float globeDim = mix(1.0, mix(0.32, 1.7, inSliver), wGlobe);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = mix(22.0, 32.0, aSeed.z);
    baseSize *= mix(1.0, 1.35, isChosenLane * silencePhase * uCalm);
    baseSize *= mix(1.0, 1.45, inSliver * wGlobe);
    gl_PointSize = clamp(baseSize * uPixelRatio / max(-mvPosition.z, 1.5), 1.5, 14.0);

    // Brightness: subdued in noisy S1, crisp in calm lanes, faded starfield in S8
    float flicker = 0.55 + 0.45 * sin(uTime * 11.0 + aSeed.y * 40.0);
    float noisyAlpha = mix(0.58, 0.28 + 0.35 * flicker, uNoise);
    vAlpha = noisyAlpha * laneDim * globeDim * mix(1.0, 0.42, wStars);
    vNoiseMix = uNoise * (0.45 + 0.55 * step(0.45, aSeed.x));
    vHueShift = wGlobe * inSliver;
    vHighlight = max(isChosenLane * silencePhase * uCalm, inSliver * wGlobe);
  }
`;

const POINTS_FRAGMENT_SHADER = /* glsl */ `
  uniform float uHue;
  uniform float uCalm;

  varying float vAlpha;
  varying float vNoiseMix;
  varying float vHueShift;
  varying float vHighlight;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.05, d);

    vec3 teal = vec3(0.0, 0.898, 0.765);
    vec3 violet = vec3(0.545, 0.486, 1.0);
    vec3 amber = vec3(1.0, 0.706, 0.369);
    vec3 danger = vec3(1.0, 0.35, 0.4);

    vec3 calmCol = mix(teal, violet, clamp(uHue, 0.0, 1.0) * 0.65);
    vec3 noisyCol = mix(amber, danger, vNoiseMix);
    vec3 col = mix(calmCol, noisyCol, vNoiseMix * (1.0 - uCalm * 0.45));
    col = mix(col, amber, vHueShift * 0.75);
    col += vec3(0.18, 0.22, 0.25) * vHighlight;

    gl_FragColor = vec4(col, soft * vAlpha);
  }
`;

/**
 * Creates and manages the full-screen Three.js background scene.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {{ reducedMotion?: boolean }} options
 */
export function createSentinelScene(canvas, { reducedMotion = false } = {}) {
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? SCENE_CONFIG.mobileParticles : SCENE_CONFIG.desktopParticles;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    // Graceful no-WebGL fallback: CSS gradient remains visible behind content
    canvas.style.display = 'none';
    return {
      uniforms: {
        uNoise: { value: 0 },
        uCalm: { value: 1 },
        uHue: { value: 0 },
        uProgress: { value: 0 },
      },
      cameraState: { x: 0, y: 0, z: 12, rotY: 0 },
      setNarratorMode() {},
      resize() {},
      dispose() {},
    };
  }

  const dpr = Math.min(window.devicePixelRatio || 1, SCENE_CONFIG.maxDPR);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(COLORS.bg, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(COLORS.bg, 0.028);

  const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 140);
  camera.position.set(0, 0.6, 12);

  // Post-processing with UnrealBloomPass
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    SCENE_CONFIG.bloomStrength,
    SCENE_CONFIG.bloomRadius,
    SCENE_CONFIG.bloomThreshold
  );
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);

  // Shared animation uniforms driven by GSAP ScrollTrigger + mode toggle
  const uniforms = {
    uTime: { value: 0 },
    uNoise: { value: 0.9 },
    uCalm: { value: 0.1 },
    uHue: { value: 0.0 },
    uProgress: { value: 0.0 },
    uPixelRatio: { value: dpr },
  };

  // Camera state tweened by GSAP master timeline
  const cameraState = {
    x: 0,
    y: 0.6,
    z: 12.5,
    lookX: 0,
    lookY: 0,
    lookZ: -4,
  };

  let narratorOverride = false;
  const disposables = [];
  const track = (obj) => {
    disposables.push(obj);
    return obj;
  };

  // ------------------------------------------------------------------------
  // 1. Main 4000-point Field (Street Tunnel -> Lanes -> Terrain -> Globe -> Stars)
  // ------------------------------------------------------------------------
  const positions = new Float32Array(particleCount * 3);
  const lanePositions = new Float32Array(particleCount * 3);
  const terrainPositions = new Float32Array(particleCount * 3);
  const globePositions = new Float32Array(particleCount * 3);
  const starPositions = new Float32Array(particleCount * 3);
  const seeds = new Float32Array(particleCount * 3);
  const laneGroups = new Float32Array(particleCount);
  const globeAngles = new Float32Array(particleCount);

  const laneX = [-5.4, -2.4, 1.4, 4.8]; // 4 parallel sidewalk/traffic lanes; lane 2 = chosen hazard
  const gridCols = Math.ceil(Math.sqrt(particleCount));

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    const r1 = hash2(i, 1.13);
    const r2 = hash2(i, 7.41);
    const r3 = hash2(i, 19.7);

    seeds[i3] = r1;
    seeds[i3 + 1] = r2;
    seeds[i3 + 2] = r3;

    // Base: sparse street-like depth tunnel
    const isFloorRail = i % 3 !== 0;
    if (isFloorRail) {
      const side = (i % 4) - 1.5;
      positions[i3] = side * 3.1 + (r1 - 0.5) * 0.9;
      positions[i3 + 1] = -2.2 + (r2 - 0.5) * 0.55;
      positions[i3 + 2] = (r3 - 0.5) * 56;
    } else {
      const angle = r1 * Math.PI * 2;
      const rad = 3.6 + r2 * 7.5;
      positions[i3] = Math.cos(angle) * rad;
      positions[i3 + 1] = Math.sin(angle) * rad * 0.65 + 0.4;
      positions[i3 + 2] = (r3 - 0.5) * 56;
    }

    // S2: Calm parallel lanes
    const group = i % 4;
    laneGroups[i] = group;
    lanePositions[i3] = laneX[group] + (r1 - 0.5) * 0.28;
    lanePositions[i3 + 1] = -1.6 + (r2 - 0.5) * 0.14;
    lanePositions[i3 + 2] = (r3 - 0.5) * 44;

    // S4: Displaced terrain depth map
    const gx = ((i % gridCols) / gridCols - 0.5) * 20;
    const gz = (Math.floor(i / gridCols) / gridCols - 0.5) * 20 - 2;
    const gy = fbm2D(gx * 0.28, gz * 0.28) * 1.9 - 1.5;
    terrainPositions[i3] = gx;
    terrainPositions[i3 + 1] = gy;
    terrainPositions[i3 + 2] = gz;

    // S5: Fibonacci sphere globe (2.2B)
    const y = 1 - (i / (particleCount - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = i * 2.399963229728653; // golden angle
    const globeR = 4.25;
    globePositions[i3] = Math.cos(phi) * radiusAtY * globeR;
    globePositions[i3 + 1] = y * globeR;
    globePositions[i3 + 2] = Math.sin(phi) * radiusAtY * globeR - 1.5;
    const az = Math.atan2(globePositions[i3 + 2] + 1.5, globePositions[i3]);
    globeAngles[i] = az < 0 ? az + Math.PI * 2 : az;

    // S8: Near-still wide starfield
    starPositions[i3] = (r1 - 0.5) * 42;
    starPositions[i3 + 1] = (r2 - 0.5) * 24;
    starPositions[i3 + 2] = -4 - r3 * 36;
  }

  const pointsGeo = track(new THREE.BufferGeometry());
  pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pointsGeo.setAttribute('aLanePos', new THREE.BufferAttribute(lanePositions, 3));
  pointsGeo.setAttribute('aTerrainPos', new THREE.BufferAttribute(terrainPositions, 3));
  pointsGeo.setAttribute('aGlobePos', new THREE.BufferAttribute(globePositions, 3));
  pointsGeo.setAttribute('aStarPos', new THREE.BufferAttribute(starPositions, 3));
  pointsGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
  pointsGeo.setAttribute('aLaneGroup', new THREE.BufferAttribute(laneGroups, 1));
  pointsGeo.setAttribute('aGlobeAngle', new THREE.BufferAttribute(globeAngles, 1));

  const pointsMat = track(
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: POINTS_VERTEX_SHADER,
      fragmentShader: POINTS_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );

  const pointCloud = new THREE.Points(pointsGeo, pointsMat);
  scene.add(pointCloud);

  // ------------------------------------------------------------------------
  // 2. Perspective Street Tunnel Grid Lines
  // ------------------------------------------------------------------------
  const gridGroup = new THREE.Group();
  const railGeo = track(new THREE.BufferGeometry());
  const railVertices = [];
  for (let x = -9; x <= 9; x += 3) {
    railVertices.push(x, -2.35, -30, x, -2.35, 16);
  }
  for (let z = -30; z <= 16; z += 4) {
    railVertices.push(-9, -2.35, z, 9, -2.35, z);
  }
  railGeo.setAttribute('position', new THREE.Float32BufferAttribute(railVertices, 3));
  const railMat = track(
    new THREE.LineBasicMaterial({
      color: 0x00e5c3,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
    })
  );
  gridGroup.add(new THREE.LineSegments(railGeo, railMat));
  scene.add(gridGroup);

  // ------------------------------------------------------------------------
  // 3. S1 & Narrator Mode Bokeh Sprites
  // ------------------------------------------------------------------------
  const bokehTex = track(createRadialTexture('rgba(255,180,94,0.8)', 'rgba(255,90,101,0.18)'));
  const bokehGroup = new THREE.Group();
  const bokehSprites = [];
  for (let i = 0; i < SCENE_CONFIG.bokehCount; i++) {
    const mat = track(
      new THREE.SpriteMaterial({
        map: bokehTex,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const sprite = new THREE.Sprite(mat);
    const s = 0.8 + hash2(i, 3.3) * 2.2;
    sprite.scale.set(s, s, 1);
    sprite.position.set(
      (hash2(i, 9.1) - 0.5) * 20,
      (hash2(i, 12.7) - 0.5) * 10,
      (hash2(i, 21.4) - 0.5) * 22 - 4
    );
    sprite.userData.phase = hash2(i, 5.5) * Math.PI * 2;
    bokehGroup.add(sprite);
    bokehSprites.push(sprite);
  }
  scene.add(bokehGroup);

  // ------------------------------------------------------------------------
  // 4. The Sentinel Orb (Centerpiece)
  // ------------------------------------------------------------------------
  const orbGroup = new THREE.Group();
  orbGroup.position.set(0, 0.25, -1.5);

  const orbCoreGeo = track(new THREE.IcosahedronGeometry(SCENE_CONFIG.orbBaseScale, 2));
  const orbCoreMat = track(
    new THREE.MeshBasicMaterial({
      color: 0x00e5c3,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    })
  );
  const orbCore = new THREE.Mesh(orbCoreGeo, orbCoreMat);
  orbGroup.add(orbCore);

  const orbInnerGeo = track(new THREE.SphereGeometry(SCENE_CONFIG.orbBaseScale * 0.52, 24, 24));
  const orbInnerMat = track(
    new THREE.MeshBasicMaterial({
      color: 0x00e5c3,
      transparent: true,
      opacity: 0.9,
    })
  );
  const orbInner = new THREE.Mesh(orbInnerGeo, orbInnerMat);
  orbGroup.add(orbInner);

  const haloTex = track(createRadialTexture('rgba(0,229,195,0.65)', 'rgba(139,124,255,0.18)'));
  const orbHaloMat = track(
    new THREE.SpriteMaterial({
      map: haloTex,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const orbHalo = new THREE.Sprite(orbHaloMat);
  orbHalo.scale.set(4.5, 4.5, 1);
  orbGroup.add(orbHalo);
  scene.add(orbGroup);

  // ------------------------------------------------------------------------
  // 5. S2: Four Sequential Pulse Rings (WATCH, SCORE, DECIDE, ACT)
  // ------------------------------------------------------------------------
  const s2RingsGroup = new THREE.Group();
  s2RingsGroup.position.copy(orbGroup.position);
  const s2Rings = [];
  const s2RingColors = [0x00e5c3, 0xffb45e, 0x8fa0bc, 0x8b7cff];
  for (let i = 0; i < 4; i++) {
    const rGeo = track(new THREE.RingGeometry(1.1 + i * 0.55, 1.15 + i * 0.55, 64));
    const rMat = track(
      new THREE.MeshBasicMaterial({
        color: s2RingColors[i],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      })
    );
    const mesh = new THREE.Mesh(rGeo, rMat);
    s2RingsGroup.add(mesh);
    s2Rings.push(mesh);
  }
  scene.add(s2RingsGroup);

  // ------------------------------------------------------------------------
  // 6. S3: Three Orbiting User Orbs (Violet, Teal, Amber)
  // ------------------------------------------------------------------------
  const userOrbsGroup = new THREE.Group();
  const userOrbDefs = [
    { color: 0x8b7cff, offset: 0 },
    { color: 0x00e5c3, offset: (Math.PI * 2) / 3 },
    { color: 0xffb45e, offset: (Math.PI * 4) / 3 },
  ];
  const userOrbs = userOrbDefs.map((def) => {
    const geo = track(new THREE.SphereGeometry(0.32, 20, 20));
    const mat = track(
      new THREE.MeshBasicMaterial({
        color: def.color,
        transparent: true,
        opacity: 0,
      })
    );
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData.offset = def.offset;
    userOrbsGroup.add(mesh);
    return mesh;
  });
  scene.add(userOrbsGroup);

  // ------------------------------------------------------------------------
  // 7. S4: Wireframe Terrain + YOLO Bounding Boxes + Scan Sweep
  // ------------------------------------------------------------------------
  const terrainGroup = new THREE.Group();
  const planeGeo = track(new THREE.PlaneGeometry(20, 20, 38, 38));
  planeGeo.rotateX(-Math.PI / 2);
  const posAttr = planeGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const px = posAttr.getX(i);
    const pz = posAttr.getZ(i) - 2;
    posAttr.setZ(i, pz);
    posAttr.setY(i, fbm2D(px * 0.28, pz * 0.28) * 1.9 - 1.5);
  }
  planeGeo.computeVertexNormals();

  const terrainMat = track(
    new THREE.MeshBasicMaterial({
      color: 0x00e5c3,
      wireframe: true,
      transparent: true,
      opacity: 0,
    })
  );
  const terrainMesh = new THREE.Mesh(planeGeo, terrainMat);
  terrainGroup.add(terrainMesh);

  // YOLO-style flashing 3D bounding boxes
  const boxCoords = [
    { x: -3.2, y: -0.4, z: -2.0, w: 1.2, h: 1.6, d: 1.2, color: 0x00e5c3 },
    { x: 2.4, y: -0.6, z: -3.5, w: 1.8, h: 1.2, d: 2.2, color: 0xffb45e },
    { x: 0.3, y: -0.5, z: -6.0, w: 1.0, h: 1.8, d: 1.0, color: 0x8b7cff },
    { x: -4.8, y: -0.7, z: -5.4, w: 1.5, h: 1.1, d: 1.5, color: 0x00e5c3 },
  ];
  const yoloBoxes = boxCoords.map((b, idx) => {
    const bGeo = track(new THREE.BoxGeometry(b.w, b.h, b.d));
    const edges = track(new THREE.EdgesGeometry(bGeo));
    const eMat = track(
      new THREE.LineBasicMaterial({
        color: b.color,
        transparent: true,
        opacity: 0,
      })
    );
    const boxLine = new THREE.LineSegments(edges, eMat);
    boxLine.position.set(b.x, b.y, b.z);
    boxLine.userData.phase = idx * 1.3;
    terrainGroup.add(boxLine);
    return boxLine;
  });

  // Scanning line sweep
  const scanLineGeo = track(new THREE.PlaneGeometry(20, 0.16));
  scanLineGeo.rotateX(-Math.PI / 2);
  const scanLineMat = track(
    new THREE.MeshBasicMaterial({
      color: 0x00e5c3,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    })
  );
  const scanLine = new THREE.Mesh(scanLineGeo, scanLineMat);
  terrainGroup.add(scanLine);
  scene.add(terrainGroup);

  // ------------------------------------------------------------------------
  // 8. S6: Three Concentric Radar Rings (NOW / NEXT / PLATFORM)
  // ------------------------------------------------------------------------
  const radarGroup = new THREE.Group();
  radarGroup.rotation.x = -Math.PI * 0.36;
  radarGroup.position.set(0, -0.4, -1.5);
  const radarDefs = [0x00e5c3, 0xffb45e, 0x8b7cff];
  const radarRings = radarDefs.map((col, idx) => {
    const geo = track(new THREE.RingGeometry(1.5, 1.58, 72));
    const mat = track(
      new THREE.MeshBasicMaterial({
        color: col,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      })
    );
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData.offset = idx * 0.33;
    radarGroup.add(mesh);
    return mesh;
  });
  scene.add(radarGroup);

  // ------------------------------------------------------------------------
  // 9. S7: Haptic Belt Ring of 8 Pulsing Nodes
  // ------------------------------------------------------------------------
  const beltGroup = new THREE.Group();
  beltGroup.position.copy(orbGroup.position);
  beltGroup.rotation.set(0.55, 0.2, 0);

  const beltTorusGeo = track(new THREE.TorusGeometry(2.35, 0.025, 12, 72));
  const beltTorusMat = track(
    new THREE.MeshBasicMaterial({
      color: 0xffb45e,
      transparent: true,
      opacity: 0,
    })
  );
  beltGroup.add(new THREE.Mesh(beltTorusGeo, beltTorusMat));

  const beltNodes = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const nGeo = track(new THREE.SphereGeometry(0.11, 14, 14));
    const nMat = track(
      new THREE.MeshBasicMaterial({
        color: i === 2 ? 0x00e5c3 : 0xffb45e,
        transparent: true,
        opacity: 0,
      })
    );
    const node = new THREE.Mesh(nGeo, nMat);
    node.position.set(Math.cos(angle) * 2.35, Math.sin(angle) * 2.35, 0);
    node.userData.index = i;
    beltGroup.add(node);
    beltNodes.push(node);
  }
  scene.add(beltGroup);

  // ------------------------------------------------------------------------
  // 10. S8: Faint Teal Horizon Line at the Top
  // ------------------------------------------------------------------------
  const horizonGeo = track(new THREE.BufferGeometry());
  horizonGeo.setAttribute('position', new THREE.Float32BufferAttribute([-24, 3.6, -10, 24, 3.6, -10], 3));
  const horizonMat = track(
    new THREE.LineBasicMaterial({
      color: 0x00e5c3,
      transparent: true,
      opacity: 0,
    })
  );
  const horizonLine = new THREE.Line(horizonGeo, horizonMat);
  scene.add(horizonLine);

  // ------------------------------------------------------------------------
  // Mouse Parallax & Visibility Lifecycle
  // ------------------------------------------------------------------------
  const targetMouse = { x: 0, y: 0 };
  const currentMouse = { x: 0, y: 0 };

  const onPointerMove = (e) => {
    targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const nextDpr = Math.min(window.devicePixelRatio || 1, SCENE_CONFIG.maxDPR);
    uniforms.uPixelRatio.value = nextDpr;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(nextDpr);
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  };
  window.addEventListener('resize', resize);

  // Helper to compute smooth band weights per section index
  const bandWeight = (p, center, width = 0.75) => {
    const d = Math.abs(p - center);
    return Math.max(0, 1 - d / width);
  };

  let rafId = 0;
  let isPaused = false;
  const clock = new THREE.Clock();

  const renderFrame = () => {
    if (isPaused) return;
    rafId = requestAnimationFrame(renderFrame);

    const elapsed = reducedMotion ? 0 : clock.getElapsedTime();
    uniforms.uTime.value = elapsed;

    const p = uniforms.uProgress.value;
    const wS1 = bandWeight(p, 0, 0.85);
    const wS2 = bandWeight(p, 1, 0.85);
    const wS3 = bandWeight(p, 2, 0.85);
    const wS4 = bandWeight(p, 3, 0.85);
    const wS5 = bandWeight(p, 4, 0.85);
    const wS6 = bandWeight(p, 5, 0.85);
    const wS7 = bandWeight(p, 6, 0.85);
    const wS8 = Math.max(0, Math.min(1, (p - 6.15) / 0.85));

    // Apply S2 Narrator override cleanly if active
    const effectiveNoise = narratorOverride ? 1.0 : uniforms.uNoise.value;
    const effectiveCalm = narratorOverride ? 0.05 : uniforms.uCalm.value;

    // Lerped mouse parallax
    if (!reducedMotion) {
      currentMouse.x += (targetMouse.x - currentMouse.x) * SCENE_CONFIG.parallaxLerp;
      currentMouse.y += (targetMouse.y - currentMouse.y) * SCENE_CONFIG.parallaxLerp;
    }

    // Camera positioning (disabled sweep if reducedMotion)
    const camX = reducedMotion ? 0 : cameraState.x + currentMouse.x * SCENE_CONFIG.parallaxStrength;
    const camY = reducedMotion ? 0.6 : cameraState.y + currentMouse.y * SCENE_CONFIG.parallaxStrength * 0.6;
    const camZ = reducedMotion ? 12.5 : cameraState.z;
    camera.position.set(camX, camY, camZ);
    camera.lookAt(cameraState.lookX, cameraState.lookY, cameraState.lookZ);

    // Street tunnel grid visibility (S1 + S2)
    railMat.opacity = Math.max(0, (1 - wS4 - wS5 - wS8) * 0.14);

    // S1 & Narrator Bokeh sprites
    const bokehOpacity = Math.max(wS1 * 0.35, narratorOverride ? 0.42 : 0);
    bokehGroup.visible = bokehOpacity > 0.01;
    if (bokehGroup.visible) {
      for (let i = 0; i < bokehSprites.length; i++) {
        const sp = bokehSprites[i];
        const flicker = 0.6 + 0.4 * Math.sin(elapsed * 4.5 + sp.userData.phase);
        sp.material.opacity = bokehOpacity * flicker;
      }
    }

    // Sentinel Orb: color transitions from teal -> violet in S2 SILENCE -> gentle breathe in S8
    const orbColor = COLORS.teal.clone().lerp(COLORS.violet, uniforms.uHue.value * 0.9);
    if (narratorOverride) orbColor.lerp(COLORS.amber, 0.65);
    orbCoreMat.color.copy(orbColor);
    orbInnerMat.color.copy(orbColor);
    orbCore.rotation.y = elapsed * 0.35;
    orbCore.rotation.x = elapsed * 0.2;
    const breathe = 1 + Math.sin(elapsed * (wS8 > 0.3 ? 1.1 : 2.2)) * 0.06;
    orbGroup.scale.setScalar(breathe * (1 - wS5 * 0.45));
    orbGroup.visible = wS5 < 0.85;

    // S2 Four Sequence Rings
    s2RingsGroup.visible = wS2 > 0.02 && !narratorOverride;
    if (s2RingsGroup.visible) {
      for (let i = 0; i < s2Rings.length; i++) {
        const pulse = Math.max(0, Math.sin(elapsed * 2.2 - i * 0.9));
        s2Rings[i].material.opacity = wS2 * (0.18 + pulse * 0.45);
        const s = 1 + pulse * 0.12;
        s2Rings[i].scale.set(s, s, 1);
      }
    }

    // S3 Three Orbiting User Orbs
    userOrbsGroup.visible = wS3 > 0.02;
    if (userOrbsGroup.visible) {
      for (let i = 0; i < userOrbs.length; i++) {
        const orb = userOrbs[i];
        const a = elapsed * 0.45 + orb.userData.offset;
        orb.position.set(Math.cos(a) * 3.4, Math.sin(a * 0.8) * 0.85, Math.sin(a) * 3.4 - 1.5);
        orb.material.opacity = wS3 * 0.88;
      }
    }

    // S4 Terrain Wireframe + YOLO Bounding Boxes + Scan Sweep
    terrainGroup.visible = wS4 > 0.02;
    if (terrainGroup.visible) {
      terrainMat.opacity = wS4 * 0.28;
      scanLineMat.opacity = wS4 * 0.65;
      scanLine.position.set(0, -0.8, ((elapsed * 3.5) % 18) - 10);
      for (let i = 0; i < yoloBoxes.length; i++) {
        const box = yoloBoxes[i];
        const flash = Math.sin(elapsed * 4.2 + box.userData.phase) > -0.2 ? 0.85 : 0.2;
        box.material.opacity = wS4 * flash;
      }
    }

    // S5 Slow globe rotation applied to points group only during S5
    pointCloud.rotation.y = wS5 * elapsed * 0.14;

    // S6 Concentric Radar Rings
    radarGroup.visible = wS6 > 0.02;
    if (radarGroup.visible) {
      for (let i = 0; i < radarRings.length; i++) {
        const ring = radarRings[i];
        const cycle = (elapsed * 0.35 + ring.userData.offset) % 1;
        const scale = 0.6 + cycle * 2.8;
        ring.scale.set(scale, scale, 1);
        ring.material.opacity = wS6 * (1 - cycle) * 0.72;
      }
    }

    // S7 Haptic Belt Ring of 8 Pulsing Nodes
    beltGroup.visible = wS7 > 0.02;
    if (beltGroup.visible) {
      beltTorusMat.opacity = wS7 * 0.45;
      beltGroup.rotation.z = elapsed * 0.25;
      for (let i = 0; i < beltNodes.length; i++) {
        const node = beltNodes[i];
        const activePulse = Math.max(0.25, Math.sin(elapsed * 4.0 - i * 0.75));
        node.material.opacity = wS7 * (0.4 + activePulse * 0.6);
        const ns = 0.85 + activePulse * 0.55;
        node.scale.setScalar(ns);
      }
    }

    // S8 Faint Teal Horizon Line
    horizonMat.opacity = wS8 * 0.55;

    // Override uniforms only when Narrator mode toggle is explicitly active
    if (narratorOverride) {
      uniforms.uNoise.value = 1.0;
      uniforms.uCalm.value = 0.05;
    }

    composer.render();
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      isPaused = true;
      cancelAnimationFrame(rafId);
    } else {
      isPaused = false;
      clock.getDelta();
      renderFrame();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  renderFrame();

  return {
    uniforms,
    cameraState,
    setNarratorMode(isNarrator) {
      narratorOverride = isNarrator;
      uniforms.uNoise.value = isNarrator ? 1.0 : 0.06;
      uniforms.uCalm.value = isNarrator ? 0.05 : 1.0;
    },
    resize,
    dispose() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);

      for (const item of disposables) {
        if (typeof item.dispose === 'function') item.dispose();
      }
      composer.dispose();
      renderer.dispose();
    },
  };
}
