import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { Line2 } from "three/addons/lines/Line2.js";
import { LineGeometry } from "three/addons/lines/LineGeometry.js";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";

/**
 * Shared ink-contour outline and painted procedural texture helpers.
 * Follows Style Bible Sec 3.2 & 3.3 for Three.js r186 WebGLRenderer.
 */

const _lineMaterials = new Set();

export function updateInkLineResolutions(width, height) {
  for (const mat of _lineMaterials) {
    mat.resolution.set(width, height);
  }
}

/**
 * Inverted-hull dark contour mesh with stripped normal/uv attributes prior to vertex welding.
 */
export function createInvertedHull(sourceGeometry, thickness = 0.025, colorHex = 0x2c1a16) {
  const hullGeo = sourceGeometry.clone();
  hullGeo.deleteAttribute("normal");
  hullGeo.deleteAttribute("uv");
  const welded = mergeVertices(hullGeo, 1e-4);
  hullGeo.dispose();
  welded.computeVertexNormals();

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uThickness: { value: thickness },
    },
    vertexShader: /* glsl */ `
      uniform float uThickness;
      void main() {
        vec3 displaced = position + normal * uThickness;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    side: THREE.BackSide,
    depthWrite: true,
  });

  const mesh = new THREE.Mesh(welded, mat);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.name = "ink_hull";
  return mesh;
}

/**
 * Splits disconnected EdgesGeometry pairs into contiguous polylines for Line2 creases (~2.5px).
 */
export function createCreaseLines(sourceGeometry, thresholdAngle = 20, linewidth = 2.4, colorHex = 0x2c1a16, opacity = 0.92) {
  const edges = new THREE.EdgesGeometry(sourceGeometry, thresholdAngle);
  const posAttr = edges.getAttribute("position");
  const group = new THREE.Group();
  group.name = "ink_creases";
  if (!posAttr || posAttr.count < 2) {
    edges.dispose();
    return group;
  }

  // Chain consecutive connected segments into clean polylines so no phantom bridges appear.
  const chains = [];
  let current = [];
  const keyOf = (x, y, z) => `${Math.round(x * 1e4)},${Math.round(y * 1e4)},${Math.round(z * 1e4)}`;
  let lastKey = null;

  for (let i = 0; i < posAttr.count; i += 2) {
    const x0 = posAttr.getX(i);
    const y0 = posAttr.getY(i);
    const z0 = posAttr.getZ(i);
    const x1 = posAttr.getX(i + 1);
    const y1 = posAttr.getY(i + 1);
    const z1 = posAttr.getZ(i + 1);
    const k0 = keyOf(x0, y0, z0);
    const k1 = keyOf(x1, y1, z1);

    if (current.length > 0 && k0 === lastKey) {
      current.push(x1, y1, z1);
    } else {
      if (current.length >= 6) chains.push(current);
      current = [x0, y0, z0, x1, y1, z1];
    }
    lastKey = k1;
  }
  if (current.length >= 6) chains.push(current);
  edges.dispose();

  const mat = new LineMaterial({
    color: colorHex,
    linewidth,
    transparent: opacity < 1,
    opacity,
    worldUnits: false,
    depthTest: true,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  mat.resolution.set(1080, 1920);
  _lineMaterials.add(mat);

  // One Line2 per continuous chain avoids bridging unrelated disconnected edges.
  for (const chain of chains) {
    const lGeo = new LineGeometry();
    lGeo.setPositions(chain);
    const line = new Line2(lGeo, mat);
    line.computeLineDistances();
    line.frustumCulled = true;
    group.add(line);
  }
  return group;
}

/**
 * Wraps a primary mesh inside a Group alongside its ink hull and optional crease lines.
 */
export function buildInkMesh(geometry, material, {
  hullThickness = 0.022,
  creaseAngle = 22,
  creaseWidth = 2.2,
  hullColor = 0x2c1a16,
  castShadow = true,
  receiveShadow = true,
  addCreases = true,
} = {}) {
  const root = new THREE.Group();
  const main = new THREE.Mesh(geometry, material);
  main.castShadow = castShadow;
  main.receiveShadow = receiveShadow;
  root.add(main);
  root.userData.mesh = main;

  if (hullThickness > 0) {
    root.add(createInvertedHull(geometry, hullThickness, hullColor));
  }
  if (addCreases) {
    root.add(createCreaseLines(geometry, creaseAngle, creaseWidth, hullColor));
  }
  return root;
}

/**
 * Procedural mottled stone/marble CanvasTexture with sRGB tagging and optional tile seams.
 */
export function createPaintedStoneTexture({
  baseHex = "#E4CCA5",
  accentHex = "#C8A677",
  mortarHex = "#3C2920",
  cols = 4,
  rows = 4,
  size = 512,
  repeatX = 1,
  repeatY = 1,
  seed = 11,
} = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  let s = seed >>> 0;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  // Soft painterly brush mottling
  for (let i = 0; i < 160; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 18 + rand() * 58;
    ctx.fillStyle = rand() > 0.45 ? accentHex : "#FFFFFF";
    ctx.globalAlpha = 0.04 + rand() * 0.06;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  if (cols > 0 && rows > 0) {
    const cw = size / cols;
    const ch = size / rows;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const shade = (rand() - 0.5) * 0.12;
        ctx.fillStyle = shade > 0 ? "#FFFFFF" : "#000000";
        ctx.globalAlpha = Math.abs(shade);
        ctx.fillRect(c * cw + offset + 3, r * ch + 3, cw - 6, ch - 6);
      }
    }
    ctx.globalAlpha = 0.48;
    ctx.strokeStyle = mortarHex;
    ctx.lineWidth = 3;
    for (let r = 0; r <= rows; r++) {
      const y = Math.round(r * ch);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
      if (r < rows) {
        const offset = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= cols + 1; c++) {
          const x = Math.round(c * cw + offset);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, Math.round((r + 1) * ch));
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1.0;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

/**
 * Brushed/patinated bronze metal albedo with carved geometric panel seams (sRGB).
 */
export function createBronzePanelTexture({ size = 512, seed = 23 } = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, "#B87A3D");
  grad.addColorStop(0.5, "#945B2A");
  grad.addColorStop(1, "#6C4221");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  let s = seed >>> 0;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  // Horizontal brushed patina grain + subtle verdigris flecks
  for (let i = 0; i < 220; i++) {
    ctx.fillStyle = rand() > 0.85 ? "#487E6B" : "#E5AE66";
    ctx.globalAlpha = 0.05 + rand() * 0.07;
    ctx.fillRect(rand() * size, rand() * size, 30 + rand() * 140, 2 + rand() * 4);
  }
  ctx.globalAlpha = 1.0;

  // Border frame & ancient coffered inset rectangles
  ctx.strokeStyle = "#2C1A16";
  ctx.lineWidth = 8;
  ctx.strokeRect(18, 18, size - 36, size - 36);
  ctx.lineWidth = 5;
  ctx.strokeRect(42, 42, size - 84, size * 0.40);
  ctx.strokeRect(42, size * 0.52, size - 84, size * 0.40);

  // Corner bronze rivet bosses
  const pts = [
    [32, 32], [size - 32, 32], [32, size - 32], [size - 32, size - 32],
    [size * 0.5, 32], [size * 0.5, size - 32],
  ];
  for (const [px, py] of pts) {
    ctx.fillStyle = "#D49B4E";
    ctx.beginPath();
    ctx.arc(px, py, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a gentle spherical/pill tangent-space normalMap DataTexture (`NoColorSpace`)
 * so flat 2.5D character cards catch genuine crescent rim lights and split key shadows.
 */
export function createCardNormalMap(size = 128, strength = 0.52) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const ny = ((y / (size - 1)) * 2 - 1) * strength;
    for (let x = 0; x < size; x++) {
      const nx = ((x / (size - 1)) * 2 - 1) * strength;
      const z2 = Math.max(0.05, 1.0 - nx * nx - ny * ny);
      const nz = Math.sqrt(z2);
      const len = Math.hypot(nx, ny, nz);
      const i = (y * size + x) * 4;
      data[i] = Math.round(((nx / len) * 0.5 + 0.5) * 255);
      data[i + 1] = Math.round(((-ny / len) * 0.5 + 0.5) * 255);
      data[i + 2] = Math.round(((nz / len) * 0.5 + 0.5) * 255);
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size);
  tex.colorSpace = THREE.NoColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
