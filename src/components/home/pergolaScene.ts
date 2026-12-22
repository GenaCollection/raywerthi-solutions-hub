/**
 * Small projection engine for the louvred-roof drawing. World units are metres,
 * z is up, and shadows are true projections along the sun direction.
 */
type Vec3 = [number, number, number];

export interface Shape {
  d: string;
  fill: string;
}

export interface PergolaFrame {
  floor: string;
  floorShadow: string;
  back: Shape[];
  furniture: { shape: Shape; shadow?: string; id: string }[];
  front: Shape[];
  slats: Shape[];
  rim: Shape[];
}

export const VIEW = { width: 1000, height: 700 };

const W = 6.3;
const D = 4.75;
const H = 2.6;
const BEAM = 0.24;
const POST = 0.15;
const SLATS = 24;

const YAW = (-32 * Math.PI) / 180;
const PITCH = (27 * Math.PI) / 180;
const DISTANCE = 17;
const SCALE = 1400;
const CENTER: Vec3 = [W / 2, D / 2, 0.75];

// Unit-height sun offset: a point at height z casts its shadow at (x + z*SX, y + z*SY).
const SX = 0.34;
const SY = -0.42;

const project = ([x, y, z]: Vec3): [number, number] => {
  const dx = x - CENTER[0];
  const dy = y - CENTER[1];
  const dz = z - CENTER[2];
  const rx = dx * Math.cos(YAW) - dy * Math.sin(YAW);
  const ry = dx * Math.sin(YAW) + dy * Math.cos(YAW);
  const depth = ry * Math.cos(PITCH) - dz * Math.sin(PITCH) + DISTANCE;
  const up = ry * Math.sin(PITCH) + dz * Math.cos(PITCH);
  return [VIEW.width / 2 + 38 + (rx / depth) * SCALE, VIEW.height / 2 - (up / depth) * SCALE];
};

// One decimal keeps the prerendered markup small and identical between server and browser.
// Consistent winding lets overlapping shadows share one path and merge without darkening twice.
const path = (points: Vec3[]) => {
  const flat = points.map(project);
  const area = flat.reduce((sum, [x, y], i) => {
    const [nx, ny] = flat[(i + 1) % flat.length];
    return sum + x * ny - nx * y;
  }, 0);
  if (area < 0) flat.reverse();
  return `M${flat.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}Z`;
};

const cast = ([x, y, z]: Vec3, plane: number): Vec3 => [x + (z - plane) * SX, y + (z - plane) * SY, plane];

/** Visible faces of an axis-aligned box: top, front (-y) and the side facing the camera. */
const box = (
  x0: number,
  y0: number,
  z0: number,
  x1: number,
  y1: number,
  z1: number,
  [top, front, side]: string[],
): Shape[] => [
  {
    d: path([
      [x1, y0, z0],
      [x1, y1, z0],
      [x1, y1, z1],
      [x1, y0, z1],
    ]),
    fill: side,
  },
  {
    d: path([
      [x0, y0, z0],
      [x1, y0, z0],
      [x1, y0, z1],
      [x0, y0, z1],
    ]),
    fill: front,
  },
  {
    d: path([
      [x0, y0, z1],
      [x1, y0, z1],
      [x1, y1, z1],
      [x0, y1, z1],
    ]),
    fill: top,
  },
];

const metal = ['#4a525c', '#272e37', '#363e48'];
const metalInner = ['#4a525c', '#1f252d', '#2b323b'];

const post = (x: number, y: number) => box(x, y, 0, x + POST, y + POST, H - BEAM, metal);

const convexShadow = (corners: Vec3[], plane: number) => path(corners.map((c) => cast(c, plane)));

interface Block {
  id: string;
  size: [number, number, number, number, number, number];
  colors: string[];
}

const fabric = ['#efe6d6', '#cdbfa8', '#b9aa92'];
const wood = ['#c69a66', '#8f6a40', '#7c5a34'];

// Ordered far to near for painting.
const blocks: Block[] = [
  { id: 'sofa-back', size: [1.5, 3.75, 0, 4.7, 4.0, 0.78], colors: fabric },
  { id: 'sofa-seat', size: [1.5, 2.9, 0, 4.7, 3.75, 0.42], colors: fabric },
  { id: 'chaise', size: [1.5, 1.9, 0, 2.4, 2.9, 0.42], colors: fabric },
  { id: 'table', size: [3.0, 1.55, 0, 4.4, 2.25, 0.34], colors: wood },
];

