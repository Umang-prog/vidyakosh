import * as THREE from "three";

// Deterministic hash for repeatable procedural PBR & HDRI generation
function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y, octaves = 4) {
  let v = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < octaves; i++) {
    v += amp * smoothNoise(x * freq, y * freq);
    freq *= 2.02;
    amp *= 0.5;
  }
  return v;
}

/**
 * 3. NIGHT HDRI
 * Builds an equirectangular HDR midnight environment texture (FloatType / PMREM)
 * driving realistic dark-sky bounce, horizon glow, and specular metal highlights.
 */
export function createNightHDRI(renderer) {
  const width = 256;
  const height = 128;
  const data = new Float32Array(width * height * 4);

  for (let y = 0; y < height; y++) {
    const v = y / (height - 1); // 0 = bottom, 1 = zenith (for flipY=false / standard DataTexture)
    const theta = (1 - v) * Math.PI;
    const elev = Math.cos(theta); // +1 zenith, 0 horizon, -1 nadir
    const absHoriz = Math.exp(-Math.pow((elev - 0.04) * 5.2, 2));
    const upperSky = Math.max(0, elev);

    for (let x = 0; x < width; x++) {
      const u = x / width;
      const phi = u * Math.PI * 2;
      const i = (y * width + x) * 4;

      // Deep midnight indigo zenith -> cool slate horizon -> restrained amber/teal directional rim lights
      const eastAmber = Math.pow(Math.max(0, Math.cos(phi - 0.85)), 6) * absHoriz;
      const westTeal = Math.pow(Math.max(0, Math.cos(phi + 2.1)), 4) * absHoriz;

      let r = 0.015 + upperSky * 0.03 + absHoriz * 0.065 + eastAmber * 1.45 + westTeal * 0.14;
      let g = 0.022 + upperSky * 0.055 + absHoriz * 0.095 + eastAmber * 0.92 + westTeal * 0.52;
      let b = 0.045 + upperSky * 0.115 + absHoriz * 0.145 + eastAmber * 0.34 + westTeal * 0.85;

      // Subtle high-altitude astronomical pinpoint highlights for crisp titanium reflections
      if (elev > 0.18) {
        const star = hash2(x * 1.7, y * 1.7);
        if (star > 0.9965) {
          const boost = (star - 0.9965) * 420.0;
          r += boost * 0.95;
          g += boost * 0.92;
          b += boost * 1.0;
        }
      }

      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = 1.0;
    }
  }

  const equirect = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, THREE.FloatType);
  equirect.mapping = THREE.EquirectangularReflectionMapping;
  equirect.magFilter = THREE.LinearFilter;
  equirect.minFilter = THREE.LinearFilter;
  equirect.needsUpdate = true;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(equirect);
  pmrem.dispose();
  return { equirect, envMap: envRT.texture, envRT };
}

/**
 * Computes tangent-space normal map DataTexture from a scalar height field [0..1].
 */
