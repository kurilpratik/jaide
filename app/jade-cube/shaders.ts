export const vertexShader = /* glsl */ `
  varying vec3 vLocal;
  varying vec3 vNormalLocal;
  varying vec3 vEyeLocal;

  void main() {
    vLocal = position;
    vNormalLocal = normal;
    vEyeLocal = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Runs once at startup, one slice at a time: four independent tiling noises, so the jade shader
// looks its clouds up instead of computing them for every step of every pixel.
export const noiseShader = /* glsl */ `
  uniform float uSlice;
  varying vec2 vUv;

  float lattice(vec3 i, float period, float seed) {
    i = mod(i, period) + seed;
    i = fract(i * vec3(0.1031, 0.1030, 0.0973));
    i += dot(i, i.yxz + 33.33);
    return fract((i.x + i.y) * i.z);
  }

  float noise(vec3 p, float period, float seed) {
    p *= period;
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    vec2 o = vec2(0.0, 1.0);
    return mix(
      mix(mix(lattice(i + o.xxx, period, seed), lattice(i + o.yxx, period, seed), f.x),
          mix(lattice(i + o.xyx, period, seed), lattice(i + o.yyx, period, seed), f.x), f.y),
      mix(mix(lattice(i + o.xxy, period, seed), lattice(i + o.yxy, period, seed), f.x),
          mix(lattice(i + o.xyy, period, seed), lattice(i + o.yyy, period, seed), f.x), f.y),
      f.z);
  }

  void main() {
    vec3 p = vec3(vUv, uSlice);
    gl_FragColor = vec4(
      0.55 * noise(p, 4.0, 11.0) + 0.28 * noise(p, 8.0, 23.0) + 0.17 * noise(p, 16.0, 37.0),
      0.60 * noise(p, 16.0, 41.0) + 0.40 * noise(p, 32.0, 53.0),
      0.65 * noise(p, 4.0, 67.0) + 0.35 * noise(p, 8.0, 71.0),
      0.60 * noise(p, 4.0, 83.0) + 0.40 * noise(p, 8.0, 97.0));
  }
