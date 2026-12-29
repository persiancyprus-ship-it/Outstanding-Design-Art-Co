import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";
import {
  ACCENT_MATERIALS,
  COUNTERTOP_MATERIALS,
  DOOR_FINISHES,
  HARDWARE_FINISHES,
  findModelMeta,
  findSwatch,
  type StudioModelMeta,
  type StudioSelection,
} from "../data/studioCatalog";
import { StudioMaterialEngine, createContactShadowTexture } from "../lib/studioMaterials";
import { buildStudioModel, disposeModelGroup } from "../lib/studioModels";

interface MaterialStudioCanvasProps {
  selection: StudioSelection;
  resetSignal: number;
  onWebGLUnavailable?: () => void;
}

const _desiredPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();

function computeFramedCameraPosition(
  meta: StudioModelMeta,
  aspect: number,
  out: THREE.Vector3
): THREE.Vector3 {
  out.set(...meta.cameraPos);
  _desiredTarget.set(...meta.cameraTarget);
  out.sub(_desiredTarget);
  // Keep full 3.2-3.6m model width & 2.5m height comfortably inside frame on both wide and narrow screens
  const scale = aspect < 1.3 ? Math.min(1.85, 1.32 / Math.max(aspect, 0.55)) : 1.08;
  out.multiplyScalar(scale).add(_desiredTarget);
  return out;
}

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function MaterialStudioCanvas({
  selection,
  resetSignal,
  onWebGLUnavailable,
}: MaterialStudioCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onUnavailableRef = useRef(onWebGLUnavailable);
  onUnavailableRef.current = onWebGLUnavailable;

  // Imperative bridge so React state updates never recreate the WebGL context
  const controllerRef = useRef<{
    applySelection: (next: StudioSelection, animateCamera: boolean) => void;
    resetCamera: () => void;
  } | null>(null);

  const selectionRef = useRef(selection);
  selectionRef.current = selection;

  // Mount Three.js engine once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: "high-performance",
      });
    } catch {
      onUnavailableRef.current?.();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initialW = container.clientWidth || 800;
    const initialH = container.clientHeight || 560;
    renderer.setSize(initialW, initialH);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "none";
    container.appendChild(renderer.domElement);

    // Scene & horizon-matched studio cyclorama atmosphere
    const scene = new THREE.Scene();
    const bgColor = new THREE.Color("#111419");
    scene.background = bgColor;
    scene.fog = new THREE.Fog("#111419", 9.5, 22);

    // Procedural studio reflection environment (always loaded for metals & high-gloss lacquer)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Camera
    const camera = new THREE.PerspectiveCamera(36, initialW / initialH, 0.1, 60);
    const startMeta = findModelMeta(selectionRef.current.model);
    computeFramedCameraPosition(startMeta, initialW / initialH, camera.position);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...startMeta.cameraTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.minDistance = 2.1;
    controls.maxDistance = 11.5;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.update();

    // Warm/cool studio 3-point lighting rig (same intensities on all GPUs)
    const hemiLight = new THREE.HemisphereLight("#dbe4f0", "#2f2a22", 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight("#fff3df", 2.15);
    keyLight.position.set(4.8, 6.2, 5.4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    const d = 3.8;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#c9dcf5", 0.85);
    rimLight.position.set(-4.5, 4.2, -3.5);
    scene.add(rimLight);

    // Subtle warm niche accent pool light in front of model
    const nicheLight = new THREE.PointLight("#ffd699", 2.2, 6.5, 2);
    nicheLight.position.set(0, 1.55, 0.85);
    scene.add(nicheLight);

    // Studio softbox area lights for elongated glossy & metallic bevel highlights (GPU only)
    let softboxLeft: THREE.RectAreaLight | null = null;
    let softboxRight: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      softboxLeft = new THREE.RectAreaLight("#fff8eb", 2.4, 2.8, 2.8);
      softboxLeft.position.set(-3.6, 2.8, 3.2);
      softboxLeft.lookAt(0, 1.25, 0);
      scene.add(softboxLeft);

      softboxRight = new THREE.RectAreaLight("#e8f0fa", 1.8, 2.4, 2.6);
      softboxRight.position.set(3.8, 2.4, 2.8);
      softboxRight.lookAt(0, 1.25, 0);
      scene.add(softboxRight);
    }

    // Material Engine
    const materialEngine = new StudioMaterialEngine(renderer, isSoftwareGl);
    const mats = materialEngine.bundle;

    // Seamless showroom floor + contact shadow plane (offset +0.004 to prevent Z-fighting)
    const floorGeo = new THREE.CircleGeometry(18, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMesh = new THREE.Mesh(floorGeo, mats.floor);
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const contactTex = createContactShadowTexture();
    const contactGeo = new THREE.PlaneGeometry(5.8, 3.1);
    contactGeo.rotateX(-Math.PI / 2);
    const contactMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const contactPlane = new THREE.Mesh(contactGeo, contactMat);
    contactPlane.position.y = 0.004;
    scene.add(contactPlane);

    // Subtle architectural backdrop ring plinth halo so the silhouette pops softly
    const haloGeo = new THREE.RingGeometry(2.55, 2.58, 96);
    haloGeo.rotateX(-Math.PI / 2);
    const haloMat = new THREE.MeshBasicMaterial({
      color: "#C8A24A",
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const haloRing = new THREE.Mesh(haloGeo, haloMat);
    haloRing.position.y = 0.006;
    scene.add(haloRing);

    // Mutable scene graph state
    let currentModelId = selectionRef.current.model;
    let activeGroup = buildStudioModel(currentModelId, mats);
    scene.add(activeGroup);

    // Smooth camera transition state (cancelled immediately when user orbits)
    let transitionActive = false;
    computeFramedCameraPosition(startMeta, initialW / initialH, _desiredPos);
    _desiredTarget.set(...startMeta.cameraTarget);

    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTickTime = performance.now();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== "function") {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        const delta = Math.min((now - lastTickTime) / 1000, 0.08);
        lastTickTime = now;
        renderDirty = false;

        let needsAnotherFrame = false;

        if (transitionActive) {
          if (isSoftwareGl) {
            camera.position.copy(_desiredPos);
            controls.target.copy(_desiredTarget);
            transitionActive = false;
          } else {
            const lambda = 7.2;
            camera.position.x = THREE.MathUtils.damp(camera.position.x, _desiredPos.x, lambda, delta);
            camera.position.y = THREE.MathUtils.damp(camera.position.y, _desiredPos.y, lambda, delta);
            camera.position.z = THREE.MathUtils.damp(camera.position.z, _desiredPos.z, lambda, delta);
            controls.target.x = THREE.MathUtils.damp(controls.target.x, _desiredTarget.x, lambda, delta);
            controls.target.y = THREE.MathUtils.damp(controls.target.y, _desiredTarget.y, lambda, delta);
            controls.target.z = THREE.MathUtils.damp(controls.target.z, _desiredTarget.z, lambda, delta);

            if (
              camera.position.distanceTo(_desiredPos) < 0.015 &&
              controls.target.distanceTo(_desiredTarget) < 0.01
            ) {
              camera.position.copy(_desiredPos);
              controls.target.copy(_desiredTarget);
              transitionActive = false;
            } else {
              needsAnotherFrame = true;
            }
          }
        }

        const dampingMoved = controls.update();
        if (dampingMoved && !isSoftwareGl) {
          needsAnotherFrame = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || needsAnotherFrame)) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    function applySelectionToEngine(next: StudioSelection, animateCamera: boolean) {
      const doorSwatch = findSwatch(DOOR_FINISHES, next.doorId);
      const accentSwatch = findSwatch(ACCENT_MATERIALS, next.accentId);
      const hardwareSwatch = findSwatch(HARDWARE_FINISHES, next.hardwareId);
      const counterSwatch = findSwatch(COUNTERTOP_MATERIALS, next.countertopId);

      materialEngine.applySwatch(mats.door, doorSwatch, requestRender);
      materialEngine.applySwatch(
        mats.accent,
        accentSwatch.id === "matching" ? doorSwatch : accentSwatch,
        requestRender
      );
      materialEngine.applySwatch(mats.hardware, hardwareSwatch, requestRender);
      materialEngine.applySwatch(mats.countertop, counterSwatch, requestRender);

      if (next.model !== currentModelId) {
        scene.remove(activeGroup);
        disposeModelGroup(activeGroup);
        currentModelId = next.model;
        activeGroup = buildStudioModel(currentModelId, mats);
        scene.add(activeGroup);

        // Adjust subtle warm light position per model composition
        if (currentModelId === "kitchen") {
          nicheLight.position.set(-0.3, 1.38, 0.55);
        } else if (currentModelId === "tv-wall") {
          nicheLight.position.set(0.2, 1.48, 0.72);
        } else {
          nicheLight.position.set(0, 1.62, 0.8);
        }

        if (animateCamera) {
          const meta = findModelMeta(currentModelId);
          computeFramedCameraPosition(meta, camera.aspect, _desiredPos);
          _desiredTarget.set(...meta.cameraTarget);
          transitionActive = true;
        }
      }

      requestRender();
    }

    function resetCamera() {
      const meta = findModelMeta(currentModelId);
      computeFramedCameraPosition(meta, camera.aspect, _desiredPos);
      _desiredTarget.set(...meta.cameraTarget);
      transitionActive = true;
      requestRender();
    }

    // Cancel camera animation as soon as the user drags or scrolls
    const onControlStart = () => {
      transitionActive = false;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener("start", onControlStart);
    controls.addEventListener("change", onControlChange);

    // Apply initial materials & pre-warm shaders on real GPU
    applySelectionToEngine(selectionRef.current, false);
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    controllerRef.current = {
      applySelection: applySelectionToEngine,
      resetCamera,
    };

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    // Handle unexpected mobile/browser WebGL context loss gracefully
    const onContextLost = (event: Event) => {
      event.preventDefault();
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      onUnavailableRef.current?.();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    return () => {
      disposed = true;
      controllerRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      resizeObserver.disconnect();
      controls.removeEventListener("start", onControlStart);
      controls.removeEventListener("change", onControlChange);
      controls.dispose();
      disposeModelGroup(activeGroup);
      floorGeo.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      contactTex.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      if (softboxLeft) softboxLeft.dispose();
      if (softboxRight) softboxRight.dispose();
      envTarget.dispose();
      materialEngine.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Sync swatch / model updates cleanly without recreating WebGLRenderer
  useEffect(() => {
    controllerRef.current?.applySelection(selection, true);
  }, [selection]);

  // Trigger camera reset
  useEffect(() => {
    if (resetSignal > 0) {
      controllerRef.current?.resetCamera();
    }
  }, [resetSignal]);

  return (
    <div
      ref={mountRef}
      className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
      aria-label="Interactive 3D MDF and Material Configurator Canvas"
    />
  );
}
