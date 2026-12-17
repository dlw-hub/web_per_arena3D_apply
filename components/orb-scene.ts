import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const TAU = Math.PI * 2;

class SphericalCurve extends THREE.Curve<THREE.Vector3> {
  constructor(
    private radius: number,
    private phase: number,
    private orientation: THREE.Quaternion,
    private variation = 0.26,
  ) {
    super();
  }

  getPoint(t: number, target = new THREE.Vector3()) {
    const angle = t * TAU;
    const latitude = this.variation * Math.sin(3 * angle + this.phase) + 0.12 * Math.cos(2 * angle - this.phase);
    const radius = this.radius + 0.145 * Math.sin(2 * angle + this.phase) + 0.06 * Math.cos(5 * angle + this.phase);

    return target.set(
      radius * Math.cos(angle) * Math.cos(latitude),
      radius * Math.sin(latitude),
      radius * Math.sin(angle) * Math.cos(latitude),
    ).applyQuaternion(this.orientation);
  }
}

function orientation(x: number, y: number, z: number) {
  return new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));
}

function ribbonGeometry(curve: SphericalCurve, width: number, phase: number) {
  const segments = 240;
  const halfWidth = width / 2;
  const halfDepth = 0.042;
  const bevel = 0.027;
  const section = [
    [-halfWidth + bevel, -halfDepth], [halfWidth - bevel, -halfDepth],
    [halfWidth, -halfDepth + bevel], [halfWidth, halfDepth - bevel],
    [halfWidth - bevel, halfDepth], [-halfWidth + bevel, halfDepth],
    [-halfWidth, halfDepth - bevel], [-halfWidth, -halfDepth + bevel],
  ];
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const edges: THREE.Vector3[][] = [[], []];

  for (let index = 0; index < segments; index++) {
    const t = index / segments;
    const centre = curve.getPoint(t);
    const tangent = curve.getPoint(t + 0.0002).sub(curve.getPoint(t - 0.0002)).normalize();
    const radial = centre.clone().normalize();
    const side = new THREE.Vector3().crossVectors(tangent, radial).normalize();
    const normal = new THREE.Vector3().crossVectors(side, tangent).normalize();
    const tilt = 0.42 * Math.sin(t * TAU * 2 + phase) + 0.31 * Math.cos(t * TAU * 3 - phase);
    side.applyAxisAngle(tangent, tilt);
    normal.applyAxisAngle(tangent, tilt);

    for (let corner = 0; corner < section.length; corner++) {
      const [u, v] = section[corner];
      const point = centre.clone().addScaledVector(side, u).addScaledVector(normal, v);
      positions.push(point.x, point.y, point.z);
      uvs.push(t, corner / section.length);
    }

    edges[0].push(centre.clone().addScaledVector(side, -halfWidth + 0.014).addScaledVector(normal, halfDepth - 0.008));
    edges[1].push(centre.clone().addScaledVector(side, halfWidth - 0.014).addScaledVector(normal, halfDepth - 0.008));

    for (let corner = 0; corner < section.length; corner++) {
      const a = index * section.length + corner;
      const b = ((index + 1) % segments) * section.length + corner;
      const c = ((index + 1) % segments) * section.length + (corner + 1) % section.length;
      const d = index * section.length + (corner + 1) % section.length;
      indices.push(a, b, c, a, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return { geometry, edges };
}

function glowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable');
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.12, 'rgba(255,255,255,.85)');
  gradient.addColorStop(0.34, 'rgba(255,255,255,.22)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

function brushedMetalTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable');
  for (let y = 0; y < 128; y++) {
    const value = Math.round(190 + 22 * Math.sin(y * 2.39) + 13 * Math.cos(y * 0.93));
    context.fillStyle = `rgb(${value},${value},${value})`;
    context.fillRect(0, y, 128, 1);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 4);
  return texture;
}

function luminousSprite(texture: THREE.Texture, color: number, size: number, opacity: number) {
  const material = new THREE.SpriteMaterial({ map: texture, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(size, size, 1);
  return sprite;
}

function createOrb(texture: THREE.Texture, brushedTexture: THREE.Texture) {
  const orb = new THREE.Group();
  const bands = [
    { angles: [0.69, 0.2, 0.5], radius: 2.01, phase: 0.2, width: 0.46 },
    { angles: [1.25, 0.8, -0.2], radius: 1.97, phase: 1.4, width: 0.39 },
    { angles: [-0.75, 0.5, 1.05], radius: 2.02, phase: 2.3, width: 0.43 },
    { angles: [0.35, 1.5, -0.75], radius: 1.93, phase: 3.5, width: 0.4 },
    { angles: [1.4, -0.4, 0.9], radius: 2.05, phase: 4.4, width: 0.48 },
    { angles: [-0.6, 1.15, -1.3], radius: 1.96, phase: 5.1, width: 0.42 },
    { angles: [0.2, -0.9, 1.6], radius: 2.03, phase: 6.0, width: 0.42 },
    { angles: [-1.1, 0.4, -0.4], radius: 1.99, phase: 7.2, width: 0.40 },
  ];
  const metallicMaterials = [0x0e1e34, 0x0a172d, 0x192b45].map((color) => new THREE.MeshPhysicalMaterial({
    color, metalness: 0.94, roughness: 0.39, roughnessMap: brushedTexture,
    clearcoat: 0.28, clearcoatRoughness: 0.28,
    envMapIntensity: 0.8, emissive: 0x061021, emissiveIntensity: 0.03,
  }));
  const edgeMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x195cfe).multiplyScalar(1.2) });
  const edgeMaterialDim = new THREE.MeshBasicMaterial({ color: 0x102d7a });

  bands.forEach((band, index) => {
    const [x, y, z] = band.angles;
    const curve = new SphericalCurve(band.radius, band.phase, orientation(x, y, z), 0.4);
    const { geometry, edges } = ribbonGeometry(curve, band.width, band.phase);
    orb.add(new THREE.Mesh(geometry, metallicMaterials[index % metallicMaterials.length]));
    edges.forEach((points, edge) => {
      const edgeCurve = new THREE.CatmullRomCurve3(points, true);
      const edgeGeometry = new THREE.TubeGeometry(edgeCurve, 180, edge === 0 ? 0.012 : 0.008, 6, true);
      orb.add(new THREE.Mesh(edgeGeometry, edge === 0 ? edgeMaterial : edgeMaterialDim));
    });
  });

  const fiberMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x0e49cf).multiplyScalar(0.65) });
  const fiberHighlight = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x257aff).multiplyScalar(1.25) });
  const signalGeometry = new THREE.SphereGeometry(0.023, 8, 8);
  const signalMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x48baff).multiplyScalar(2.8) });
  const signals: { curve: SphericalCurve; mesh: THREE.Mesh; phase: number; speed: number }[] = [];

  for (let index = 0; index < 10; index++) {
    const rotation = orientation(index * 0.57, index * 1.13, index * 0.85);
    for (let strand = 0; strand < 3; strand++) {
      const phase = index * 0.72 + strand * 0.16;
      const curve = new SphericalCurve(1.57 + strand * 0.047 + index % 3 * 0.065, phase, rotation, 0.45);
      const geometry = new THREE.TubeGeometry(curve, 132, strand === 1 && index % 3 === 0 ? 0.011 : 0.005, 5, true);
      orb.add(new THREE.Mesh(geometry, strand === 1 && index % 3 === 0 ? fiberHighlight : fiberMaterial));
      if (strand === 1) {
        const mesh = new THREE.Mesh(signalGeometry, signalMaterial);
        orb.add(mesh);
        signals.push({ curve, mesh, phase: index / 10, speed: 0.065 + index % 4 * 0.025 });
      }
    }
  }

  const core = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x23bfff).multiplyScalar(3) }));
  const coreGlow = luminousSprite(texture, 0x1254ff, 2.25, 0.8);
  const coreLight = new THREE.PointLight(0x175bff, 6, 9, 2);
  const atmosphere = luminousSprite(texture, 0x2185ff, 1.35, 0.3);
  atmosphere.material.depthTest = false;
  orb.add(core, coreGlow, coreLight, atmosphere, luminousSprite(texture, 0x26bbff, 0.95, 0.85));

  return { orb, coreGlow, coreLight, signals };
}

