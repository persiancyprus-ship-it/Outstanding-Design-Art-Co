import * as THREE from "three";
import type { MaterialSwatch } from "../data/studioCatalog";

export interface StudioMaterialBundle {
  door: THREE.MeshPhysicalMaterial;
  accent: THREE.MeshPhysicalMaterial;
  hardware: THREE.MeshPhysicalMaterial;
  countertop: THREE.MeshPhysicalMaterial;
  plinth: THREE.MeshStandardMaterial;
  backWall: THREE.MeshStandardMaterial;
  ledWarm: THREE.MeshStandardMaterial;
  screenGlass: THREE.MeshPhysicalMaterial;
  smokedGlass: THREE.MeshPhysicalMaterial;
  ceramic: THREE.MeshStandardMaterial;
  linenLight: THREE.MeshStandardMaterial;
  linenDark: THREE.MeshStandardMaterial;
  floor: THREE.MeshStandardMaterial;
  dispose: () => void;
}

interface TexturePair {
  map: THREE.CanvasTexture;
  bumpMap?: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
}

/** Deterministic PRNG so procedural wood grain and marble veins stay stable across mounts */
function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothNoise(x: number, y: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const h = (ix: number, iy: number) => {
    let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
    n = (n ^ (n >>> 13)) >>> 0;
    n = Math.imul(n, 1274126177) >>> 0;
    return ((n ^ (n >>> 16)) >>> 0) / 0xffffffff;
  };
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v);
}

function fbm(x: number, y: number, seed: number, octaves = 4): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  let max = 0;
  for (let i = 0; i < octaves; i++) {
    val += smoothNoise(x * freq, y * freq, seed + i * 17) * amp;
    max += amp;
    amp *= 0.5;
    freq *= 2.02;
  }
  return val / max;
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return tex;
}

