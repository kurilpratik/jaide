import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";

const BEVEL = 0.062;

/**
 * A cube from -1 to 1 with rounded edges that vary a little in width and faces that are very slightly
 * out of true, as if cut by hand. Extra rows sit in the bevels, where the curvature is.
 */
export function createCubeGeometry() {
  const rows: number[] = [];
  const inner = 1 - BEVEL * 1.4;
  for (let i = 0; i < 6; i++) rows.push(-1 + ((1 - inner) * i) / 6);
  for (let i = 0; i <= 10; i++) rows.push(-inner + (2 * inner * i) / 10);
  for (let i = 1; i <= 6; i++) rows.push(inner + ((1 - inner) * i) / 6);

  // Outward, then two directions across the face, ordered so the triangles face outwards.
  const sides: [Vector3, Vector3, Vector3][] = [];
  for (const s of [-1, 1]) {
    sides.push([new Vector3(s, 0, 0), new Vector3(0, s, 0), new Vector3(0, 0, 1)]);
    sides.push([new Vector3(0, s, 0), new Vector3(0, 0, s), new Vector3(1, 0, 0)]);
    sides.push([new Vector3(0, 0, s), new Vector3(s, 0, 0), new Vector3(0, 1, 0)]);
  }

  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  const n = rows.length;
  const at = new Vector3();
  const core = new Vector3();
  const normal = new Vector3();
  for (const [out, u, v] of sides) {
    const first = positions.length / 3;
    for (const b of rows)
      for (const a of rows) {
        at.copy(out).addScaledVector(u, a).addScaledVector(v, b);
        const uneven = Math.sin(at.x * 2.3 + 1.1) + Math.sin(at.y * 2.9 - 0.6) + Math.sin(at.z * 2.1 + 2.4);
        const radius = BEVEL * (1 + uneven * 0.12);
        core.copy(at).clampScalar(-1 + radius, 1 - radius);
        normal.copy(at).sub(core).normalize();
        at.copy(core).addScaledVector(normal, radius);
        const bow = 1 + 0.006 * Math.sin(at.x * 1.7 + at.y * 1.3 + 0.8) + 0.005 * Math.sin(at.z * 2.2 - at.y * 1.9);
        positions.push(at.x * bow, at.y * bow, at.z * bow);
        normals.push(normal.x, normal.y, normal.z);
      }
    for (let j = 0; j < n - 1; j++)
      for (let i = 0; i < n - 1; i++) {
        const q = first + j * n + i;
        indices.push(q, q + 1, q + n + 1, q, q + n + 1, q + n);
      }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  return geometry;
}
