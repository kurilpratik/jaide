type Axes = { x: number; y: number; z: number };

/** Every value is a plain number, so GSAP (or anything else) can tween it directly. */
export type JadeState = {
  /** Degrees. `y` spins the cube about its own upright axis; `x` then tips it towards the viewer. */
  rotation: Axes;
  /** In cube widths: `x: 1` moves the cube right by its own width. */
  position: Axes;
  scale: number;
  /** Position in cube widths. The camera always looks at the centre of the canvas. */
  camera: Axes & { zoom: number };
  /** Multipliers. `glow` is the light inside the stone, `halo` what spills out around it, `back` the lamp behind. */
  light: { intensity: number; glow: number; halo: number; back: number; ambient: number };
  /** Multipliers, 1 being the tuned look. */
  material: { translucency: number; clouds: number; veins: number; warmth: number; polish: number };
};

export type JadeInitialState = {
  [K in keyof JadeState]?: JadeState[K] extends number ? number : Partial<JadeState[K]>;
};

export function createJadeState(initial: JadeInitialState = {}): JadeState {
  return {
    rotation: { x: 0, y: 42, z: 0, ...initial.rotation },
    position: { x: 0, y: 0, z: 0, ...initial.position },
    scale: initial.scale ?? 1,
    camera: { x: 0, y: 2.5, z: 6.8, zoom: 1, ...initial.camera },
    light: { intensity: 1, glow: 1, halo: 1, back: 1, ambient: 1, ...initial.light },
    material: { translucency: 1, clouds: 1, veins: 1, warmth: 1, polish: 1, ...initial.material },
  };
}