function generateWoodTextures(swatch: MaterialSwatch, maxAniso: number): TexturePair {
  const w = 512;
  const h = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext("2d")!;

  const cImg = cCtx.createImageData(w, h);
  const bImg = bCtx.createImageData(w, h);

  const base = hexToRgb(swatch.hex);
  const dark = hexToRgb(swatch.secondaryHex ?? "#3A2618");
  const warm = hexToRgb(swatch.veinHex ?? swatch.hex);
  const seed = hashString(swatch.id);
  const rng = createRng(seed);
  const phase = rng() * 10;

  for (let y = 0; y < h; y++) {
    const ny = y / h;
    for (let x = 0; x < w; x++) {
      const nx = x / w;
      const warp = fbm(nx * 3.5, ny * 1.4, seed, 4) * 1.15;
      const rings = Math.sin((nx * 24 + warp * 5.2 + phase) * Math.PI);
      const grain = Math.pow(0.5 + 0.5 * rings, 1.8);
      const fine = fbm(nx * 48, ny * 6.5, seed + 91, 3);
      const pore = fine > 0.72 ? (fine - 0.72) * 2.2 : 0;

      const t = Math.max(0, Math.min(1, grain * 0.68 + fine * 0.32));
      let r = lerp(dark[0], base[0], t);
      let g = lerp(dark[1], base[1], t);
      let b = lerp(dark[2], base[2], t);

      // Warm cathedral streaks
      const highlight = Math.max(0, grain - 0.7) * 0.45;
      r = lerp(r, warm[0], highlight);
      g = lerp(g, warm[1], highlight);
      b = lerp(b, warm[2], highlight);

      // Tiny recessed pores
      r *= 1 - pore * 0.16;
      g *= 1 - pore * 0.16;
      b *= 1 - pore * 0.16;

      const idx = (y * w + x) * 4;
      cImg.data[idx] = Math.round(r);
      cImg.data[idx + 1] = Math.round(g);
      cImg.data[idx + 2] = Math.round(b);
      cImg.data[idx + 3] = 255;

      const bumpVal = Math.round(Math.max(0, Math.min(255, 165 - pore * 90 + (grain - 0.5) * 46)));
      bImg.data[idx] = bumpVal;
      bImg.data[idx + 1] = bumpVal;
      bImg.data[idx + 2] = bumpVal;
      bImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  return {
    map: configureTexture(colorCanvas, true, maxAniso, 1, 1),
    bumpMap: configureTexture(bumpCanvas, false, maxAniso, 1, 1),
  };
}

function generateStoneTextures(swatch: MaterialSwatch, maxAniso: number): TexturePair {
  const w = 512;
  const h = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext("2d")!;

  const cImg = cCtx.createImageData(w, h);
  const bImg = bCtx.createImageData(w, h);

  const base = hexToRgb(swatch.hex);
  const vein = hexToRgb(swatch.secondaryHex ?? "#8E8A84");
  const accent = hexToRgb(swatch.veinHex ?? swatch.secondaryHex ?? swatch.hex);
  const seed = hashString(swatch.id);
  const isTravertine = swatch.kind === "travertine";

  for (let y = 0; y < h; y++) {
    const ny = y / h;
    for (let x = 0; x < w; x++) {
      const nx = x / w;
      const idx = (y * w + x) * 4;

      let r = base[0];
      let g = base[1];
      let b = base[2];
      let bump = 180;

      if (isTravertine) {
        // Horizontal sedimentary bands
        const n = fbm(nx * 3.0, ny * 26.0, seed, 4);
        const micro = fbm(nx * 18.0, ny * 48.0, seed + 23, 2);
        const band = Math.pow(n, 1.35);
        r = lerp(base[0], vein[0], band * 0.55);
        g = lerp(base[1], vein[1], band * 0.55);
        b = lerp(base[2], vein[2], band * 0.55);
        if (micro > 0.72) {
          r = lerp(r, accent[0], 0.45);
          g = lerp(g, accent[1], 0.45);
          b = lerp(b, accent[2], 0.45);
        }
        bump = Math.round(160 + (n - 0.5) * 60 + (micro - 0.5) * 28);
      } else {
        // Flowing diagonal marble veining
        const n1 = fbm(nx * 3.2, ny * 3.2, seed, 5);
        const n2 = fbm(nx * 6.5 + n1 * 1.4, ny * 5.2 - n1 * 1.1, seed + 53, 4);
        const veinWave = Math.abs(Math.sin((nx * 4.2 + ny * 2.6 + n1 * 4.8) * Math.PI));
        const primaryVein = Math.pow(Math.max(0, 1 - veinWave * 4.8), 2.2);
        const secondaryWave = Math.abs(Math.sin((nx * 7.8 - ny * 3.4 + n2 * 5.2) * Math.PI));
        const goldVein = Math.pow(Math.max(0, 1 - secondaryWave * 8.5), 2.6);

        const cloud = (n1 - 0.5) * 18;
        r = Math.max(0, Math.min(255, base[0] + cloud));
        g = Math.max(0, Math.min(255, base[1] + cloud));
        b = Math.max(0, Math.min(255, base[2] + cloud));

        r = lerp(r, vein[0], primaryVein * 0.85);
        g = lerp(g, vein[1], primaryVein * 0.85);
        b = lerp(b, vein[2], primaryVein * 0.85);

        r = lerp(r, accent[0], goldVein * 0.58);
        g = lerp(g, accent[1], goldVein * 0.58);
        b = lerp(b, accent[2], goldVein * 0.58);

        bump = Math.round(188 - primaryVein * 22);
      }

      cImg.data[idx] = Math.round(r);
      cImg.data[idx + 1] = Math.round(g);
      cImg.data[idx + 2] = Math.round(b);
      cImg.data[idx + 3] = 255;

      bImg.data[idx] = bump;
      bImg.data[idx + 1] = bump;
      bImg.data[idx + 2] = bump;
      bImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  return {
    map: configureTexture(colorCanvas, true, maxAniso, 1.5, 1.2),
    bumpMap: configureTexture(bumpCanvas, false, maxAniso, 1.5, 1.2),
  };
}

function generateBrushedMetalTextures(swatch: MaterialSwatch, maxAniso: number): TexturePair {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const base = hexToRgb(swatch.hex);
  const dark = hexToRgb(swatch.secondaryHex ?? swatch.hex);
  const rng = createRng(hashString(swatch.id));

  ctx.fillStyle = swatch.hex;
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const t = rng() * 0.35;
    const r = Math.round(lerp(base[0], dark[0], t));
    const g = Math.round(lerp(base[1], dark[1], t));
    const b = Math.round(lerp(base[2], dark[2], t));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y, size, 1);
  }

  return {
    map: configureTexture(canvas, true, maxAniso, 2, 2),
  };
}

function generateMatteMicroTexture(swatch: MaterialSwatch, maxAniso: number): TexturePair {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const base = hexToRgb(swatch.hex);
  const rng = createRng(hashString(swatch.id));

  for (let i = 0; i < size * size; i++) {
    const delta = (rng() - 0.5) * (swatch.kind === "gloss" ? 2 : 7);
    const idx = i * 4;
    img.data[idx] = Math.max(0, Math.min(255, Math.round(base[0] + delta)));
    img.data[idx + 1] = Math.max(0, Math.min(255, Math.round(base[1] + delta)));
    img.data[idx + 2] = Math.max(0, Math.min(255, Math.round(base[2] + delta)));
    img.data[idx + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  return {
    map: configureTexture(canvas, true, maxAniso, 1.5, 1.5),
  };
}

function generateFloorTexture(maxAniso: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const seed = 9001;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = fbm((x / size) * 8, (y / size) * 8, seed, 3);
      const val = Math.round(30 + n * 14);
      const idx = (y * size + x) * 4;
      img.data[idx] = val;
      img.data[idx + 1] = val + 2;
      img.data[idx + 2] = val + 5;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Subtle architectural tile seams
  ctx.strokeStyle = "rgba(255,255,255,0.035)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(0.5, 0.5, size - 1, size - 1);
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  return configureTexture(canvas, true, maxAniso, 10, 10);
}

export class StudioMaterialEngine {
  private textureCache = new Map<string, TexturePair>();
  private externalLoader = new THREE.TextureLoader();
  private maxAniso: number;
  public readonly bundle: StudioMaterialBundle;

  constructor(renderer: THREE.WebGLRenderer, isSoftwareGl: boolean) {
    this.maxAniso = renderer.capabilities.getMaxAnisotropy();

    const floorMap = generateFloorTexture(this.maxAniso);

    this.bundle = {
      door: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0.02 }),
      accent: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.6, metalness: 0.0 }),
      hardware: new THREE.MeshPhysicalMaterial({
        color: 0xcfaf68,
        roughness: 0.24,
        metalness: 0.95,
      }),
      countertop: new THREE.MeshPhysicalMaterial({
        color: 0xece9e2,
        roughness: 0.22,
        metalness: 0.02,
      }),
      plinth: new THREE.MeshStandardMaterial({
        color: 0x15171b,
        roughness: 0.85,
        metalness: 0.15,
      }),
      backWall: new THREE.MeshStandardMaterial({
        color: 0x1b1e25,
        roughness: 0.92,
        metalness: 0.02,
      }),
      ledWarm: new THREE.MeshStandardMaterial({
        color: 0xfff0cf,
        emissive: 0xffc873,
        emissiveIntensity: 1.55,
        roughness: 0.25,
        metalness: 0.0,
      }),
      screenGlass: new THREE.MeshPhysicalMaterial({
        color: 0x090b0f,
        roughness: 0.08,
        metalness: 0.22,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        reflectivity: 0.95,
      }),
      smokedGlass: new THREE.MeshPhysicalMaterial({
        color: 0x262930,
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: isSoftwareGl ? 0.34 : 0.42,
        depthWrite: false,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      }),
      ceramic: new THREE.MeshStandardMaterial({
        color: 0xd8cfc2,
        roughness: 0.72,
        metalness: 0.02,
      }),
      linenLight: new THREE.MeshStandardMaterial({
        color: 0xcec4b6,
        roughness: 0.94,
        metalness: 0.0,
      }),
      linenDark: new THREE.MeshStandardMaterial({
        color: 0x4b4743,
        roughness: 0.92,
        metalness: 0.0,
      }),
      floor: new THREE.MeshStandardMaterial({
        map: floorMap,
        color: 0xffffff,
        roughness: 0.78,
        metalness: 0.08,
      }),
      dispose: () => this.dispose(),
    };
  }

  private getTexturesForSwatch(swatch: MaterialSwatch): TexturePair {
    const cached = this.textureCache.get(swatch.id);
    if (cached) return cached;

    let pair: TexturePair;
    if (swatch.kind === "wood") {
      pair = generateWoodTextures(swatch, this.maxAniso);
    } else if (swatch.kind === "marble" || swatch.kind === "travertine") {
      pair = generateStoneTextures(swatch, this.maxAniso);
    } else if (swatch.kind === "metal") {
      pair = generateBrushedMetalTextures(swatch, this.maxAniso);
    } else {
      pair = generateMatteMicroTexture(swatch, this.maxAniso);
    }

    this.textureCache.set(swatch.id, pair);
    return pair;
  }

  public applySwatch(
    target: THREE.MeshPhysicalMaterial,
    swatch: MaterialSwatch,
    onAsyncTexture?: () => void
  ) {
    const pair = this.getTexturesForSwatch(swatch);

    target.color.set(0xffffff);
    target.map = pair.map;
    target.bumpMap = pair.bumpMap ?? null;
    target.bumpScale = swatch.kind === "wood" ? 0.008 : swatch.kind === "travertine" ? 0.006 : 0.0025;
    target.roughness = swatch.roughness;
    target.metalness = swatch.metalness;
    target.clearcoat = swatch.clearcoat ?? 0;
    target.clearcoatRoughness = swatch.clearcoatRoughness ?? 0.3;
    target.envMapIntensity =
      swatch.kind === "metal" ? 1.35 : swatch.kind === "gloss" ? 1.2 : swatch.kind === "marble" ? 1.05 : 0.85;
    target.needsUpdate = true;

    // Ready for real catalog texture URLs when provided later
    if (swatch.textureUrl) {
      this.externalLoader.load(swatch.textureUrl, (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.wrapS = THREE.RepeatWrapping;
        loaded.wrapT = THREE.RepeatWrapping;
        loaded.anisotropy = Math.min(this.maxAniso, 8);
        target.map = loaded;
        target.needsUpdate = true;
        onAsyncTexture?.();
      });
    }
  }

  public dispose() {
    this.textureCache.forEach((pair) => {
      pair.map.dispose();
      pair.bumpMap?.dispose();
      pair.roughnessMap?.dispose();
    });
    this.textureCache.clear();
    this.bundle.floor.map?.dispose();

    const mats: THREE.Material[] = [
      this.bundle.door,
      this.bundle.accent,
      this.bundle.hardware,
      this.bundle.countertop,
      this.bundle.plinth,
      this.bundle.backWall,
      this.bundle.ledWarm,
      this.bundle.screenGlass,
      this.bundle.smokedGlass,
      this.bundle.ceramic,
      this.bundle.linenLight,
      this.bundle.linenDark,
      this.bundle.floor,
    ];
    mats.forEach((m) => m.dispose());
  }
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 20, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(0, 0, 0, 0.58)");
  grad.addColorStop(0.55, "rgba(0, 0, 0, 0.25)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
