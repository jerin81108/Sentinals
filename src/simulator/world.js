import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';

const VIGNETTE_GRAIN_SHADER = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uGrain: { value: 0.035 },
    uEmergency: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uGrain;
    uniform float uEmergency;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      float dist = distance(vUv, vec2(0.5));
      float vig = smoothstep(0.85, 0.25, dist);
      tex.rgb *= mix(0.65, 1.0, vig);

      float noise = (rand(vUv + fract(uTime)) - 0.5) * uGrain;
      tex.rgb += noise;

      // Emergency red edge pulse
      float edge = smoothstep(0.32, 0.72, dist);
      tex.rgb += vec3(0.45, 0.03, 0.06) * edge * uEmergency;

      gl_FragColor = tex;
    }
  `,
};

/**
 * Builds the entity dataset and static AABB colliders shared by 3D WebGL and 2D fallback worlds.
 */
function buildPlazaData() {
  const colliders = [
    { minX: -7.5, maxX: -5.5, minZ: 1.4, maxZ: 2.6 }, // bench-1
    { minX: 4.5, maxX: 6.5, minZ: -4.6, maxZ: -3.4 }, // bus-stop
    { minX: -3.7, maxX: -2.3, minZ: -2.7, maxZ: -1.3 }, // table
    { minX: -9.6, maxX: -8.4, minZ: -8.6, maxZ: -7.4 }, // pillar 1
    { minX: 8.4, maxX: 9.6, minZ: -8.6, maxZ: -7.4 }, // pillar 2
    { minX: -9.6, maxX: -8.4, minZ: 5.4, maxZ: 6.6 }, // pillar 3
    { minX: 8.4, maxX: 9.6, minZ: 5.4, maxZ: 6.6 }, // pillar 4
  ];

  const entities = [
    {
      id: 'car-1',
      name: 'Approaching Car',
      category: 'vehicle',
      position: { x: -16, y: 0.7, z: -3.2 },
      velocity: { x: 4.6, y: 0, z: 0 },
      size: { w: 3.4, h: 1.4, d: 1.8 },
      isStatic: false,
      isHazard: true,
      actionable: 1.0,
      cue: 'Vehicle approaching crossing, stop now.',
      active: true,
    },
    {
      id: 'bus-22',
      name: 'Bus 22',
      category: 'vehicle',
      position: { x: 14, y: 1.35, z: -6.2 },
      velocity: { x: -2.2, y: 0, z: 0 },
      size: { w: 5.6, h: 2.7, d: 2.2 },
      isStatic: false,
      isHazard: false,
      actionable: 0.78,
      cue: 'Bus 22 arriving, doors 10 meters ahead.',
      active: true,
    },
    {
      id: 'manhole',
      name: 'Open Manhole',
      category: 'hazard',
      position: { x: 1.2, y: 0.08, z: 7.5 },
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 1.3, h: 0.2, d: 1.3 },
      isStatic: true,
      isHazard: true,
      actionable: 0.96,
      cue: 'Open kerb drop 1.5 meters ahead, step left.',
      active: true,
    },
    {
      id: 'overhead-beam',
      name: 'Low Overhead',
      category: 'hazard',
      position: { x: -4.2, y: 1.9, z: 2.2 },
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 2.8, h: 0.5, d: 0.8 },
      isStatic: true,
      isHazard: true,
      actionable: 0.94,
      cue: 'Low overhead obstacle ahead, duck or veer right.',
      active: true,
    },
    {
      id: 'stairs',
      name: 'Stairs Down',
      category: 'hazard',
      position: { x: 3.8, y: -0.35, z: 4.2 },
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 2.6, h: 0.8, d: 3.0 },
      isStatic: true,
      isHazard: true,
      actionable: 0.92,
      cue: 'Stairs descending ahead, slow down.',
      active: true,
    },
    {
      id: 'ped-1',
      name: 'Pedestrian',
      category: 'pedestrian',
      position: { x: -2.0, y: 0.9, z: 5.0 },
      velocity: { x: 0.8, y: 0, z: -1.1 },
      size: { w: 0.7, h: 1.75, d: 0.7 },
      isStatic: false,
      isHazard: true,
      actionable: 0.72,
      cue: 'Pedestrian crossing ahead left.',
      active: true,
    },
    {
      id: 'ped-2',
      name: 'Crowd Walker',
      category: 'pedestrian',
      position: { x: 2.2, y: 0.9, z: 1.5 },
      velocity: { x: -0.7, y: 0, z: 0.9 },
      size: { w: 0.7, h: 1.75, d: 0.7 },
      isStatic: false,
      isHazard: true,
      actionable: 0.7,
      cue: 'Crowd ahead, bear right.',
      active: true,
    },
    {
      id: 'person-intent',
      name: 'Approaching Person',
      category: 'pedestrian',
      position: { x: 0.4, y: 0.9, z: 3.0 },
      velocity: { x: 0, y: 0, z: 0.8 },
      size: { w: 0.75, h: 1.8, d: 0.75 },
      isStatic: false,
      isHazard: true,
      actionable: 0.82,
      intent: 'waving',
      cue: 'Person waving ahead, friendly intent.',
      active: false,
    },
    {
      id: 'keys',
      name: 'House Keys',
      category: 'object',
      position: { x: -3.0, y: 0.86, z: -2.0 },
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 0.35, h: 0.2, d: 0.35 },
      isStatic: true,
      isHazard: false,
      actionable: 0.35,
      rememberedLocation: 'on the bench table, 4 m left',
      cue: 'Keys located on table ahead left.',
      active: true,
    },
    {
      id: 'phone',
      name: 'Phone',
      category: 'object',
      position: { x: -6.3, y: 0.56, z: 2.0 },
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 0.3, h: 0.16, d: 0.3 },
      isStatic: true,
      isHazard: false,
      actionable: 0.3,
      rememberedLocation: 'on the left bench, 6 m west',
      cue: 'Phone pinging on bench to your left.',
      active: true,
    },
    {
      id: 'pills',
      name: 'Medication Bottle',
      category: 'object',
      position: { x: -2.7, y: 0.88, z: -1.8 },
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 0.28, h: 0.32, d: 0.28 },
      isStatic: true,
      isHazard: false,
      actionable: 0.28,
      rememberedLocation: 'on the table next to keys',
      cue: 'Medication bottle: Metformin 500mg.',
      active: true,
    },
    {
      id: 'fire-alarm',
      name: 'Fire Alarm Panel',
      category: 'landmark',
      position: { x: 8.2, y: 1.4, z: -7.8 },
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 0.6, h: 0.8, d: 0.4 },
      isStatic: true,
      isHazard: false,
      actionable: 0.32,
      rememberedLocation: 'on north-east pillar',
      cue: 'Fire alarm panel.',
      active: true,
    },
    {
      id: 'exit-door',
      name: 'Exit Doorway',
      category: 'exit',
      position: { x: 0, y: 1.4, z: -15.5 },
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 2.6, h: 2.8, d: 0.6 },
      isStatic: true,
      isHazard: false,
      actionable: 0.3,
      rememberedLocation: 'north plaza exit',
      cue: 'Emergency exit straight ahead, follow route.',
      active: true,
    },
    {
      id: 'bench-1',
      name: 'Plaza Bench',
      category: 'landmark',
      position: { x: -6.5, y: 0.4, z: 2.0 },
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 2.0, h: 0.8, d: 0.9 },
      isStatic: true,
      isHazard: false,
      actionable: 0.25,
      rememberedLocation: 'west walkway bench',
      active: true,
    },
    {
      id: 'bus-stop',
      name: 'Bus Stop Shelter',
      category: 'landmark',
      position: { x: 5.5, y: 1.3, z: -4.0 },
      velocity: { x: 0, y: 0, z: 0 },
      size: { w: 2.2, h: 2.6, d: 1.3 },
      isStatic: true,
      isHazard: false,
      actionable: 0.28,
      rememberedLocation: 'east crossing shelter',
      active: true,
    },
  ];

  return { colliders, entities };
}

/**
 * 2D Top-Down Canvas Fallback when WebGL is unavailable.
 */
function createFallback2DWorld(container) {
  const { colliders, entities } = buildPlazaData();
  const canvas = document.createElement('canvas');
  canvas.className = 'sim-fallback-2d';
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let privacyShield = false;
  let routePoints = null;
  let memoryTarget = null;
  let emergency = false;
  let sonarPhase = 0;

  const resize = () => {
    canvas.width = container.clientWidth || window.innerWidth;
    canvas.height = container.clientHeight || window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  return {
    isWebGL: false,
    colliders,
    entities,
    addDynamicObject(obj) {
      entities.push(obj);
    },
    setPrivacyShield(flag) {
      privacyShield = Boolean(flag);
    },
    setLowPower() {},
    setEmergency(flag) {
      emergency = Boolean(flag);
    },
    setRoute(pts) {
      routePoints = pts;
    },
    highlightMemoryTarget(pos) {
      memoryTarget = pos;
    },
    update(dt, playerPos, playerYaw, brainResult) {
      sonarPhase = (sonarPhase + dt * 0.9) % 1;
      const w = canvas.width;
      const h = canvas.height;
      const scale = Math.min(w, h) / 42;
      const cx = w / 2;
      const cy = h / 2;

      ctx.fillStyle = '#070B15';
      ctx.fillRect(0, 0, w, h);

      // Subtle grid
      ctx.strokeStyle = emergency ? 'rgba(255,92,108,0.18)' : 'rgba(0,229,195,0.1)';
      ctx.lineWidth = 1;
      for (let gx = -18; gx <= 18; gx += 3) {
        ctx.beginPath();
        ctx.moveTo(cx + gx * scale, cy - 18 * scale);
        ctx.lineTo(cx + gx * scale, cy + 18 * scale);
        ctx.stroke();
      }
      for (let gz = -18; gz <= 18; gz += 3) {
        ctx.beginPath();
        ctx.moveTo(cx - 18 * scale, cy + gz * scale);
        ctx.lineTo(cx + 18 * scale, cy + gz * scale);
        ctx.stroke();
      }

      if (privacyShield) {
        ctx.strokeStyle = `rgba(0,229,195,${(1 - sonarPhase) * 0.65})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx + playerPos.x * scale, cy + playerPos.z * scale, sonarPhase * 16 * scale, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (routePoints?.length) {
        ctx.strokeStyle = emergency ? '#FF5C6C' : '#00E5C3';
        ctx.lineWidth = 3;
        ctx.beginPath();
        routePoints.forEach((pt, idx) => {
          const sx = cx + pt.x * scale;
          const sy = cy + pt.z * scale;
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
      }

      if (memoryTarget) {
        ctx.strokeStyle = '#8B7CFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx + playerPos.x * scale, cy + playerPos.z * scale);
        ctx.lineTo(cx + memoryTarget.x * scale, cy + memoryTarget.z * scale);
        ctx.stroke();
      }

      const winnerId = brainResult?.winner?.id;
      entities.forEach((e) => {
        if (!e.active) return;
        const sx = cx + e.position.x * scale;
        const sy = cy + e.position.z * scale;
        const isWinner = e.id === winnerId;
        ctx.strokeStyle = isWinner ? (brainResult.winner.isCritical ? '#FF5C6C' : '#FFB45E') : '#00E5C3';
        ctx.lineWidth = isWinner ? 2.5 : 1.2;
        const rw = (e.size?.w || 1) * scale;
        const rd = (e.size?.d || 1) * scale;
        ctx.strokeRect(sx - rw / 2, sy - rd / 2, rw, rd);

        ctx.fillStyle = isWinner ? '#FFB45E' : '#8FA0BC';
        ctx.font = '10px monospace';
        ctx.fillText(e.name, sx + rw / 2 + 4, sy + 3);
      });

      // Player triangle
      const px = cx + playerPos.x * scale;
      const py = cy + playerPos.z * scale;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-playerYaw);
      ctx.fillStyle = '#00E5C3';
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(7, 8);
      ctx.lineTo(-7, 8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    },
    dispose() {
      window.removeEventListener('resize', resize);
      canvas.remove();
    },
  };
}