`;

// Also baked once: pockets of light held inside the stone, white at heart and greener as they spread.
export const emberShader = /* glsl */ `
  precision highp sampler3D;
  uniform sampler3D uNoise;
  uniform float uSlice;
  varying vec2 vUv;

  // Position, then brightness. They sit just under the faces, where they read as soft bright patches.
  const vec4 EMBERS[26] = vec4[26](
    vec4(-0.78, 0.42, -0.62, 1.00), vec4(-0.74, 0.10, 0.12, 1.15), vec4(-0.80, 0.48, 0.30, 0.60),
    vec4(-0.76, -0.38, 0.52, 0.80), vec4(-0.80, -0.55, -0.35, 0.75), vec4(-0.72, -0.15, -0.72, 0.55),
    vec4(-0.50, -0.62, 0.78, 0.80), vec4(0.30, 0.58, 0.78, 1.00), vec4(0.66, 0.22, 0.76, 1.05),
    vec4(-0.28, 0.12, 0.74, 0.50), vec4(0.16, -0.50, 0.78, 0.85), vec4(0.72, -0.62, 0.74, 0.70),
    vec4(0.78, 0.45, 0.20, 0.95), vec4(0.74, 0.05, -0.40, 1.10), vec4(0.80, -0.50, 0.22, 0.80),
    vec4(0.76, -0.42, -0.70, 0.75), vec4(0.45, 0.35, -0.78, 1.00), vec4(-0.20, 0.10, -0.76, 1.05),
    vec4(-0.55, 0.50, -0.78, 0.65), vec4(0.10, -0.55, -0.78, 0.85), vec4(-0.62, -0.48, -0.76, 0.75),
    vec4(-0.35, 0.80, -0.30, 0.70), vec4(0.40, 0.78, 0.25, 0.60), vec4(0.30, 0.80, -0.55, 0.65),
    vec4(-0.20, -0.80, 0.20, 0.80), vec4(0.45, -0.78, -0.30, 0.75));

  void main() {
    vec3 p = vec3(vUv, uSlice) * 2.0 - 1.0;
    p += (texture(uNoise, p * 0.40 + 0.37).rba - 0.5) * 0.55 + (texture(uNoise, p * 0.95 + 0.11).bar - 0.5) * 0.16;
    vec3 light = vec3(0.0);
    for (int i = 0; i < 26; i++) {
      float r = length(p - EMBERS[i].xyz);
      light += EMBERS[i].w * exp(-vec3(1.9, 0.35, 0.80) * r * 2.6) * (exp(-r * r * 38.0) + 0.13 * exp(-r * r * 7.0));
    }
    gl_FragColor = vec4(light, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  precision highp sampler3D;
  precision highp sampler2DArray;

  uniform sampler3D uNoise;
  uniform sampler3D uEmbers;
  uniform sampler2DArray uVeinCore;
  uniform sampler2DArray uVeinHalo;
  uniform mat3 uToWorld;
  uniform vec3 uLight; // intensity, back, ambient
  uniform float uGlow;
  uniform float uTranslucency;
  uniform float uClouds;
  uniform float uVeins;
  uniform float uWarmth;
  uniform float uPolish;

  varying vec3 vLocal;
  varying vec3 vNormalLocal;
  varying vec3 vEyeLocal;

  // The studio stays put while the stone turns. Directions point towards each lamp.
  const vec3 KEY = vec3(-0.451, 0.803, 0.390);
  const vec3 BACK = vec3(0.402, 0.385, -0.831);
  const vec3 LOW = vec3(-0.640, -0.320, -0.699);

  // Distance from a point inside the block to its surface.
  float leave(vec3 p, vec3 d) {
    vec3 t = (sign(d) - p) / (d + sign(d) * 1e-4);
    return max(min(min(t.x, t.y), t.z), 0.0);
  }

  float softbox(vec3 r, vec3 dir, vec3 side, vec2 size, float blur) {
    float facing = dot(r, dir);
    if (facing <= 0.0) return 0.0;
    vec2 q = abs(vec2(dot(r, side), dot(r, normalize(cross(dir, side)))) / facing) - size;
    vec2 edge = 1.0 - smoothstep(-blur, blur, q);
    return edge.x * edge.y;
  }

  // Environment seen in reflections and through the stone. It is never drawn on its own.
  vec3 studio(vec3 r, float blur) {
    vec3 c = mix(vec3(0.030, 0.036, 0.034), vec3(0.26, 0.30, 0.29), smoothstep(-0.5, 1.0, r.y)) * uLight.z;
    c += uLight.x * vec3(1.00, 0.98, 0.94) * 3.0
      * softbox(r, normalize(vec3(-0.35, 1.0, -0.15)), normalize(vec3(1.0, 0.35, 0.0)), vec2(0.55, 0.30), blur);
    c += uLight.x * vec3(0.90, 1.00, 0.97) * 1.5
      * softbox(r, normalize(vec3(-1.0, 0.30, 0.35)), normalize(vec3(0.35, 0.0, 1.0)), vec2(0.22, 0.60), blur);
    c += uLight.y * vec3(0.95, 1.00, 0.98) * 1.8
      * softbox(r, normalize(vec3(1.0, 0.45, -0.30)), normalize(vec3(0.30, 0.0, 1.0)), vec2(0.16, 0.55), blur);
    return c;
  }

  int faceOf(vec3 n) {
    vec3 a = abs(n);
    if (a.y > a.x && a.y > a.z) return n.y > 0.0 ? 4 : 5;
    if (a.x > a.z) return n.x < 0.0 ? 0 : 2;
    return n.z > 0.0 ? 1 : 3;
  }

  vec2 faceUv(int f, vec3 p) {
    vec2 uv = f == 0 ? vec2(p.z, -p.y)
      : f == 1 ? vec2(p.x, -p.y)
      : f == 2 ? vec2(-p.z, -p.y)
      : f == 3 ? vec2(-p.x, -p.y)
      : p.xz;
    return uv * 0.5 + 0.5;
  }

  vec3 faceNormal(int f) {
    return f == 0 ? vec3(-1.0, 0.0, 0.0)
      : f == 1 ? vec3(0.0, 0.0, 1.0)
      : f == 2 ? vec3(1.0, 0.0, 0.0)
      : f == 3 ? vec3(0.0, 0.0, -1.0)
      : f == 4 ? vec3(0.0, 1.0, 0.0)
      : vec3(0.0, -1.0, 0.0);
  }

  void main() {
    vec3 n = normalize(vNormalLocal);
    vec3 view = normalize(vLocal - vEyeLocal);
    int face = faceOf(n);
    vec3 outward = faceNormal(face);

    // Hand-polished stone is never optically flat.
    vec3 wave = texture(uNoise, vLocal * 0.50).rba - 0.5;
    vec3 pits = texture(uNoise, vLocal * 1.90 + 0.3).gra - 0.5;
    vec3 nb = normalize(n + wave * 0.10 + pits * 0.07);

    vec3 rd = refract(view, normalize(n + wave * 0.12), 1.0 / 1.61);
    float span = min(leave(vLocal, rd), 2.3);

    mat3 toLocal = transpose(uToWorld);
    vec3 key = toLocal * KEY;
    vec3 back = toLocal * BACK;
    vec3 low = toLocal * LOW;
    vec3 up = toLocal * vec3(0.0, 1.0, 0.0);

    vec3 absorb = vec3(1.70, 0.30, 0.62) / max(uTranslucency, 0.05);
    vec3 light = vec3(0.0);
    vec3 through = vec3(1.0);
    float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

    for (int i = 0; i < STEPS; i++) {
      // Steps bunch up near the surface, where most of what the eye sees happens.
      float a = float(i) / float(STEPS);
      float b = float(i + 1) / float(STEPS);
      float t0 = span * a * (0.35 + 0.65 * a);
      float t1 = span * b * (0.35 + 0.65 * b);
      float dt = t1 - t0;
      vec3 p = vLocal + rd * mix(t0, t1, jitter);

      vec4 big = texture(uNoise, p * 0.30 + 0.13);
      vec4 mid = texture(uNoise, p * 0.62 + 0.41 + (big.a - 0.5) * 0.25);
      float body = smoothstep(0.28, 0.74, big.r + (mid.r - 0.5) * 0.18);
      body = mix(0.4, body, uClouds);
      float milk = smoothstep(0.52, 0.82, big.b + (mid.b - 0.5) * 0.25) * uClouds * 0.5;

      float scatter = mix(0.30, 1.25, body) + 1.3 * milk;
      vec3 stoneAbsorb = absorb * mix(1.45, 0.62, body) * (1.0 - 0.45 * milk);
      vec3 reach = stoneAbsorb * 0.80 + scatter * 0.11;

      // How much of each lamp gets this deep into the block.
      vec3 lit = uLight.x * vec3(1.00, 0.97, 0.92) * 0.19 * exp(-reach * leave(p, key));
      lit += uLight.x * uLight.y * vec3(0.96, 1.00, 0.98) * 0.36 * exp(-reach * leave(p, back));
      lit += uLight.x * uLight.y * vec3(1.00, 0.96, 0.88) * 0.26 * exp(-reach * leave(p, low));
      lit += uLight.z * vec3(0.80, 0.92, 0.90) * 0.12 * exp(-reach * leave(p, up));
      lit += uLight.z * vec3(0.040, 0.075, 0.060);

      vec3 tint = mix(vec3(0.040, 0.27, 0.17), vec3(0.13, 0.48, 0.33), body);
      tint = mix(tint, vec3(0.80, 1.00, 0.93), milk * 0.85);
      tint = mix(tint, vec3(0.07, 0.40, 0.34), smoothstep(0.52, 0.70, big.a) * 0.45);

      // Iron staining creeps in from the edges of the block.
      vec3 e = smoothstep(vec3(0.76), vec3(1.0), abs(p) + (mid.a - 0.5) * 0.30);
      float edge = max(max(e.x * e.y, e.y * e.z), e.x * e.z);
      float base = (1.0 - smoothstep(-1.02, -0.78, p.y + (mid.a - 0.5) * 0.34));
      float patchy = smoothstep(0.46, 0.64, texture(uNoise, p * 0.30 + 0.71).a);
      float iron = max(edge * patchy, base * mix(0.22, 1.0, patchy)) * uWarmth;
      tint = mix(tint, vec3(0.80, 0.27, 0.02), clamp(iron * 1.1, 0.0, 0.92));
      stoneAbsorb = mix(stoneAbsorb, vec3(0.45, 1.70, 4.50), clamp(iron, 0.0, 0.95));

      // Veins are thin sheets that run inwards from the face and fade with depth.
      float sunk = max(1.0 - dot(p, outward), 0.0);
      vec2 drift = (big.ba - 0.5) * sunk * 0.55;
      float sheet = textureLod(uVeinHalo, vec3(faceUv(face, p) + drift, float(face)), sunk * 5.0).r;
      sheet *= exp(-sunk * 4.5) * uVeins;
      tint = mix(tint, vec3(0.50, 0.23, 0.05), clamp(sheet * 2.2, 0.0, 0.9));
      stoneAbsorb += vec3(1.6, 3.2, 5.0) * sheet * 2.4;

      vec3 total = stoneAbsorb + scatter;
      vec3 pass = exp(-total * dt);
      vec3 gleam = texture(uEmbers, p * 0.5 + 0.5).rgb * 4.0 * uGlow * uLight.x;
      gleam = mix(gleam, gleam * vec3(1.3, 0.42, 0.03), clamp(iron * 1.4, 0.0, 1.0));
      gleam += vec3(1.55, 0.31, 0.004) * iron * uGlow * uLight.x * 1.9;
      gleam *= 1.0 - clamp(sheet * 2.0, 0.0, 0.85);
      light += through * (lit * tint * scatter + gleam) / total * (1.0 - pass);
      through *= pass;
    }

    // The far side shows through where the stone is clear, with its veins as soft shadows.
    vec3 exit = vLocal + rd * span;
    exit /= max(max(abs(exit.x), abs(exit.y)), abs(exit.z));
    vec3 wall = step(vec3(0.999), abs(exit)) * sign(exit);
    int far = faceOf(wall);
    float shadow = textureLod(uVeinHalo, vec3(faceUv(far, exit), float(far)), 1.0).r;
    vec3 beyond = studio(uToWorld * rd, 0.8) + uGlow * vec3(0.16);
    light += pow(through, vec3(0.45)) * beyond * vec3(0.22, 0.80, 0.52) * (1.0 - clamp(shadow * 2.4, 0.0, 0.9) * uVeins * 0.9);
    // Faces turned from the key light fall off a little, so the cube keeps its form while it glows.
    float shape = 0.70 + 0.42 * clamp(dot(uToWorld * n, normalize(vec3(-0.75, 0.62, 0.25))), -0.3, 1.0);
    vec3 col = light * shape * 1.12;
    float bright = dot(col, vec3(0.25, 0.60, 0.15));
    col *= mix(0.72, 1.25, smoothstep(0.06, 0.55, bright));

    // The vein lines sit just under the polish, so they shift slightly against the surface.
    // Pushing the rounded edge out to the sharp cube makes both faces agree on where a vein crosses it.
    vec3 sharp = vLocal / max(max(abs(vLocal.x), abs(vLocal.y)), abs(vLocal.z));
    vec3 rim = 1.0 - smoothstep(0.80, 0.97, abs(sharp));
    float clear = face < 4 ? (face == 0 || face == 2 ? rim.z * rim.y : rim.x * rim.y) : rim.x * rim.z;
    vec3 under = sharp + rd * 0.030 * clear;
    vec2 wobble = (texture(uNoise, vLocal * 0.80).ra - 0.5) * 0.014;
    vec3 uv = vec3(faceUv(face, under) + wobble, float(face));
    float footprint = max(length(dFdx(vLocal)), length(dFdy(vLocal))) * 0.5;
    float lod = log2(max(footprint * float(textureSize(uVeinCore, 0).x) * 0.7, 1.0));
    float core = textureLod(uVeinCore, uv, lod).r;
    float skin = textureLod(uVeinCore, vec3(faceUv(face, sharp) + wobble, float(face)), lod + 1.0).r;
    float halo = textureLod(uVeinHalo, uv, 0.0).r;
    float broken = smoothstep(0.30, 0.52, texture(uNoise, vLocal * 1.15 + 0.2).r);
    float line = clamp((core * 0.85 + skin * 0.25) * mix(0.55, 1.0, broken), 0.0, 1.0) * uVeins;
    float glow = clamp(dot(col, vec3(0.3, 0.5, 0.2)), 0.0, 1.0);
    float gold = smoothstep(0.40, 0.62, texture(uNoise, vLocal * 0.55 + 0.5).b);
    vec3 mineral = mix(vec3(0.085, 0.030, 0.008), vec3(0.36, 0.14, 0.018), gold * 0.65) * (0.45 + glow);
    col = mix(col, vec3(0.60, 0.33, 0.07) * (0.25 + glow), clamp(halo * 0.45 * (0.3 + gold), 0.0, 0.35) * min(uVeins, 1.0));
    col = mix(col, mineral, clamp(line * 0.94, 0.0, 1.0));

    vec3 nw = uToWorld * nb;
    vec3 vw = uToWorld * view;
    float facing = clamp(-dot(nb, view), 0.0, 1.0);

    // Satin sheen: a broad soft reflection under a faint sharper one.
    float bevel = 1.0 - smoothstep(0.90, 0.995, dot(n, outward));
    float f = 0.050 * (1.0 - 0.45 * bevel) + 0.70 * pow(1.0 - facing, 5.0);
    vec3 r = reflect(vw, nw);
    float worn = 0.65 + 0.7 * texture(uNoise, vLocal * 0.75 + 0.9).r;
    col += (studio(r, 0.75) * 0.62 + studio(r, 0.22) * 0.38 * worn) * f * uPolish;
    // Thin stone along the edges lets the inner light escape.
    col += col * 0.18 * bevel * uGlow;
    // Light caught in the outermost skin of the stone.
    col += vec3(0.50, 0.86, 0.68) * 0.045 * uLight.x * clamp(dot(nw, KEY), 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Soft light spilling out around the cube, on a card that sits behind it.
export const haloVertexShader = /* glsl */ `
  varying vec2 vAt;
  void main() {
    vAt = position.xy * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const haloFragmentShader = /* glsl */ `
  uniform float uStrength;
  varying vec2 vAt;
  void main() {
    float edge = clamp(1.0 - length(vAt), 0.0, 1.0);
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
    float alpha = edge * edge * (3.0 - 2.0 * edge) * uStrength + grain / 255.0;
    gl_FragColor = vec4(0.36, 0.86, 0.62, clamp(alpha, 0.0, 1.0) * step(0.001, edge));
  }
`;
