export const vertexShader = /* glsl */ `
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

/**
 * Volcanic glass. A few rounds of sine warping fold a smooth height field,
 * and one low light rakes across it. Most of the surface stays near black;
 * only slopes that face the light pick up the sheen.
 */
export const fragmentShader = /* glsl */ `
precision highp float;

uniform vec2 uResolution;
uniform vec2 uLight;   // light position, same space as p below
uniform float uTime;
uniform float uScroll; // in viewport heights
uniform float uShade;  // 0 where the glass is on show, 1 a screen away

const vec3 OBSIDIAN = vec3(0.027, 0.031, 0.039);
const vec3 CHARCOAL = vec3(0.078, 0.090, 0.106);
const vec3 SHEEN = vec3(0.553, 0.706, 0.761);
const mat2 TURN = mat2(0.80, 0.60, -0.60, 0.80);

float surface(vec2 p) {
  for (int i = 1; i <= 5; i++) {
    float f = float(i);
    p += (0.72 / f) * sin(p.yx * f * 0.85 + vec2(uTime, -uTime * 0.73) + f * 1.9);
    p = TURN * p;
  }
  // Softened creases: glass breaks in smooth curves that meet at an edge.
  float crease = sin(p.x * 1.3 + p.y * 0.35);
  return sqrt(crease * crease + 0.015) + 0.35 * sin(p.y * 0.9);
}

float dither(vec2 c) {
  return fract(52.9829189 * fract(dot(c, vec2(0.06711056, 0.00583715)))) - 0.5;
}

void main() {
  vec2 p = (2.0 * gl_FragCoord.xy - uResolution) / uResolution.y;

  vec2 toLight = uLight - p;
  float reach = exp(-dot(toLight, toLight) * 0.55);

  // The glass gives slightly under the light, and drifts at half the scroll speed.
  vec2 q = p * 0.8 - toLight * reach * 0.05;
  q.y -= uScroll * 0.6;

  const float E = 0.012;
  float h = surface(q);
  vec2 slope = vec2(surface(q + vec2(E, 0.0)) - h, surface(q + vec2(0.0, E)) - h) / E;

  vec3 n = normalize(vec3(-slope * 0.75, 1.0));
  vec3 l = normalize(vec3(toLight, 0.6));
  float facing = max(dot(n, normalize(l + vec3(0.0, 0.0, 1.0))), 0.0);
  float tilt = 1.0 - n.z;

  float body = pow(facing, 5.0);
  float glint = pow(facing, 48.0) * smoothstep(0.02, 0.22, tilt);

  vec3 color = OBSIDIAN * (0.55 + 0.45 * n.z);
  color += CHARCOAL * body * (0.25 + 1.1 * reach);
  color += SHEEN * body * tilt * (0.05 + 0.42 * reach);
  color += SHEEN * glint * (0.05 + 0.65 * reach);

  // Keep the lower left, where the name sits, quiet.
  float quiet = smoothstep(-0.2, 1.5, length((p - vec2(-uResolution.x / uResolution.y, -1.0)) * vec2(0.55, 0.9)));
  color *= mix(0.32, 1.0, quiet);
  color *= 1.0 - 0.6 * smoothstep(0.0, 1.0, uShade);

  // Dither hides banding in the near-black gradients.
  gl_FragColor = vec4(color + dither(gl_FragCoord.xy) / 255.0, 1.0);
}
`;
