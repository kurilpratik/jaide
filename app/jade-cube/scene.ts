import {
  ACESFilmicToneMapping,
  ClampToEdgeWrapping,
  HalfFloatType,
  type IUniform,
  LinearFilter,
  Matrix3,
  Matrix4,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  type TextureDataType,
  UnsignedByteType,
  Vector3,
  WebGL3DRenderTarget,
  WebGLRenderer,
  type Wrapping,
} from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { createCubeGeometry } from "./geometry";
import { emberShader, fragmentShader, haloFragmentShader, haloVertexShader, noiseShader, vertexShader } from "./shaders";
import type { JadeState } from "./state";
import { createVeinTextures } from "./veins";

const FIELD_OF_VIEW = 18;
const NOISE_SIZE = 64;
/** Width of the glow around the cube, in cube widths. */
const HALO_SIZE = 1.95;
const RADIANS = Math.PI / 180;

export type JadeSceneOptions = { maxPixelRatio: number; compact: boolean };

function bakeVolume(renderer: WebGLRenderer, shader: string, type: TextureDataType, wrapping: Wrapping, inputs: Record<string, IUniform> = {}) {
  const target = new WebGL3DRenderTarget(NOISE_SIZE, NOISE_SIZE, NOISE_SIZE, {
    minFilter: LinearFilter,
    magFilter: LinearFilter,
    depthBuffer: false,
    type,
  });
  target.texture.wrapS = target.texture.wrapT = target.texture.wrapR = wrapping;
  const material = new ShaderMaterial({
    uniforms: { uSlice: { value: 0 }, ...inputs },
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: shader,
    depthTest: false,
    depthWrite: false,
  });
  const quad = new FullScreenQuad(material);
  for (let i = 0; i < NOISE_SIZE; i++) {
    material.uniforms.uSlice.value = (i + 0.5) / NOISE_SIZE;
    renderer.setRenderTarget(target, i);
    quad.render(renderer);
  }
  renderer.setRenderTarget(null);
  quad.dispose();
  material.dispose();
  return target;
}

/** Draws `state` onto `canvas`, and only when something in it has changed. */
export async function createJadeScene(canvas: HTMLCanvasElement, state: JadeState, options: JadeSceneOptions) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping;

  const noise = bakeVolume(renderer, noiseShader, UnsignedByteType, RepeatWrapping);
  const embers = bakeVolume(renderer, emberShader, HalfFloatType, ClampToEdgeWrapping, { uNoise: { value: noise.texture } });
  const veins = createVeinTextures(options.compact ? 512 : 1024);
  const geometry = createCubeGeometry();
  const uniforms = {
    uNoise: { value: noise.texture },
    uEmbers: { value: embers.texture },
    uVeinCore: { value: veins.core },
    uVeinHalo: { value: veins.halo },
    uToWorld: { value: new Matrix3() },
    uLight: { value: new Vector3() },
    uGlow: { value: 1 },
    uTranslucency: { value: 1 },
    uClouds: { value: 1 },
    uVeins: { value: 1 },
    uWarmth: { value: 1 },
    uPolish: { value: 1 },
  };
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    defines: { STEPS: options.compact ? 18 : 26 },
  });
  const cube = new Mesh(geometry, material);
  const scene = new Scene();
  const haloMaterial = new ShaderMaterial({
    vertexShader: haloVertexShader,
    fragmentShader: haloFragmentShader,
    uniforms: { uStrength: { value: 0 } },
    transparent: true,
    depthWrite: false,
  });
  const halo = new Mesh(new PlaneGeometry(), haloMaterial);
  scene.add(cube, halo);
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 100);
  const turn = new Matrix4();
  const forward = new Vector3();

  let width = 0;
  let height = 0;
  let sharpness = 1;
  let appliedSharpness = 1;
  let disposed = false;

  function applySize(value: number) {
    appliedSharpness = value;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, options.maxPixelRatio) * value);
    renderer.setSize(width, height, false);
  }

  function render() {
    if (disposed || !width || !height) return;
    const { rotation, position, light, material: look } = state;
    cube.rotation.set(rotation.x * RADIANS, rotation.y * RADIANS, rotation.z * RADIANS);
    cube.position.set(position.x, position.y, position.z);
    cube.scale.setScalar(Math.max(state.scale, 0.0001) / 2);
    uniforms.uToWorld.value.setFromMatrix4(turn.makeRotationFromEuler(cube.rotation));
    uniforms.uLight.value.set(light.intensity, light.back, light.ambient);
    uniforms.uGlow.value = light.glow;
    uniforms.uTranslucency.value = look.translucency;
    uniforms.uClouds.value = look.clouds;
    uniforms.uVeins.value = look.veins;
    uniforms.uWarmth.value = look.warmth;
    uniforms.uPolish.value = look.polish;

    const aspect = width / height;
    const half = Math.tan((FIELD_OF_VIEW * RADIANS) / 2);
    camera.aspect = aspect;
    // On tall canvases hold the horizontal angle instead, so the cube always fits.
    camera.fov = (2 * Math.atan(half / Math.min(aspect, 1))) / RADIANS;
    camera.zoom = state.camera.zoom;
    camera.position.set(state.camera.x, state.camera.y, state.camera.z);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    halo.quaternion.copy(camera.quaternion);
    halo.position.copy(cube.position).addScaledVector(camera.getWorldDirection(forward), state.scale);
    halo.scale.setScalar(Math.max(state.scale, 0.0001) * HALO_SIZE);
    haloMaterial.uniforms.uStrength.value = 0.62 * light.halo * light.intensity;
    renderer.render(scene, camera);
  }

  const groups: Record<string, number>[] = [state.rotation, state.position, state.camera, state.light, state.material];
  let seen: number[] = [];
  function changed() {
    const now = [state.scale, ...groups.flatMap((group) => Object.values(group))];
    const different = now.some((value, i) => value !== seen[i]);
    seen = now;
    return different;
  }

  let frame = 0;
  let previous = 0;
  let still = 0;
  let slow = 0;
  function tick(time: number) {
    frame = requestAnimationFrame(tick);
    const delta = time - previous;
    previous = time;
    if (changed()) {
      // Trade resolution for speed while moving if this device cannot keep up, then sharpen at rest.
      slow = still === 0 && delta > 28 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 12 && sharpness > 0.65) {
        sharpness *= 0.82;
        slow = 0;
      }
      if (appliedSharpness !== sharpness) applySize(sharpness);
      still = 0;
      render();
    } else {
      still += delta;
      if (still > 250 && appliedSharpness !== 1) {
        applySize(1);
        render();
      }
    }
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    geometry.dispose();
    material.dispose();
    halo.geometry.dispose();
    haloMaterial.dispose();
    veins.core.dispose();
    veins.halo.dispose();
    noise.dispose();
    embers.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }

  // Compile away from the first frame so the page does not stall.
  try {
    await renderer.compileAsync(scene, camera);
  } catch (error) {
    dispose();
    throw error;
  }

  return {
    resize(nextWidth: number, nextHeight: number) {
      if (disposed || (nextWidth === width && nextHeight === height)) return;
      width = nextWidth;
      height = nextHeight;
      applySize(appliedSharpness);
      render();
    },
    /** Pauses the frame loop, for example while the canvas is off screen. */
    setActive(active: boolean) {
      if (disposed) return;
      cancelAnimationFrame(frame);
      if (!active) return;
      previous = performance.now();
      still = 1;
      frame = requestAnimationFrame(tick);
    },
    dispose,
  };
}

export type JadeScene = Awaited<ReturnType<typeof createJadeScene>>;