function createArena(texture: THREE.Texture) {
  const arena = new THREE.Group();
  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x254d9e, transparent: true, opacity: 0.32, depthWrite: false });
  const rings: THREE.Group[] = [];

  for (let index = 0; index < 3; index++) {
    const ring = new THREE.Group();
    const radius = 2.4 + index * 0.12;
    ring.add(new THREE.Mesh(new THREE.TorusGeometry(radius, 0.007, 5, 180), ringMaterial));
    const node = luminousSprite(texture, 0x63bbff, 0.14, 0.85);
    node.position.set(radius, 0, 0);
    ring.add(node);
    ring.rotation.set(0.55 + index * 0.72, index * 0.65, index * 0.58);
    arena.add(ring);
    rings.push(ring);
  }

  const positions: number[] = [];
  let seed = 17;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  for (let index = 0; index < 90; index++) {
    const radius = 2.38 + random() * 1.1;
    const longitude = random() * TAU;
    const height = random() * 2 - 1;
    const horizontal = Math.sqrt(1 - height * height);
    positions.push(radius * horizontal * Math.cos(longitude), radius * height, radius * horizontal * Math.sin(longitude));
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
    color: 0x75aaff, size: 0.043, map: texture, transparent: true, opacity: 0.7,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  arena.add(particles);
  return { arena, rings };
}

