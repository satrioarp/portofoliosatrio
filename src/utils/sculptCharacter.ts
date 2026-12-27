import * as THREE from 'three';

/** Polynomial smooth-minimum for seamless organic anatomical blending */
function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function sdCapsule(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  r: number
): number {
  const pax = px - ax,
    pay = py - ay,
    paz = pz - az;
  const bax = bx - ax,
    bay = by - ay,
    baz = bz - az;
  const baDot = bax * bax + bay * bay + baz * baz;
  const h = Math.min(Math.max((pax * bax + pay * bay + paz * baz) / baDot, 0), 1);
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  const dz = paz - baz * h;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r;
}

function sdEllipsoid(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number
): number {
  const x = (px - cx) / rx;
  const y = (py - cy) / ry;
  const z = (pz - cz) / rz;
  const k0 = Math.sqrt(x * x + y * y + z * z);
  if (k0 < 1e-6) return -Math.min(rx, ry, rz);
  const x2 = x / rx;
  const y2 = y / ry;
  const z2 = z / rz;
  const k1 = Math.sqrt(x2 * x2 + y2 * y2 + z2 * z2);
  return (k0 * (k0 - 1)) / k1;
}

/**
 * Evaluates a continuous, anatomically proportioned kneeling human SDF.
 * Facing +X, resting flush on y = 0.
 */
function sampleHumanSDF(x: number, y: number, z: number): number {
  const az = Math.abs(z); // Bilateral symmetry

  // 1. Cranium + sleek tilted visor/jaw
  const cranium = sdEllipsoid(x, y, z, 0.38, 1.36, 0, 0.21, 0.23, 0.18);
  const jaw = sdCapsule(x, y, z, 0.36, 1.32, 0, 0.49, 1.22, 0, 0.13);
  let head = smin(cranium, jaw, 0.08);
  // Carve flat sleek visor plane on front-bottom of face (matching reference)
  const visorPlane = (x - 0.5) * 0.78 - (y - 1.28) * 0.62;
  head = Math.max(head, visorPlane);

  // 2. Neck & Trapezius
  const neck = sdCapsule(x, y, z, 0.33, 1.26, 0, 0.16, 1.04, 0, 0.11);
  const trap = sdCapsule(x, y, az, 0.18, 1.08, 0.04, 0.02, 0.94, 0.22, 0.12);

  // 3. Arched Spine, Ribcage, Waist & Pelvis
  const chest = sdCapsule(x, y, z, 0.06, 0.92, 0, -0.1, 0.62, 0, 0.25);
  const waist = sdCapsule(x, y, z, -0.1, 0.62, 0, -0.22, 0.32, 0, 0.21);
  const pelvis = sdEllipsoid(x, y, z, -0.22, 0.24, 0, 0.26, 0.22, 0.25);

  let body = smin(head, neck, 0.09);
  body = smin(body, trap, 0.11);
  body = smin(body, chest, 0.14);
  body = smin(body, waist, 0.12);
  body = smin(body, pelvis, 0.12);

  // 4. Shoulders, Upper Arms, Forearms & Clasped Hands resting on knee
  const shoulder = sdEllipsoid(x, y, az, 0.04, 0.88, 0.27, 0.15, 0.15, 0.14);
  const upperArm = sdCapsule(x, y, az, 0.04, 0.85, 0.27, 0.24, 0.48, 0.24, 0.105);
  const forearm = sdCapsule(x, y, az, 0.24, 0.48, 0.24, 0.56, 0.22, 0.11, 0.085);
  const hands = sdEllipsoid(x, y, z, 0.59, 0.19, 0, 0.11, 0.08, 0.13);

  body = smin(body, shoulder, 0.11);
  body = smin(body, upperArm, 0.08);
  body = smin(body, forearm, 0.07);
  body = smin(body, hands, 0.06);

  // 5. Thighs, Knees & Folded Calves resting flush on y = 0
  const thigh = sdCapsule(x, y, az, -0.18, 0.18, 0.17, 0.42, 0.15, 0.16, 0.145);
  const calf = sdCapsule(x, y, az, 0.4, 0.11, 0.16, -0.22, 0.08, 0.14, 0.105);

  body = smin(body, thigh, 0.11);
  body = smin(body, calf, 0.08);

  // Flatten bottom cleanly at y = 0.01 so it sits flush on asphalt
  body = Math.max(body, 0.01 - y);

  return body;
}

/**
 * Generates a single seamless, smooth-shaded BufferGeometry using Surface Nets
 * + 2 passes of Laplacian smoothing. Runs once at startup in ~35ms.
 */