function buildNormalFromHeight(heightField, size, strength = 2.6) {
  const buf = new Uint8Array(size * size * 4);
  const at = (x, y) => heightField[((y + size) % size) * size + ((x + size) % size)];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const hL = at(x - 1, y);
      const hR = at(x + 1, y);
      const hD = at(x, y - 1);
      const hU = at(x, y + 1);

      let nx = (hL - hR) * strength;
      let ny = (hD - hU) * strength;
      let nz = 1.0;
      const inv = 1.0 / Math.hypot(nx, ny, nz);
      nx *= inv; ny *= inv; nz *= inv;

      const idx = (y * size + x) * 4;
      buf[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      buf[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      buf[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      buf[idx + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(buf, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * 2. PBR TEXTURES
 * Generates synchronized Albedo, Normal, Roughness, and Metalness maps for:
 * - Basalt / Obsidian Slate Terrain
 * - Brushed Titanium Instrument Rings
 * - Dark Smoked Glass Monolith Trim
 */
export function createPBRMaterialMaps(size = 256) {
  // --- A. Matte Basalt / Slate Terrain ---
  const basaltHeight = new Float32Array(size * size);
  const basaltAlbedo = new Uint8Array(size * size * 4);
  const basaltRough = new Uint8Array(size * size * 4);
  const basaltMetal = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * 8;
      const v = (y / size) * 8;
      const macro = fbm(u, v, 4);
      const micro = fbm(u * 4.5, v * 4.5, 3);
      const strata = Math.abs(Math.sin((u * 0.7 + v * 1.3 + macro * 2.2) * Math.PI));
      const h = macro * 0.58 + micro * 0.28 + strata * 0.14;
      const idx = y * size + x;
      basaltHeight[idx] = h;

      const pi = idx * 4;
      const base = 18 + Math.round(h * 22);
      basaltAlbedo[pi] = base;
      basaltAlbedo[pi + 1] = base + 3;
      basaltAlbedo[pi + 2] = base + 10;
      basaltAlbedo[pi + 3] = 255;

      // High roughness matte slate (145..238) + subtle mineral vein flecks
      const rVal = Math.min(242, Math.max(135, 165 + Math.round((0.5 - strata) * 55 + (micro - 0.5) * 40)));
      basaltRough[pi] = basaltRough[pi + 1] = basaltRough[pi + 2] = rVal;
      basaltRough[pi + 3] = 255;

      // Faint metallic ore flecks in fractures
      const mVal = strata < 0.09 ? 95 : 14;
      basaltMetal[pi] = basaltMetal[pi + 1] = basaltMetal[pi + 2] = mVal;
      basaltMetal[pi + 3] = 255;
    }
  }

  const wrapRepeat = (tex, rx, ry) => {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(rx, ry);
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.needsUpdate = true;
    return tex;
  };

  const terrainMaps = {
    map: wrapRepeat(new THREE.DataTexture(basaltAlbedo, size, size, THREE.RGBAFormat), 10, 10),
    normalMap: wrapRepeat(buildNormalFromHeight(basaltHeight, size, 3.2), 10, 10),
    roughnessMap: wrapRepeat(new THREE.DataTexture(basaltRough, size, size, THREE.RGBAFormat), 10, 10),
    metalnessMap: wrapRepeat(new THREE.DataTexture(basaltMetal, size, size, THREE.RGBAFormat), 10, 10)
  };
  terrainMaps.map.colorSpace = THREE.SRGBColorSpace;

  // --- B. Brushed Titanium / Bronze Instrument Metal ---
  const metalHeight = new Float32Array(size * size);
  const metalAlbedo = new Uint8Array(size * size * 4);
  const metalRough = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const brushBand = smoothNoise(0.5, (y / size) * 64);
    for (let x = 0; x < size; x++) {
      const grain = smoothNoise((x / size) * 14, (y / size) * 110);
      const h = brushBand * 0.6 + grain * 0.4;
      const idx = y * size + x;
      metalHeight[idx] = h;

      const pi = idx * 4;
      metalAlbedo[pi] = 175 + Math.round(h * 34);
      metalAlbedo[pi + 1] = 152 + Math.round(h * 28);
      metalAlbedo[pi + 2] = 112 + Math.round(h * 22);
      metalAlbedo[pi + 3] = 255;

      const rVal = 62 + Math.round(h * 58); // 0.24 - 0.47 brushed roughness
      metalRough[pi] = metalRough[pi + 1] = metalRough[pi + 2] = rVal;
      metalRough[pi + 3] = 255;
    }
  }

  const titaniumMaps = {
    map: wrapRepeat(new THREE.DataTexture(metalAlbedo, size, size, THREE.RGBAFormat), 6, 2),
    normalMap: wrapRepeat(buildNormalFromHeight(metalHeight, size, 1.4), 6, 2),
    roughnessMap: wrapRepeat(new THREE.DataTexture(metalRough, size, size, THREE.RGBAFormat), 6, 2)
  };
  titaniumMaps.map.colorSpace = THREE.SRGBColorSpace;

  // --- C. Etched Architectural Dark Slate Monolith ---
  const slabHeight = new Float32Array(size * size);
  const slabAlbedo = new Uint8Array(size * size * 4);
  const slabRough = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const fine = fbm(u * 12, v * 12, 3);
      const groove = (Math.abs((v * 16) % 1 - 0.5) < 0.04) ? 0.15 : 0.72;
      const h = fine * 0.45 + groove * 0.55;
      const idx = y * size + x;
      slabHeight[idx] = h;

      const pi = idx * 4;
      const lum = 20 + Math.round(h * 18);
      slabAlbedo[pi] = lum;
      slabAlbedo[pi + 1] = lum + 4;
      slabAlbedo[pi + 2] = lum + 12;
      slabAlbedo[pi + 3] = 255;

      const rVal = groove < 0.5 ? 210 : (88 + Math.round(fine * 52));
      slabRough[pi] = slabRough[pi + 1] = slabRough[pi + 2] = rVal;
      slabRough[pi + 3] = 255;
    }
  }

  const slabMaps = {
    map: wrapRepeat(new THREE.DataTexture(slabAlbedo, size, size, THREE.RGBAFormat), 2, 4),
    normalMap: wrapRepeat(buildNormalFromHeight(slabHeight, size, 2.0), 2, 4),
    roughnessMap: wrapRepeat(new THREE.DataTexture(slabRough, size, size, THREE.RGBAFormat), 2, 4)
  };
  slabMaps.map.colorSpace = THREE.SRGBColorSpace;

  return { terrainMaps, titaniumMaps, slabMaps };
}