export function createOrbScene(container: HTMLDivElement, initialPaused: boolean, onContextLost: () => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x080b13);
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 50);
  camera.position.set(0, 0, 8.65);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.055);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.75;
  room.dispose();
  pmrem.dispose();

  const light = new THREE.DirectionalLight(0xb9cfff, 1.45);
  light.position.set(4, 5, 6);
  const rim = new THREE.DirectionalLight(0x286bff, 3.1);
  rim.position.set(-4, -1, -3);
  const fill = new THREE.DirectionalLight(0x476dca, 0.85);
  fill.position.set(3, -4, 2);
  scene.add(light, rim, fill, new THREE.AmbientLight(0x263859, 0.55));

  const texture = glowTexture();
  const brushedTexture = brushedMetalTexture();
  const { orb, coreGlow, coreLight, signals } = createOrb(texture, brushedTexture);
  const { arena, rings } = createArena(texture);
  const stage = new THREE.Group();
  stage.add(orb, arena);
  scene.add(stage);

  const renderTarget = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: Math.min(4, renderer.capabilities.maxSamples) });
  const composer = new EffectComposer(renderer, renderTarget);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.44, 0.5, 0.9);
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);

  let paused = initialPaused;
  let visible = true;
  let disposed = false;
  let contextLost = false;
  let dirty = true;
  let yaw = 0.75;
  let pitch = 0.18;
  let elapsed = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let lastFrame = 0;
  let frameId = 0;

  const canvas = renderer.domElement;
  canvas.className = 'orb-renderer';
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Interactive three-dimensional AI orb. Drag or use the arrow keys to rotate.');
  container.appendChild(canvas);

  function resize() {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const viewWidth = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    stage.position.x = viewWidth * (width < 600 ? 0.045 : 0.08);
    renderer.setSize(width, height, false);
    composer.setSize(width, height);
    dirty = true;
  }

  function render(delta: number) {
    if (!paused) {
      elapsed += delta;
      if (!dragging) yaw += delta * 0.2;
    }
    orb.rotation.set(pitch + Math.sin(elapsed * 0.6) * 0.1, yaw, 0.12 * Math.sin(elapsed * 0.45));
    stage.position.y = Math.sin(elapsed * 0.85) * 0.075;
    arena.rotation.y = elapsed * -0.06;
    rings.forEach((ring, index) => { ring.rotation.z = elapsed * (index % 2 ? -0.3 : 0.24) + index * 0.58; });
    const pulse = 1 + Math.sin(elapsed * 2) * 0.15;
    coreGlow.scale.set(2.25 * pulse, 2.25 * pulse, 1);
    coreLight.intensity = 6 * pulse;
    signals.forEach((signal) => signal.curve.getPoint((signal.phase + elapsed * signal.speed) % 1, signal.mesh.position));
    composer.render();
    dirty = false;
  }

  function animate(time: number) {
    if (disposed || contextLost) return;
    const delta = lastFrame ? Math.min((time - lastFrame) / 1000, 0.05) : 0;
    lastFrame = time;
    if (visible && !document.hidden && (!paused || dirty)) render(delta);
    frameId = requestAnimationFrame(animate);
  }

  function pointerDown(event: PointerEvent) {
    if (event.button !== 0) return;
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add('orb-dragging');
  }

  function pointerMove(event: PointerEvent) {
    if (!dragging) return;
    yaw += (event.clientX - lastX) * 0.009;
    pitch = THREE.MathUtils.clamp(pitch + (event.clientY - lastY) * 0.009, -1.35, 1.35);
    lastX = event.clientX;
    lastY = event.clientY;
    dirty = true;
  }

  function pointerUp() {
    dragging = false;
    canvas.classList.remove('orb-dragging');
  }

  function keyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') yaw -= 0.15;
    else if (event.key === 'ArrowRight') yaw += 0.15;
    else if (event.key === 'ArrowUp') pitch = Math.max(-1.35, pitch - 0.15);
    else if (event.key === 'ArrowDown') pitch = Math.min(1.35, pitch + 0.15);
    else return;
    event.preventDefault();
    dirty = true;
  }

  function loseContext(event: Event) {
    event.preventDefault();
    contextLost = true;
    cancelAnimationFrame(frameId);
    onContextLost();
  }

  canvas.addEventListener('pointerdown', pointerDown);
  canvas.addEventListener('pointermove', pointerMove);
  canvas.addEventListener('pointerup', pointerUp);
  canvas.addEventListener('pointercancel', pointerUp);
  canvas.addEventListener('lostpointercapture', pointerUp);
  canvas.addEventListener('keydown', keyDown);
  canvas.addEventListener('webglcontextlost', loseContext);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    dirty = true;
  });
  intersectionObserver.observe(container);

  resize();
  render(0);
  frameId = requestAnimationFrame(animate);

  return {
    setPaused(value: boolean) { paused = value; dirty = true; },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointerdown', pointerDown);
      canvas.removeEventListener('pointermove', pointerMove);
      canvas.removeEventListener('pointerup', pointerUp);
      canvas.removeEventListener('pointercancel', pointerUp);
      canvas.removeEventListener('lostpointercapture', pointerUp);
      canvas.removeEventListener('keydown', keyDown);
      canvas.removeEventListener('webglcontextlost', loseContext);
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) geometries.add(object.geometry);
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Sprite) {
          for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material);
        }
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      texture.dispose();
      brushedTexture.dispose();
      environment.dispose();
      bloomPass.dispose();
      outputPass.dispose();
      composer.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
