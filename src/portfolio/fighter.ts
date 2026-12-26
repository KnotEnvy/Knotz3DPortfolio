import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './fighter.css';

function studioLighting(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  // A small prefiltered studio gives the clear-coated canopy real reflections.
  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  try {
    const environment = pmrem.fromScene(room, 0.03, 0.1, 100, { size: 64 });
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.36;
    const key = new THREE.DirectionalLight(0xffded1, 3.75);
    key.position.set(-7, 3.9, 5);
    // The camera moves, the airframe and lamps do not. Bake the shadows once.
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.normalBias = 0.009;
    key.shadow.bias = -0.00025;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    const rim = new THREE.DirectionalLight(0xcedfff, 2.85);
    rim.position.set(3, 1.5, -6);
    scene.add(key, rim);
    return () => {
      environment.dispose();
      key.shadow.dispose();
    };
  } finally {
    room.dispose();
    pmrem.dispose();
  }
}

// Keep a depth-writing surface behind the edges to hide the far side of the ship.
function airframe(model: THREE.Group) {
  const surface = new THREE.MeshStandardMaterial({
    color: 0x343838,
    roughness: 0.85,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
  const ink = new THREE.LineBasicMaterial({ color: 0xaeaca2 });
  const parts: { mesh: THREE.Mesh; finish: THREE.Mesh['material']; edges?: THREE.LineSegments }[] = [];
  const finishes = new Set<THREE.Material>();
  model.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.castShadow = mesh.receiveShadow = true;
      parts.push({ mesh, finish: mesh.material });
      if (Array.isArray(mesh.material)) mesh.material.forEach((material) => finishes.add(material));
      else finishes.add(mesh.material);
    }
  });
  return {
    outline(enabled: boolean) {
      for (const part of parts) {
        if (!part.edges) {
          part.edges = new THREE.LineSegments(new THREE.EdgesGeometry(part.mesh.geometry, 12), ink);
          part.mesh.add(part.edges);
        }
        part.mesh.material = enabled ? surface : part.finish;
        part.edges.visible = enabled;
      }
    },
    dispose() {
      for (const { mesh, edges } of parts) {
        edges?.geometry.dispose();
        mesh.geometry.dispose();
      }
      finishes.forEach((finish) => finish.dispose());
      surface.dispose();
      ink.dispose();
    },
  };
}