/**
 * Main Three.js Dark Room / Plaza 3D World.
 */
export function createDarkPlazaWorld(container, { reducedMotion = false } = {}) {
  const { colliders, entities } = buildPlazaData();
  const isMobile = window.innerWidth < 768;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
  } catch {
    return createFallback2DWorld(container);
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
  renderer.setClearColor(0x04060c, 1);
  renderer.domElement.className = 'sim-canvas';
  container.appendChild(renderer.domElement);

  const labelRenderer = new CSS2DRenderer();
  labelRenderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
  labelRenderer.domElement.className = 'sim-labels';
  container.appendChild(labelRenderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x04060c, 0.055);

  const camera = new THREE.PerspectiveCamera(
    62,
    (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
    0.1,
    90
  );

  // Postprocessing: Bloom + Vignette/Grain
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight),
    reducedMotion ? 0.15 : 0.38,
    0.4,
    0.35
  );
  const vignettePass = new ShaderPass(VIGNETTE_GRAIN_SHADER);
  vignettePass.uniforms.uGrain.value = reducedMotion ? 0.0 : 0.035;
  const outputPass = new OutputPass();

  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(vignettePass);
  composer.addPass(outputPass);

  const disposables = [];
  const track = (item) => {
    disposables.push(item);
    return item;
  };

  // Very low ambient light — dark room aesthetic
  scene.add(new THREE.AmbientLight(0x16243d, 0.45));

  // World groups (toggled during Privacy Shield ultrasonic sonar mode)
  const worldGroup = new THREE.Group();
  const sonarGroup = new THREE.Group();
  sonarGroup.visible = false;
  scene.add(worldGroup);
  scene.add(sonarGroup);

  // Dark floor & perspective grid
  const floorGeo = track(new THREE.PlaneGeometry(42, 42));
  floorGeo.rotateX(-Math.PI / 2);
  const floorMat = track(new THREE.MeshStandardMaterial({ color: 0x070b15, roughness: 0.92, metalness: 0.1 }));
  worldGroup.add(new THREE.Mesh(floorGeo, floorMat));

  const grid = new THREE.GridHelper(40, 40, 0x00e5c3, 0x13223b);
  grid.position.y = 0.01;
  grid.material.opacity = 0.25;
  grid.material.transparent = true;
  worldGroup.add(grid);

  // Zebra crossing stripes
  const stripeGeo = track(new THREE.PlaneGeometry(1.4, 0.45));
  stripeGeo.rotateX(-Math.PI / 2);
  const stripeMat = track(new THREE.MeshBasicMaterial({ color: 0x00e5c3, transparent: true, opacity: 0.22 }));
  const stripeInst = new THREE.InstancedMesh(stripeGeo, stripeMat, 6);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 6; i++) {
    dummy.position.set(-5 + i * 2, 0.02, -3.2);
    dummy.updateMatrix();
    stripeInst.setMatrixAt(i, dummy.matrix);
  }
  worldGroup.add(stripeInst);

  // Instanced Pillars + Volumetric Streetlight Cones
  const pillarCoords = [
    [-9, -8],
    [9, -8],
    [-9, 6],
    [9, 6],
  ];
  const pillarGeo = track(new THREE.BoxGeometry(1.1, 4.4, 1.1));
  const pillarMat = track(new THREE.MeshStandardMaterial({ color: 0x0c1322, roughness: 0.8 }));
  const pillarInst = new THREE.InstancedMesh(pillarGeo, pillarMat, pillarCoords.length);
  const coneGeo = track(new THREE.ConeGeometry(2.6, 5.2, 24, 1, true));
  const coneMat = track(
    new THREE.MeshBasicMaterial({
      color: 0x00e5c3,
      transparent: true,
      opacity: 0.055,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  const coneInst = new THREE.InstancedMesh(coneGeo, coneMat, pillarCoords.length);

  const pillarEdgeGeo = track(new THREE.EdgesGeometry(pillarGeo));
  const tealEdgeMat = track(new THREE.LineBasicMaterial({ color: 0x00e5c3, transparent: true, opacity: 0.55 }));

  pillarCoords.forEach(([px, pz], idx) => {
    dummy.position.set(px, 2.2, pz);
    dummy.updateMatrix();
    pillarInst.setMatrixAt(idx, dummy.matrix);

    const edge = new THREE.LineSegments(pillarEdgeGeo, tealEdgeMat);
    edge.position.set(px, 2.2, pz);
    worldGroup.add(edge);

    dummy.position.set(px, 2.6, pz);
    dummy.updateMatrix();
    coneInst.setMatrixAt(idx, dummy.matrix);
  });
  worldGroup.add(pillarInst);
  worldGroup.add(coneInst);

  // Table landmark (holds keys + pills)
  const tableGeo = track(new THREE.BoxGeometry(1.4, 0.8, 1.4));
  const tableMat = track(new THREE.MeshStandardMaterial({ color: 0x101a2e }));
  const tableMesh = new THREE.Mesh(tableGeo, tableMat);
  tableMesh.position.set(-3.0, 0.4, -2.0);
  tableMesh.add(new THREE.LineSegments(track(new THREE.EdgesGeometry(tableGeo)), tealEdgeMat));
  worldGroup.add(tableMesh);

  // Depth-colored point overlay for perceptual depth feel
  const ptCount = isMobile ? 600 : 1400;
  const ptPos = new Float32Array(ptCount * 3);
  const ptCol = new Float32Array(ptCount * 3);
  for (let i = 0; i < ptCount; i++) {
    const x = (Math.random() - 0.5) * 34;
    const z = (Math.random() - 0.5) * 34;
    const y = 0.05 + Math.random() * 0.25;
    ptPos[i * 3] = x;
    ptPos[i * 3 + 1] = y;
    ptPos[i * 3 + 2] = z;
    const near = Math.max(0, 1 - Math.hypot(x, z) / 22);
    ptCol[i * 3] = 0.0;
    ptCol[i * 3 + 1] = 0.45 + near * 0.45;
    ptCol[i * 3 + 2] = 0.55 + near * 0.3;
  }
  const depthPtGeo = track(new THREE.BufferGeometry());
  depthPtGeo.setAttribute('position', new THREE.BufferAttribute(ptPos, 3));
  depthPtGeo.setAttribute('color', new THREE.BufferAttribute(ptCol, 3));
  const depthPtMat = track(
    new THREE.PointsMaterial({ size: 0.08, vertexColors: true, transparent: true, opacity: 0.55 })
  );
  worldGroup.add(new THREE.Points(depthPtGeo, depthPtMat));

  // Build entity 3D meshes + teal bounding boxes + CSS2D distance labels + sonar blips
  const attachEntityVisuals = (ent) => {
    const w = ent.size?.w || 0.8;
    const h = ent.size?.h || 0.8;
    const d = ent.size?.d || 0.8;
    const geo =
      ent.category === 'pedestrian'
        ? track(new THREE.CapsuleGeometry(0.28, 1.05, 4, 10))
        : track(new THREE.BoxGeometry(w, h, d));
    const mat = track(
      new THREE.MeshStandardMaterial({
        color: ent.category === 'exit' ? 0x0e2a24 : 0x0c1426,
        emissive: ent.id === 'fire-alarm' ? 0x3b0d14 : 0x000000,
        roughness: 0.7,
      })
    );
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(ent.position.x, ent.position.y, ent.position.z);

    const boxGeo = track(new THREE.BoxGeometry(w + 0.08, h + 0.08, d + 0.08));
    const edgeGeo = track(new THREE.EdgesGeometry(boxGeo));
    const boxMat = track(new THREE.LineBasicMaterial({ color: 0x00e5c3, transparent: true, opacity: 0.72 }));
    const boxWire = new THREE.LineSegments(edgeGeo, boxMat);
    mesh.add(boxWire);

    const labelDiv = document.createElement('div');
    labelDiv.className = 'sim-entity-label';
    labelDiv.textContent = ent.name;
    const labelObj = new CSS2DObject(labelDiv);
    labelObj.position.set(0, h * 0.55 + 0.25, 0);
    mesh.add(labelObj);

    worldGroup.add(mesh);

    // Sonar echo blip for Privacy Shield mode
    const blipGeo = track(new THREE.SphereGeometry(0.22, 10, 10));
    const blipMat = track(new THREE.MeshBasicMaterial({ color: 0x00e5c3, transparent: true, opacity: 0.15 }));
    const blip = new THREE.Mesh(blipGeo, blipMat);
    blip.position.set(ent.position.x, 0.35, ent.position.z);
    sonarGroup.add(blip);

    ent._mesh = mesh;
    ent._boxMat = boxMat;
    ent._labelEl = labelDiv;
    ent._blip = blip;
  };

  entities.forEach(attachEntityVisuals);

  // Highest-salience amber/danger pulsing marker
  const markerGeo = track(new THREE.RingGeometry(0.55, 0.72, 32));
  markerGeo.rotateX(-Math.PI / 2);
  const markerMat = track(
    new THREE.MeshBasicMaterial({ color: 0xffb45e, side: THREE.DoubleSide, transparent: true, opacity: 0 })
  );
  const winnerMarker = new THREE.Mesh(markerGeo, markerMat);
  worldGroup.add(winnerMarker);

  // Navigation / Exit ground route line
  const routeGeo = track(new THREE.BufferGeometry());
  const routeMat = track(new THREE.LineBasicMaterial({ color: 0x00e5c3, transparent: true, opacity: 0 }));
  const routeLine = new THREE.Line(routeGeo, routeMat);
  worldGroup.add(routeLine);

  // Memory Palace highlight beam
  const memLineGeo = track(new THREE.BufferGeometry());
  const memLineMat = track(new THREE.LineBasicMaterial({ color: 0x8b7cff, transparent: true, opacity: 0 }));
  const memLine = new THREE.Line(memLineGeo, memLineMat);
  worldGroup.add(memLine);

  // Ultrasonic sonar rings expanding from player
  const sonarRings = [0, 0.33, 0.66].map((offset) => {
    const rGeo = track(new THREE.RingGeometry(0.9, 1.0, 48));
    rGeo.rotateX(-Math.PI / 2);
    const rMat = track(
      new THREE.MeshBasicMaterial({ color: 0x00e5c3, side: THREE.DoubleSide, transparent: true, opacity: 0 })
    );
    const rMesh = new THREE.Mesh(rGeo, rMat);
    rMesh.userData.offset = offset;
    sonarGroup.add(rMesh);
    return rMesh;
  });

  let privacyShield = false;
  let lowPower = false;
  let emergency = false;
  let memoryTarget = null;
  let routePoints = null;
  let elapsed = 0;

  const resize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    const nextDpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 2);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(nextDpr);
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
    labelRenderer.setSize(w, h);
  };
  window.addEventListener('resize', resize);

  return {
    isWebGL: true,
    colliders,
    entities,

    addDynamicObject(obj) {
      entities.push(obj);
      attachEntityVisuals(obj);
    },

    setPrivacyShield(flag) {
      privacyShield = Boolean(flag);
      worldGroup.visible = !privacyShield;
      sonarGroup.visible = privacyShield;
      labelRenderer.domElement.style.opacity = privacyShield ? '0.15' : '1';
    },

    setLowPower(flag) {
      lowPower = Boolean(flag);
      resize();
    },

    setEmergency(flag) {
      emergency = Boolean(flag);
      routeMat.color.setHex(emergency ? 0xff5c6c : 0x00e5c3);
    },

    setRoute(pts) {
      routePoints = pts;
      if (!pts?.length) {
        routeMat.opacity = 0;
        return;
      }
      const flat = [];
      pts.forEach((p) => flat.push(p.x, 0.08, p.z));
      routeGeo.setAttribute('position', new THREE.Float32BufferAttribute(flat, 3));
      routeMat.opacity = 0.92;
    },

    highlightMemoryTarget(pos) {
      memoryTarget = pos;
      memLineMat.opacity = pos ? 0.9 : 0;
    },

    update(dt, playerPos, playerYaw, playerPitch, brainResult) {
      elapsed += dt;
      vignettePass.uniforms.uTime.value = elapsed;
      vignettePass.uniforms.uEmergency.value = emergency ? 0.45 + 0.35 * Math.sin(elapsed * 8) : 0;

      camera.position.set(playerPos.x, playerPos.y, playerPos.z);
      camera.rotation.order = 'YXZ';
      camera.rotation.y = playerYaw;
      camera.rotation.x = playerPitch;

      // Update moving entities
      const winnerId = brainResult?.winner?.id;
      const isCrit = Boolean(brainResult?.winner?.isCritical);

      for (let i = 0; i < entities.length; i++) {
        const ent = entities[i];
        if (ent._mesh) ent._mesh.visible = ent.active;
        if (ent._blip) ent._blip.visible = ent.active;
        if (!ent.active) continue;

        if (!ent.isStatic) {
          ent.position.x += (ent.velocity.x || 0) * dt;
          ent.position.z += (ent.velocity.z || 0) * dt;
          if (ent.id === 'car-1' && ent.position.x > 18) ent.position.x = -18;
          if (ent.id === 'bus-22' && ent.position.x < -18) ent.position.x = 18;
          if (ent.category === 'pedestrian') {
            if (Math.abs(ent.position.x) > 10) ent.velocity.x *= -1;
            if (Math.abs(ent.position.z) > 10) ent.velocity.z *= -1;
          }
        }

        const dist = Math.hypot(ent.position.x - playerPos.x, ent.position.z - playerPos.z);
        if (ent._mesh) {
          const walkBob = ent.category === 'pedestrian' && !reducedMotion ? Math.abs(Math.sin(elapsed * 6 + i)) * 0.06 : 0;
          ent._mesh.position.set(ent.position.x, ent.position.y + walkBob, ent.position.z);

          const isWinner = ent.id === winnerId;
          if (ent._boxMat) {
            ent._boxMat.color.setHex(isWinner ? (isCrit ? 0xff5c6c : 0xffb45e) : 0x00e5c3);
            ent._boxMat.opacity = dist < 20 ? (isWinner ? 1.0 : 0.45) : 0.12;
          }
          if (ent._labelEl) {
            ent._labelEl.textContent = `${ent.name} · ${dist.toFixed(1)}m`;
            ent._labelEl.classList.toggle('is-winner', isWinner);
            ent._labelEl.classList.toggle('is-critical', isWinner && isCrit);
            ent._labelEl.style.opacity = dist < 16 ? '1' : '0';
          }
        }

        if (ent._blip && privacyShield) {
          ent._blip.position.set(ent.position.x, 0.35, ent.position.z);
          const echo = Math.max(0.1, 1 - Math.abs(((elapsed * 7) % 16) - dist) / 2.2);
          ent._blip.material.opacity = echo;
          ent._blip.material.color.setHex(ent.id === winnerId ? 0xffb45e : 0x00e5c3);
        }
      }

      // Winner ground pulse ring
      if (brainResult?.winner) {
        const wEnt = entities.find((e) => e.id === winnerId);
        if (wEnt) {
          winnerMarker.position.set(wEnt.position.x, 0.06, wEnt.position.z);
          const s = reducedMotion ? 1.1 : 0.9 + Math.sin(elapsed * 6) * 0.25;
          winnerMarker.scale.set(s, s, 1);
          markerMat.color.setHex(isCrit ? 0xff5c6c : 0xffb45e);
          markerMat.opacity = 0.85;
        }
      } else {
        markerMat.opacity = 0;
      }

      // Memory highlight line
      if (memoryTarget) {
        memLineGeo.setAttribute(
          'position',
          new THREE.Float32BufferAttribute(
            [playerPos.x, 0.25, playerPos.z, memoryTarget.x, memoryTarget.y + 0.2, memoryTarget.z],
            3
          )
        );
      }

      // Route dynamic start from player
      if (routePoints?.length) {
        const flat = [playerPos.x, 0.08, playerPos.z];
        routePoints.forEach((p) => flat.push(p.x, 0.08, p.z));
        routeGeo.setAttribute('position', new THREE.Float32BufferAttribute(flat, 3));
      }

      // Sonar expanding rings
      if (privacyShield) {
        sonarRings.forEach((ring) => {
          const cycle = (elapsed * 0.45 + ring.userData.offset) % 1;
          const rScale = 0.4 + cycle * 16;
          ring.position.set(playerPos.x, 0.08, playerPos.z);
          ring.scale.set(rScale, rScale, 1);
          ring.material.opacity = (1 - cycle) * 0.65;
        });
      }

      if (lowPower || reducedMotion) {
        renderer.render(scene, camera);
      } else {
        composer.render();
      }
      labelRenderer.render(scene, camera);
    },

    dispose() {
      window.removeEventListener('resize', resize);
      for (const item of disposables) {
        if (typeof item.dispose === 'function') item.dispose();
      }
      composer.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      labelRenderer.domElement.remove();
    },
  };
}