export function createSculptedHumanGeometry(): THREE.BufferGeometry {
  const nx = 64,
    ny = 72,
    nz = 46;
  const minX = -0.6,
    maxX = 0.85;
  const minY = -0.05,
    maxY = 1.65;
  const minZ = -0.52,
    maxZ = 0.52;

  const dx = (maxX - minX) / (nx - 1);
  const dy = (maxY - minY) / (ny - 1);
  const dz = (maxZ - minZ) / (nz - 1);

  const field = new Float32Array(nx * ny * nz);
  const idx = (i: number, j: number, k: number) => i + nx * (j + ny * k);

  for (let k = 0; k < nz; k++) {
    const z = minZ + k * dz;
    for (let j = 0; j < ny; j++) {
      const y = minY + j * dy;
      for (let i = 0; i < nx; i++) {
        const x = minX + i * dx;
        field[idx(i, j, k)] = sampleHumanSDF(x, y, z);
      }
    }
  }

  const cellVert = new Int32Array((nx - 1) * (ny - 1) * (nz - 1)).fill(-1);
  const cellIdx = (i: number, j: number, k: number) =>
    i + (nx - 1) * (j + (ny - 1) * k);

  const verts: number[] = [];
  const edges: [number, number][] = [
    [0, 1], [2, 3], [4, 5], [6, 7],
    [0, 2], [1, 3], [4, 6], [5, 7],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  const cornerOffsets: [number, number, number][] = [
    [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0],
    [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1],
  ];

  // 1. Place one vertex per sign-changing voxel cell
  for (let k = 0; k < nz - 1; k++) {
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        const vals = [
          field[idx(i, j, k)],
          field[idx(i + 1, j, k)],
          field[idx(i, j + 1, k)],
          field[idx(i + 1, j + 1, k)],
          field[idx(i, j, k + 1)],
          field[idx(i + 1, j, k + 1)],
          field[idx(i, j + 1, k + 1)],
          field[idx(i + 1, j + 1, k + 1)],
        ];

        let mask = 0;
        for (let c = 0; c < 8; c++) {
          if (vals[c] < 0) mask |= 1 << c;
        }
        if (mask === 0 || mask === 255) continue;

        let sx = 0,
          sy = 0,
          sz = 0,
          count = 0;
        for (const [a, b] of edges) {
          if ((vals[a] < 0) !== (vals[b] < 0)) {
            const t = vals[a] / (vals[a] - vals[b]);
            const ca = cornerOffsets[a];
            const cb = cornerOffsets[b];
            sx += ca[0] + t * (cb[0] - ca[0]);
            sy += ca[1] + t * (cb[1] - ca[1]);
            sz += ca[2] + t * (cb[2] - ca[2]);
            count++;
          }
        }

        const vId = verts.length / 3;
        cellVert[cellIdx(i, j, k)] = vId;
        verts.push(
          minX + (i + sx / count) * dx,
          minY + (j + sy / count) * dy,
          minZ + (k + sz / count) * dz
        );
      }
    }
  }

  // 2. Connect adjacent cell vertices into quads (2 triangles each)
  const indices: number[] = [];
  const addQuad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) {
      indices.push(a, c, b, a, d, c);
    } else {
      indices.push(a, b, c, a, c, d);
    }
  };

  for (let k = 1; k < nz - 1; k++) {
    for (let j = 1; j < ny - 1; j++) {
      for (let i = 1; i < nx - 1; i++) {
        const v0 = field[idx(i, j, k)];

        // X-axis edge
        if (i < nx - 1) {
          const v1 = field[idx(i + 1, j, k)];
          if ((v0 < 0) !== (v1 < 0)) {
            addQuad(
              cellVert[cellIdx(i, j - 1, k - 1)],
              cellVert[cellIdx(i, j, k - 1)],
              cellVert[cellIdx(i, j, k)],
              cellVert[cellIdx(i, j - 1, k)],
              v0 < 0
            );
          }
        }

        // Y-axis edge
        if (j < ny - 1) {
          const v1 = field[idx(i, j + 1, k)];
          if ((v0 < 0) !== (v1 < 0)) {
            addQuad(
              cellVert[cellIdx(i - 1, j, k - 1)],
              cellVert[cellIdx(i - 1, j, k)],
              cellVert[cellIdx(i, j, k)],
              cellVert[cellIdx(i, j, k - 1)],
              v0 < 0
            );
          }
        }

        // Z-axis edge
        if (k < nz - 1) {
          const v1 = field[idx(i, j, k + 1)];
          if ((v0 < 0) !== (v1 < 0)) {
            addQuad(
              cellVert[cellIdx(i - 1, j - 1, k)],
              cellVert[cellIdx(i, j - 1, k)],
              cellVert[cellIdx(i, j, k)],
              cellVert[cellIdx(i - 1, j, k)],
              v0 < 0
            );
          }
        }
      }
    }
  }

  // 3. Two passes of gentle Laplacian smoothing for silky-smooth organic silhouette
  const vertCount = verts.length / 3;
  const neighbors: number[][] = Array.from({ length: vertCount }, () => []);
  for (let t = 0; t < indices.length; t += 3) {
    const a = indices[t],
      b = indices[t + 1],
      c = indices[t + 2];
    neighbors[a].push(b, c);
    neighbors[b].push(a, c);
    neighbors[c].push(a, b);
  }

  let current = new Float32Array(verts);
  let next = new Float32Array(verts.length);
  for (let pass = 0; pass < 2; pass++) {
    for (let v = 0; v < vertCount; v++) {
      const nb = neighbors[v];
      if (nb.length === 0) {
        next[v * 3] = current[v * 3];
        next[v * 3 + 1] = current[v * 3 + 1];
        next[v * 3 + 2] = current[v * 3 + 2];
        continue;
      }
      let ax = 0,
        ay = 0,
        az = 0;
      for (const n of nb) {
        ax += current[n * 3];
        ay += current[n * 3 + 1];
        az += current[n * 3 + 2];
      }
      ax /= nb.length;
      ay /= nb.length;
      az /= nb.length;
      next[v * 3] = current[v * 3] * 0.5 + ax * 0.5;
      next[v * 3 + 1] = current[v * 3 + 1] * 0.5 + ay * 0.5;
      next[v * 3 + 2] = current[v * 3 + 2] * 0.5 + az * 0.5;
    }
    const tmp = current;
    current = next;
    next = tmp;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(current, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