export function mountFighter(
  host: HTMLElement,
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  help: HTMLElement,
): () => void {
  const poster = host.querySelector('img')!;
  const root = document.createElement('div');
  root.className = 'fighter-stage';
  root.innerHTML = `
    <div class="fighter-tag" aria-hidden="true">Interceptor</div>
    <span class="fighter-tris" aria-hidden="true">11,556 tris</span>
    <p class="fighter-status" role="status">Loading fighter…</p>
    <div class="fighter-tools" hidden>
      <span class="fighter-hint" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M3 12h18M8 7l-5 5 5 5m8-10 5 5-5 5"/></svg>
        Drag to orbit
      </span>
      <button type="button" class="fighter-touch" hidden>Explore 3D</button>
      <button type="button" class="fighter-spin">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path class="fighter-play" d="m8 5 11 7-11 7Z"/>
          <path class="fighter-pause" d="M8.5 5v14m7-14v14"/>
        </svg>
      </button>
      <button type="button" class="fighter-outline" aria-label="Show edges" title="Show edges" aria-pressed="false">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10"/></svg>
      </button>
      <button type="button" class="fighter-reset" aria-label="Reset view" title="Reset view">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg>
      </button>
    </div>`;
  root.prepend(poster, canvas);
  host.replaceChildren(root);
  const tools = root.querySelector<HTMLElement>('.fighter-tools')!;
  const status = root.querySelector<HTMLElement>('.fighter-status')!;
  const touch = root.querySelector<HTMLButtonElement>('.fighter-touch')!;
  const hint = root.querySelector<HTMLElement>('.fighter-hint')!;
  const tag = root.querySelector<HTMLElement>('.fighter-tag')!;
  const spin = root.querySelector<HTMLButtonElement>('.fighter-spin')!;
  const outline = root.querySelector<HTMLButtonElement>('.fighter-outline')!;
  const reset = root.querySelector<HTMLButtonElement>('.fighter-reset')!;
  const events = new AbortController();
  const { signal } = events;
  let release: (() => void) | undefined;

  function dispose() {
    if (signal.aborted) return;
    events.abort();
    release?.();
    if (!context.isContextLost()) context.getExtension('WEBGL_lose_context')?.loseContext();
    release = undefined;
  }
  function unavailable() {
    if (signal.aborted) return;
    dispose();
    canvas.hidden = tools.hidden = help.hidden = true;
    poster.hidden = status.hidden = false;
    status.textContent = 'Static preview · 3D unavailable';
  }

  async function load() {
    const response = await fetch('../models/fighter.glb', { signal });
    if (!response.ok) return unavailable();
    const { scene: model } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '');
    if (signal.aborted) return;
    if (context.isContextLost()) return unavailable();
    const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(20, 1.6, 0.1, 60);
    camera.position.setFromSphericalCoords(17.5, 1.055, 1.01);
    model.position.set(0, 0.06, 0.44);
    scene.add(model);
    const fighter = airframe(model);
    const controls = new OrbitControls(camera, canvas);
    controls.enablePan = false;
    controls.minDistance = 8;
    controls.maxDistance = 27;
    controls.rotateSpeed = 0.6;
    controls.autoRotateSpeed = 0.68;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const smallOrTouch = matchMedia('(pointer: coarse), (max-width: 760px)');

    // OrbitControls installs touch-action:none on the canvas. Keep ordinary
    // page scrolling on touchscreens until someone asks to manipulate it.
    function interact(enabled: boolean) {
      const gated = smallOrTouch.matches;
      controls.enabled = !gated || enabled;
      canvas.style.touchAction = controls.enabled ? 'none' : 'pan-y pinch-zoom';
      canvas.tabIndex = controls.enabled ? 0 : -1;
      canvas.setAttribute('aria-hidden', String(!controls.enabled));
      hint.hidden = gated;
      touch.hidden = !gated;
      touch.textContent = enabled ? 'Done' : 'Explore 3D';
      tag.textContent = gated && enabled ? 'Drag to orbit' : 'Interceptor';
      root.classList.toggle('fighter-locked', !controls.enabled);
    }
    interact(false);
    touch.addEventListener(
      'click',
      (event) => {
        interact(!controls.enabled);
        if (controls.enabled) {
          setRotation(false);
          if (!event.detail) canvas.focus({ preventScroll: true });
        }
      },
      { signal },
    );
    root.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Escape' && smallOrTouch.matches && controls.enabled) {
          interact(false);
          touch.focus({ preventScroll: true });
        }
      },
      { signal },
    );
    smallOrTouch.addEventListener('change', () => interact(false), { signal });
    let inView = false;
    let frame = 0;
    let previous = 0;

    function requestDraw() {
      if (!frame && !signal.aborted && inView && !document.hidden) {
        frame = requestAnimationFrame(draw);
      }
    }
    function draw(now: number) {
      frame = 0;
      if (controls.autoRotate) {
        requestDraw();
        // Limit idle rotation to about 30 fps. Pointer updates stay responsive.
        if (now - previous < 32) return;
        controls.update(Math.min((now - previous) / 1000, 0.06));
        previous = now;
      }
      // Give the swept wings more headroom when orbiting above or below the hull.
      const elevation = Math.cos(controls.getPolarAngle());
      camera.fov = Math.max(20, elevation * 37, -elevation * 44);
      camera.updateProjectionMatrix();
      try {
        renderer.render(scene, camera);
      } catch {
        return unavailable();
      }
      if (!poster.hidden) {
        poster.hidden = status.hidden = true;
        tools.hidden = help.hidden = false;
      }
    }
    function visibilityChanged() {
      cancelAnimationFrame(frame);
      frame = previous = 0;
      requestDraw();
    }
    function setRotation(enabled: boolean) {
      controls.autoRotate = enabled;
      spin.title = enabled ? 'Pause rotation' : 'Play rotation';
      spin.setAttribute('aria-label', spin.title);
      spin.classList.toggle('fighter-spinning', enabled);
      requestDraw();
    }
    function resetView() {
      setRotation(false);
      controls.reset();
    }
    function keydown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const orbit = new THREE.Spherical().setFromVector3(camera.position);
      switch (event.key) {
        case 'ArrowLeft':
          orbit.theta -= Math.PI / 12;
          break;
        case 'ArrowRight':
          orbit.theta += Math.PI / 12;
          break;
        case 'ArrowUp':
          orbit.phi -= Math.PI / 12;
          break;
        case 'ArrowDown':
          orbit.phi += Math.PI / 12;
          break;
        case '+':
        case '=':
          orbit.radius /= 1.14;
          break;
        case '-':
          orbit.radius *= 1.14;
          break;
        case 'Home':
          break;
        default:
          return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (event.key === 'Home') return resetView();
      setRotation(false);
      camera.position.setFromSpherical(orbit.makeSafe());
      controls.update();
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView && smallOrTouch.matches) interact(false);
      visibilityChanged();
    });
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const density = Math.min(devicePixelRatio, 2, 1600 / width);
      renderer.setSize(width * density, height * density, false);
      camera.aspect = width / height;
      requestDraw();
    });
    let clearLighting: (() => void) | undefined;
    release = () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      controls.dispose();
      fighter.dispose();
      clearLighting?.();
      renderer.dispose();
    };
    clearLighting = studioLighting(scene, renderer);
    canvas.addEventListener('webglcontextlost', unavailable, { signal });
    canvas.addEventListener('keydown', keydown, { signal });
    // Let the case study scroll normally until the visitor focuses the model.
    canvas.addEventListener(
      'wheel',
      (event) => {
        if (
          document.activeElement !== canvas ||
          event.ctrlKey ||
          event.metaKey ||
          event.altKey ||
          event.shiftKey
        ) {
          event.stopImmediatePropagation();
        }
      },
      { capture: true, signal },
    );
    controls.addEventListener('start', () => setRotation(false));
    controls.addEventListener('change', requestDraw);
    reset.addEventListener('click', resetView, { signal });
    spin.addEventListener('click', () => setRotation(!controls.autoRotate), { signal });
    outline.addEventListener(
      'click',
      () => {
        const enabled = outline.getAttribute('aria-pressed') !== 'true';
        fighter.outline(enabled);
        outline.setAttribute('aria-pressed', String(enabled));
        outline.title = enabled ? 'Hide edges' : 'Show edges';
        requestDraw();
      },
      { signal },
    );
    motion.addEventListener('change', () => setRotation(false), { signal });
    document.addEventListener('visibilitychange', visibilityChanged, { signal });
    canvas.hidden = false;
    setRotation(!motion.matches);
    resize.observe(root);
    observer.observe(root);
  }

  void load().catch(unavailable);
  return () => {
    dispose();
    root.remove();
  };
}
