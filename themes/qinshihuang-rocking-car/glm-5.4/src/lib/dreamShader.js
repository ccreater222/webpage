/**
 * "Dreamcore" post pass: vignette, film grain, chromatic aberration,
 * a soft bloom-ish veil, and a subtle VHS-ish wobble. Pure GLSL.
 */
export const DreamShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uAmount: { value: 1 },
    uResolution: { value: [1, 1] },
    uVignette: { value: 0.55 },
    uGrain: { value: 0.055 },
    uAberration: { value: 0.0016 },
    uFade: { value: 0 },
    uTint: { value: [0.55, 0.62, 1.0] },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uAmount;
    uniform vec2 uResolution;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uAberration;
    uniform float uFade;
    uniform vec3 uTint;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);

      // subtle barrel wobble
      uv = 0.5 + c * (1.0 + 0.012 * r2 * sin(uTime * 0.35));

      // chromatic aberration
      vec2 dir = normalize(c + 1e-6);
      float ab = uAberration * (0.6 + r2 * 2.2);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + dir * ab).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - dir * ab).b;

      // dreamy tint + lift shadows toward blue
      col = mix(col, col * uTint, 0.12);
      col += vec3(0.006, 0.010, 0.022) * (1.0 - col);

      // vignette
      float vig = smoothstep(0.95, 0.25, length(c) * (1.0 + uVignette * 0.6));
      col *= mix(1.0, vig, uVignette);

      // grain
      float g = hash(uv * uResolution + fract(uTime) * 100.0) - 0.5;
      col += g * uGrain;

      // soft gate weave
      col.rgb *= 1.0 - 0.03 * sin(uv.y * 900.0 + uTime * 1.7);

      // fade in
      col *= uFade;

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};
