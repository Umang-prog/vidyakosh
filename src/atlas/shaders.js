/* ============================================================================
   VidyaKosh — Custom GLSL Shaders
   6. Volumetric Steam (layered raymarched/noise canyon mist & light shafts)
   7. Rain Particles (directional precipitation streaks + ripple rings)
   8. Color Grade LUT (ACES filmic contrast + deep obsidian + teal/amber split)
   ============================================================================ */

export const VolumetricSteamShader = {
  uniforms: {
    uTime: { value: 0 },
    uDensity: { value: 0.16 },
    uFocusPos: { value: [0, 0, 0] },
    uWarmColor: { value: [0.58, 0.42, 0.20] },
    uCoolColor: { value: [0.04, 0.11, 0.18] }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    varying vec3 vWorldPos;
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    uniform float uDensity;
    uniform vec3 uFocusPos;
    uniform vec3 uWarmColor;
    uniform vec3 uCoolColor;
    varying vec2 vUv;
    varying vec3 vWorldPos;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = p * 2.03 + vec2(17.1, 31.7);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 p = vWorldPos.xz * 0.065 + vec2(uTime * 0.025, -uTime * 0.016);
      float n1 = fbm(p);
      float n2 = fbm(p * 1.9 - vec2(uTime * 0.02, uTime * 0.012));
      float mist = smoothstep(0.46, 0.88, n1 * 0.6 + n2 * 0.4);

      float radial = length(vUv - 0.5) * 2.0;
      float edge = smoothstep(1.0, 0.35, radial);

      float distToFocus = length(vWorldPos.xz - uFocusPos.xz);
      float warmFactor = exp(-distToFocus * 0.14);
      vec3 col = mix(uCoolColor, uWarmColor, warmFactor * 0.55);

      float shaft = smoothstep(0.55, 0.96, sin(vWorldPos.x * 0.18 + uTime * 0.15) * 0.5 + 0.5);
      col += uWarmColor * shaft * warmFactor * 0.14;

      float alpha = mist * edge * uDensity;
      if (alpha < 0.004) discard;
      gl_FragColor = vec4(col, alpha);
    }
  `
};

export const RainShader = {
  uniforms: {
    uTime: { value: 0 },
    uArea: { value: 78.0 },
    uHeight: { value: 36.0 },
    uSpeed: { value: 26.0 },
    uOpacity: { value: 0.28 }
  },
  vertexShader: /* glsl */ `
    attribute float aPhase;
    attribute float aEnd;
    uniform float uTime;
    uniform float uArea;
    uniform float uHeight;
    uniform float uSpeed;
    varying float vAlpha;

    void main() {
      vec3 pos = position;
      float cycle = mod(pos.y - uTime * uSpeed + aPhase * uHeight, uHeight);
      pos.y = cycle - 1.5;
      // Subtle diagonal wind slant
      pos.x += (1.0 - aEnd) * 0.18;
      pos.y -= aEnd * 1.15;

      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      float distFade = smoothstep(75.0, 12.0, -mv.z);
      float groundFade = smoothstep(-1.4, 2.0, pos.y);
      vAlpha = distFade * groundFade * (aEnd > 0.5 ? 0.85 : 0.22);
      gl_Position = projectionMatrix * mv;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uOpacity;
    varying float vAlpha;
    void main() {
      gl_FragColor = vec4(0.68, 0.82, 0.92, vAlpha * uOpacity);
    }
  `
};

export const CinemaGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTealShadow: { value: [0.05, 0.12, 0.18] },
    uAmberHighlight: { value: [1.02, 0.93, 0.78] },
    uVignette: { value: 0.42 }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec3 uTealShadow;
    uniform vec3 uAmberHighlight;
    uniform float uVignette;
    varying vec2 vUv;

    vec3 acesFilm(vec3 x) {
      float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 col = tex.rgb;

      // Controlled cinema ACES roll-off
      col = acesFilm(col * 1.06);

      // Deep obsidian shadow toe + restrained teal shadow / amber highlight split-tone
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float shadowW = smoothstep(0.32, 0.0, lum);
      float highW = smoothstep(0.45, 0.95, lum);
      col = mix(col, col + uTealShadow * 0.14, shadowW);
      col = mix(col, col * uAmberHighlight, highW * 0.55);

      // Crush deepest blacks cleanly for OLED contrast
      col = max(col - vec3(0.012), vec3(0.0)) * 1.02;

      // Dark-room cinema rim framing
      vec2 d = vUv - 0.5;
      float vig = smoothstep(0.88, 0.28, dot(d, d) * 1.45);
      col *= mix(1.0 - uVignette, 1.0, vig);

      gl_FragColor = vec4(col, tex.a);
    }
  `
};