const mix = (a: number[], b: number[], k: number) =>
  `rgb(${a.map((v, i) => Math.round(v + ((b[i] ?? v) - v) * k)).join(',')})`;

/** Share of the travel spent rotating the slats; the rest slides them together to clear the sky. */
const TILT_SHARE = 0.55;
const PACKED_PITCH = 0.05;

/** @param open 0 = slats flat and overlapping, 0.55 = upright, 1 = gathered at the far side */
export const buildPergola = (open: number): PergolaFrame => {
  const angle = Math.min(1, open / TILT_SHARE) * (Math.PI / 2) * 0.97;
  const t = Math.max(0, (open - TILT_SHARE) / (1 - TILT_SHARE));
  const slide = t * t * (3 - 2 * t);
  const inner = { x0: BEAM / 2, x1: W - BEAM / 2, y0: BEAM / 2, y1: D - BEAM / 2 };
  const pitch = (inner.x1 - inner.x0) / SLATS;
  const half = (pitch * 1.04) / 2;
  const z = H - BEAM / 2;

  const quads = Array.from({ length: SLATS }, (_, i): Vec3[] => {
    const spread = inner.x0 + pitch * (i + 0.5);
    const packed = inner.x0 + PACKED_PITCH * (i + 0.5);
    const cx = spread + (packed - spread) * slide;
    const dx = half * Math.cos(angle);
    const dz = half * Math.sin(angle);
    return [
      [cx - dx, inner.y0, z - dz],
      [cx + dx, inner.y0, z + dz],
      [cx + dx, inner.y1, z + dz],
      [cx - dx, inner.y1, z - dz],
    ];
  });

  const slatFill = mix([244, 242, 236], [190, 186, 176], Math.sin(angle));
  const frameBars: [number, number, number, number][] = [
    [0, 0, W, BEAM / 2],
    [0, D - BEAM / 2, W, D],
    [0, 0, BEAM / 2, D],
    [W - BEAM / 2, 0, W, D],
  ];

  const shadowOn = (plane: number) =>
    [
      ...quads.map((q) => convexShadow(q, plane)),
      ...frameBars.map(([x0, y0, x1, y1]) =>
        convexShadow(
          [
            [x0, y0, H],
            [x1, y0, H],
            [x1, y1, H],
            [x0, y1, H],
          ],
          plane,
        ),
      ),
    ].join('');

  const contact = blocks
    .map(({ size: [x0, y0, , x1, y1, z1] }) =>
      // Outline of the box shadow for a sun that pushes shadows towards +x, -y.
      path([
        [x0, y1, 0],
        [x0, y0, 0],
        cast([x0, y0, z1], 0),
        cast([x1, y0, z1], 0),
        cast([x1, y1, z1], 0),
        [x1, y1, 0],
      ]),
    )
    .join('');

  const F = 0.7;
  return {
    floor: path([
      [-F, -F - 0.9, 0],
      [W + F, -F - 0.9, 0],
      [W + F, D + F, 0],
      [-F, D + F, 0],
    ]),
    floorShadow: shadowOn(0) + contact,
    back: [
      ...post(0, D - POST),
      ...post(W - POST, D - POST),
      ...post(0, 0),
      ...box(0, 0, H - BEAM, BEAM / 2, D, H, metalInner),
      ...box(0, D - BEAM / 2, H - BEAM, W, D, H, metalInner),
    ],
    furniture: blocks.flatMap(({ id, size, colors }) =>
      box(...size, colors).map((shape, i) => ({
        id: `${id}-${i}`,
        shape,
        shadow: i === 2 ? shadowOn(size[5]) : undefined,
      })),
    ),
    front: post(W - POST, 0),
    slats: quads.map((q) => ({ d: path(q), fill: slatFill })),
    rim: [...box(W - BEAM / 2, 0, H - BEAM, W, D, H, metal), ...box(0, 0, H - BEAM, W, BEAM / 2, H, metal)],
  };
};
