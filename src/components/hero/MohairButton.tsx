import React, { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import {
  DownloadIcon,
  GITHUB_MARK_PATH,
  GitHubIcon,
  PLAY_TRIANGLE_PATH,
  PlayTriangle,
  RESUME_DOWNLOAD_PATH,
} from '../shared/Icons'

const MAX_DPR = 1.5
const PIXEL_CAP = 2.6e6
const STEP = 1 / 120
const MARGIN = 1.0
const GRID_PITCH = 0.05

const RIM_H = 0.03
const RIM_W = 0.2
const DOME_H = 0.2
const DOME_W0 = 0.34
const DOME_W1 = 0.3
const HOVER_GROW = 0.065
const REST_PUFF = 0.8
const LIGHT_FALLOFF = 0.3

const LOCK_LEN0 = 0.06
const LOCK_LEN1 = 0.032
const STRAND_W = 0.9
const STRAND_L = 22
const CRIMP = 0.5
const LETTER_FRAY = 0.34
const SWEEP = 0.75

const SWELL_SIGMA = 0.45
const SWELL_XY = 0.14
const SWELL_Z = 0.3
const FAR_SHRINK = 0.025
const RIM_ZONE = 0.3
const PRESS_SIGMA = 0.3
const PRESS_Z = 0.36
const PRESS_SQUASH = 0.03

const DWELL_SHARE = 0.22
const DWELL_TAU = 0.6
const WAKE_GAIN = 0.08
const WAKE_MAX = 0.18

const SWAY_REST = 0.065
const SWAY_ACTIVE = 0.095
const SWAY_RATE = 1.0
const SWAY_RATE_ACTIVE = 1.6

const BRUSH_SIGMA = 0.3
const BRUSH_GAIN = 0.55
const BRUSH_MAX = 1.6

export interface MohairButtonProps {
  label?: string
  icon?: 'play' | 'download' | 'github'
  variant?: 'primary' | 'secondary'
  onClick?: () => void
  href?: string
  download?: string | boolean
  target?: string
  rel?: string
  className?: string
  furColor?: string
  tipColor?: string
  textColor?: string
  furLength?: number
  lockSize?: number
  sway?: number
  flyaways?: number
  swirl?: number
  strands?: number
  sheen?: number
  tipLight?: number
  shadow?: number
  glow?: number
  ambient?: number
}

function clamp(x: number, a: number, b: number) {
  return x < a ? a : x > b ? b : x
}

function mulberry(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function srgbToLin(c: number) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

function hexToLinearRgb(hex: string): [number, number, number] {
  const clean = hex.trim().replace('#', '')
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean
  const n = parseInt(full, 16)
  if (!Number.isFinite(n) || full.length !== 6) return [1, 1, 1]
  return [
    srgbToLin(((n >> 16) & 255) / 255),
    srgbToLin(((n >> 8) & 255) / 255),
    srgbToLin((n & 255) / 255),
  ]
}

// IEEE-754 float32 -> float16 encoder so RGBA16F/RG16F textures work with core WebGL2 LINEAR filtering
const _f32 = new Float32Array(1)
const _u32 = new Uint32Array(_f32.buffer)
function f32ToF16(v: number): number {
  _f32[0] = v
  const x = _u32[0]
  const sign = (x >>> 16) & 0x8000
  const exp = ((x >>> 23) & 0xff) - 127 + 15
  const mant = x & 0x7fffff
  if (exp <= 0) {
    if (exp < -10) return sign
    return sign | ((mant | 0x800000) >>> (14 - exp))
  }
  if (exp >= 31) return sign | 0x7c00
  const rounded = mant + 0x1000
  if (rounded & 0x800000) {
    return exp + 1 >= 31 ? sign | 0x7c00 : sign | ((exp + 1) << 10)
  }
  return sign | (exp << 10) | (rounded >>> 13)
}

function bakeNoise(): Uint8Array {
  const N = 256
  const rnd = mulberry(77)
  const w = new Float32Array(N * N)
  for (let i = 0; i < w.length; i++) w[i] = rnd()
  const out = new Uint8Array(N * N * 4)
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const k = j * N + i
      const r = (w[k] + w[j * N + ((i + 1) % N)]) * 0.5
      out[k * 4] = Math.round(clamp((r - 0.5) * 1.6 + 0.5, 0, 1) * 255)
      out[k * 4 + 1] = Math.floor(rnd() * 256)
      out[k * 4 + 2] = Math.floor(rnd() * 256)
      out[k * 4 + 3] = Math.floor(rnd() * 256)
    }
  }
  return out
}

const VERT = `#version 300 es
void main() {
    vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`

const FRAG = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform vec2 uCanvas;
uniform vec2 uOrigin;
uniform float uUpp;
uniform float uUcss;
uniform vec2 uHalf;
uniform float uRad;
uniform vec4 uGrid;
uniform float uDeform;
uniform float uInflate;
uniform float uScale;
uniform float uPhase;
uniform vec3 uFur;
uniform vec3 uTip;
uniform vec3 uInk;
uniform float uInkOn;
uniform vec3 uLight;
uniform vec4 uLock;
uniform vec4 uLook;
uniform vec3 uGround;
uniform sampler2D uGridTex;
uniform sampler2D uGridGrad;
uniform sampler2D uBrush;
uniform sampler2D uNoise;
uniform sampler2D uLabel;
out vec4 outColor;

float sdRR(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

vec2 nRR(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    vec2 s = vec2(p.x < 0.0 ? -1.0 : 1.0, p.y < 0.0 ? -1.0 : 1.0);
    if (q.x > 0.0 && q.y > 0.0) return normalize(q) * s;
    return q.x > q.y ? vec2(s.x, 0.0) : vec2(0.0, s.y);
}

vec4 cubicW(float v) {
    vec4 n = vec4(1.0, 2.0, 3.0, 4.0) - v;
    vec4 s = n * n * n;
    float x = s.x;
    float y = s.y - 4.0 * s.x;
    float z = s.z - 4.0 * s.y + 6.0 * s.x;
    return vec4(x, y, z, 6.0 - x - y - z) * (1.0 / 6.0);
}

vec4 lattice(sampler2D tex, vec2 q) {
    vec2 size = vec2(textureSize(tex, 0));
    vec2 t = (q - uGrid.xy) / uGrid.zw * (size - 1.0);
    vec2 f = fract(t);
    t -= f;
    vec4 xc = cubicW(f.x);
    vec4 yc = cubicW(f.y);
    vec4 c = t.xxyy + vec2(-0.5, 1.5).xyxy + 0.5;
    vec4 s = vec4(xc.xz + xc.yw, yc.xz + yc.yw);
    vec4 o = (c + vec4(xc.yw, yc.yw) / s) / size.xxyy;
    vec4 s0 = texture(tex, o.xz);
    vec4 s1 = texture(tex, o.yz);
    vec4 s2 = texture(tex, o.xw);
    vec4 s3 = texture(tex, o.yw);
    float sx = s.x / (s.x + s.y);
    float sy = s.z / (s.z + s.w);
    return mix(mix(s3, s2, sx), mix(s1, s0, sx), sy);
}

float pillow(float e) {
    float t0 = clamp(e / ${RIM_W.toFixed(4)}, 0.0, 1.0);
    float z = ${RIM_H.toFixed(4)} * sqrt(1.0 - (1.0 - t0) * (1.0 - t0));
    float w1 = max(0.05, ${DOME_W0.toFixed(4)} + ${DOME_W1.toFixed(4)} * uInflate);
    float t1 = clamp(e / w1, 0.0, 1.0);
    float u = 1.0 - t1;
    z += ${DOME_H.toFixed(4)} * uInflate * sqrt(1.0 - u * u * u);
    return z;
}

vec3 toSrgb(vec3 c) {
    c = max(c, 0.0);
    return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

uvec4 pcg4(uvec4 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
    v ^= v >> 16u;
    v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
    return v;
}

vec4 rnd4(ivec2 c, uint salt) {
    return vec4(pcg4(uvec4(uvec2(c + 32768), salt, salt * 7u + 3u))) * (1.0 / 4294967296.0);
}

vec2 brushAt(vec2 p) {
    vec2 size = vec2(textureSize(uBrush, 0));
    vec2 uv = ((p - uGrid.xy) / uGrid.zw * (size - 1.0) + 0.5) / size;
    return texture(uBrush, uv).xy;
}

vec2 layAt(vec2 p, float swing) {
    vec2 inner = max(uHalf - uRad, 0.0);
    vec2 v = p - clamp(p, -inner, inner);
    float l = length(v);
    vec2 base = normalize(vec2(0.94, 0.34));
    vec2 o = l > 1e-4 ? v / l : base;
    float depthIn = max(-sdRR(p, uHalf, uRad), 0.0);
    float rim = 1.0 - smoothstep(0.0, 0.16, depthIn);
    vec2 blended = mix(base, o, rim);
    float anti = smoothstep(-0.2, -0.95, dot(base, o));
    blended += vec2(-base.y, base.x) * (0.45 * anti * sin(3.14159 * rim));
    o = normalize(blended + 1e-5);
    float a = ${SWEEP.toFixed(3)} + uLock.z * (0.6 * sin(3.1 * p.x + 1.7 * sin(2.3 * p.y + 0.4)) + 0.4 * sin(4.3 * p.y - 2.1 * p.x + 1.3)) + swing;
    float ca = cos(a);
    float sa = sin(a);
    vec2 d = vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y);
    return normalize(d + brushAt(p) + 1e-4);
}

struct Lock {
    float depth; float cov; float t; float a; float strand; float sid; vec2 d; vec4 h; ivec2 cell;
};

Lock evalLock(ivec2 cell, vec2 q, float sdPix) {
    Lock k; k.cell = cell; k.cov = 0.0;
    vec4 h = rnd4(cell, 17u);
    vec2 root = (vec2(cell) + 0.15 + 0.7 * h.xy) * uLock.x;
    float depthIn = -sdRR(root, uHalf, uRad);
    if (depthIn < 0.025) return k;
    vec4 h2 = rnd4(cell, 91u);
    k.h = h2;
    float swing = uLook.w * sin(uPhase + h2.w * 6.2832 + root.x * 1.7);
    vec2 d = layAt(root, swing);
    k.d = d;
    vec2 n = vec2(-d.y, d.x);
    float len = uLock.y * (0.75 + 0.5 * h.z) * mix(1.0, 0.75, smoothstep(0.06, 0.38, depthIn));
    vec2 v = q - root;
    float along = dot(v, d);
    float t = along / len;
    if (t < -0.2 || t > 1.02) return k;
    float across = dot(v, n) - len * ((h2.x - 0.5) * 0.9 * t * t - (h2.y - 0.5) * 0.8 * t * t * t);
    float w = uLock.x * (0.6 + 0.45 * h.w) * pow(clamp(1.0 - t, 0.0, 1.0), 0.35) * smoothstep(-0.2, 0.15, t);
    k.t = t;
    k.a = across / max(w, 1e-5);
    if (abs(k.a) >= 1.0) return k;
    float alongPx = along / uUcss;
    float sx = (across / uUcss / (1.0 + 0.9 * clamp(t, 0.0, 1.0)) + ${CRIMP.toFixed(2)} * sin(alongPx * 0.17 + h.z * 6.2832)) / ${STRAND_W.toFixed(2)};
    float st = texture(uNoise, vec2(sx, alongPx / ${STRAND_L.toFixed(1)}) / 256.0 + h.zw).a;
    float sid = texture(uNoise, vec2(sx, 7.5) / 256.0 + h.wz).b;
    float fz = texture(uNoise, vec2(sx * 1.7, alongPx / ${(STRAND_L / 4).toFixed(2)}) / 256.0 + h.yx).r;
    k.strand = 0.45 * st + 0.3 * sid + 0.25 * fz;
    k.sid = sid;
    float env = pow(smoothstep(0.0, 1.0, 1.0 - abs(k.a)), 0.7);
    float fill = 0.5 + 0.5 * smoothstep(0.25, 0.65, st);
    float tEnd = 0.55 + 0.45 * sid;
    float cov = env * fill * (1.0 - smoothstep(tEnd - 0.25, tEnd, t)) * smoothstep(-0.2, -0.02, t);
    float beyond = smoothstep(-0.01, 0.07, sdPix);
    cov *= mix(1.0, smoothstep(0.5, 0.8, st) * (0.4 + 0.6 * sid), beyond);
    k.cov = cov;
    k.depth = -dot(root, d) / uLock.x + h2.z * 0.8;
    return k;
}

vec3 lockAlbedo(Lock k, float ink) {
    vec3 a = uFur * (0.86 + 0.28 * k.h.x);
    a = mix(a, uTip * 0.75, 0.22 * smoothstep(0.82, 1.0, k.h.y));
    return mix(a, uInk, ink);
}

vec3 tipped(vec3 albedo, float t, float ink) {
    return mix(albedo, uTip * 0.85, 0.25 * smoothstep(0.25, 1.0, t) * (1.0 - ink));
}

vec3 shadeLock(Lock k, vec3 Nb, vec3 albedo, float illum, float ink) {
    float a = clamp(k.a, -1.0, 1.0);
    float tc = clamp(k.t, 0.0, 1.0);
    float lift = mix(0.85, 0.2, tc) + 0.4 * smoothstep(0.1, 0.4, -sdRR(vec2(0.0), uHalf, uRad));
    vec3 T = normalize(vec3(k.d * cos(lift), sin(lift)));
    vec3 B = vec3(-k.d.y, k.d.x, 0.0);
    vec3 U = normalize(cross(T, B));
    vec3 Nl = normalize(B * a * 0.85 + U * sqrt(max(0.0, 1.0 - a * a)) + (Nb - vec3(0.0, 0.0, 1.0)));
    float NoL = dot(Nl, uLight);
    float diff = clamp((NoL + 0.6) / 1.6, 0.0, 1.0);
    vec3 H = normalize(uLight + vec3(0.0, 0.0, 1.0));
    float TH = dot(T, H);
    float glint = pow(sqrt(max(0.0, 1.0 - TH * TH)), 16.0) * smoothstep(-0.3, 0.4, NoL);
    float rootTip = mix(0.66, 1.0 + 0.1 * uLook.y, smoothstep(0.0, 0.8, tc));
    float strand = 1.0 + uLock.w * 0.4 * (k.strand - 0.5);
    rootTip = mix(rootTip, 0.85 + 0.15 * rootTip, ink);
    strand = mix(strand, 1.0 + 0.3 * (strand - 1.0), ink);
    vec3 col = tipped(albedo, tc, ink) * (0.35 + 0.75 * diff) * rootTip * strand * illum;
    col += uTip * uLook.x * 0.1 * (1.0 - 0.7 * ink) * glint * rootTip * strand * illum;
    col *= 0.88 + 0.12 * sqrt(max(0.0, 1.0 - a * a));
    col = mix(col, albedo * (0.84 + 0.24 * diff) * illum * (0.95 + 0.10 * (k.strand - 0.5)), 0.88 * ink);
    return col;
}

void main() {
    vec2 fc = vec2(gl_FragCoord.x, uCanvas.y - gl_FragCoord.y);
    vec2 p = uOrigin + fc * uUpp;
    vec2 q = p / uScale;
    vec4 D = vec4(0.0);
    if (uDeform > 0.0) { D = lattice(uGridTex, q); q = (p - D.xy) / uScale; }
    float aa = uUpp;
    vec3 dither = texelFetch(uNoise, ivec2(gl_FragCoord.xy) & 255, 0).rgb - 0.5;
    float reachOut = uLock.y * 1.2 + uLook.z;
    float lift = 0.035 + 0.05 * uInflate;
    float dSh = max(sdRR(q - vec2(0.0, lift + 0.16), uHalf * vec2(0.92, 0.75), uRad * 0.8), 0.0);
    float shadow = uGround.x * 0.75 * exp(-dSh / (0.16 + 0.05 * uInflate));
    float sdOut = sdRR(q, uHalf, uRad);
    float dg = max(sdOut - reachOut * 0.5, 0.0) / 0.25;
    vec3 glow = toSrgb(uTip * uGround.y * 0.03 * exp(-dg * dg));
    vec2 toEdge = min(p - uOrigin, uOrigin + uCanvas * uUpp - p);
    float win = smoothstep(0.0, 0.22, min(toEdge.x, toEdge.y));
    glow *= win; shadow *= win;
    float far = reachOut + 2.0 * aa;
    if (sdOut - uDeform / uScale > far) { outColor = vec4(glow + dither / 255.0, shadow); return; }
    if (uDeform > 0.0) {
        for (int i = 0; i < 2; i++) { D = lattice(uGridTex, q); q = (p - D.xy) / uScale; }
    }
    float sd = sdRR(q, uHalf, uRad);
    if (sd > far) { outColor = vec4(glow + dither / 255.0, shadow); return; }
    float e = max(-sd, 0.0);
    float eps = max(uUpp * 1.5, 0.002);
    float z0 = pillow(e);
    float zx = pillow(max(-sdRR(q + vec2(eps, 0.0), uHalf, uRad), 0.0));
    float zy = pillow(max(-sdRR(q + vec2(0.0, eps), uHalf, uRad), 0.0));
    vec2 g = vec2(zx - z0, zy - z0) / eps;
    if (uDeform > 0.0) g += lattice(uGridGrad, q).xy;
    g *= 0.45 / max(1.0, length(g) * 0.45 / 0.9);
    vec3 Nb = normalize(vec3(-g, 1.0));
    vec2 lxy = normalize(uLight.xy + 1e-5);
    float illum = clamp(1.0 + ${LIGHT_FALLOFF.toFixed(3)} * dot(q, lxy), uGround.z, 1.6);
    float bodyDiff = clamp((dot(Nb, uLight) + 0.3) / 1.3, 0.0, 1.0);
    vec2 F0 = layAt(q, 0.0);
    float ink = 0.0; float letterShade = 0.0;
    if (uInkOn > 0.5) {
        ink = texture(uLabel, q / (uHalf * 2.0) + 0.5).a;
        letterShade = texture(uLabel, (q + uLight.xy * 0.014) / (uHalf * 2.0) + 0.5).a;
    }
    Lock best1; best1.depth = -1e9; best1.cov = 0.0; best1.cell = ivec2(-99999);
    Lock best2 = best1;
    float reachBack = uLock.y * 1.2;
    int steps = int(clamp(ceil(reachBack / (0.85 * uLock.x)) + 1.0, 4.0, 10.0));
    float stepLen = reachBack / float(steps - 1);
    vec2 pk = q - F0 * uLock.y * 0.1;
    for (int s = 0; s < 10; s++) {
        if (s >= steps) break;
        if (s > 0) pk -= layAt(pk, 0.0) * stepLen;
        ivec2 b = ivec2(floor(pk / uLock.x - 0.5));
        for (int j = 0; j < 4; j++) {
            ivec2 cell = b + ivec2(j & 1, j >> 1);
            if (cell == best1.cell || cell == best2.cell) continue;
            Lock L = evalLock(cell, q, sd);
            if (L.cov < 0.004) continue;
            if (L.depth > best1.depth) { best2 = best1; best1 = L; }
            else if (L.depth > best2.depth) { best2 = L; }
        }
    }
    vec2 qp = q / uUcss;
    float us = texture(uNoise, vec2(dot(qp, vec2(-F0.y, F0.x)) / 1.1, dot(qp, F0) / 5.0) / 256.0 + 0.31).a;
    float body = smoothstep(0.02, -0.09, sd + 0.04 * (us - 0.5));
    float rimLift = smoothstep(-0.14, 0.0, sd);
    float inkU = uInkOn > 0.5 ? texture(uLabel, (q + F0 * (us - 0.5) * ${LETTER_FRAY.toFixed(2)} * uUcss) / (uHalf * 2.0) + 0.5).a : 0.0;
    vec3 under = mix(uFur * mix(0.55, 0.8, rimLift), uInk * 0.94, inkU) * (0.55 + 0.5 * bodyDiff) * illum * (0.8 + 0.4 * us);
    vec4 acc = vec4(under * body, body);
    if (best2.cov > 0.0) {
        float i2 = uInkOn > 0.5 ? texture(uLabel, (q - best2.d * (best2.sid - 0.5) * ${(1.0 * LETTER_FRAY).toFixed(2)} * uUcss) / (uHalf * 2.0) + 0.5).a : 0.0;
        vec3 c2 = shadeLock(best2, Nb, lockAlbedo(best2, i2), illum, i2);
        acc = vec4(c2 * best2.cov, best2.cov) + acc * (1.0 - best2.cov);
    }
    if (best1.cov > 0.0) {
        float i1 = uInkOn > 0.5 ? texture(uLabel, (q - best1.d * (best1.sid - 0.5) * ${(1.0 * LETTER_FRAY).toFixed(2)} * uUcss) / (uHalf * 2.0) + 0.5).a : 0.0;
        vec3 c1 = shadeLock(best1, Nb, lockAlbedo(best1, i1), illum, i1);
        acc = vec4(c1 * best1.cov, best1.cov) + acc * (1.0 - best1.cov);
    }
    acc.rgb *= 1.0 - 0.12 * letterShade * (1.0 - ink);
    if (sd > -0.03 && sd < 0.06) {
        float halo = exp(-max(sd, 0.0) / 0.018) * smoothstep(-0.03, 0.0, sd);
        float fzz = texture(uNoise, qp / 1.3 / 256.0 + 0.77).a;
        float ha = halo * smoothstep(0.35, 0.9, fzz) * 0.45;
        vec3 hc = mix(uFur, uTip, 0.35) * (0.5 + 0.6 * bodyDiff) * illum;
        acc += vec4(hc * ha, ha) * (1.0 - acc.a);
    }
    float flyReach = uLock.y * 0.7 + uLook.z;
    if (uLook.z > 0.0 && sd > -aa && sd < flyReach && acc.a < 0.999) {
        vec2 nH = nRR(q, uHalf, uRad);
        float dh = max(sd, 0.0);
        vec2 tH = vec2(-nH.y, nH.x);
        vec2 root = q - nH * dh + tH * (dh * 0.45 + 0.8 * uUcss * sin(dh / uUcss * 0.22));
        vec4 hn = texture(uNoise, root / (uUcss * 1.2) / 256.0 + 0.53);
        float hl = flyReach * (0.15 + 0.85 * hn.g * hn.g);
        float hair = smoothstep(0.62, 0.84, hn.a) * (1.0 - smoothstep(0.22 * hl, hl, dh));
        vec3 hc = mix(uFur, uTip, 0.48) * (0.42 + 0.8 * bodyDiff) * illum;
        acc += vec4(hc * hair, hair) * 0.86 * (1.0 - acc.a);
    }
    float A = acc.a;
    vec3 rgb = toSrgb(A > 1e-4 ? acc.rgb / A : vec3(0.0));
    outColor = vec4(rgb * A + glow * (1.0 - A) + dither / 255.0, A + (1.0 - A) * shadow);
}`

interface Lattice {
  nx: number
  ny: number
  ox: number
  oy: number
  spanX: number
  spanY: number
  px: Float32Array
  py: Float32Array
  dirX: Float32Array
  dirY: Float32Array
  d: Float32Array
  v: Float32Array
  bx: Float32Array
  by: Float32Array
  tex16: Uint16Array
  grad16: Uint16Array
  brush16: Uint16Array
  key: string
}

function makeLattice(hw: number, r: number, key: string): Lattice {
  const spanX = 2 * (hw + MARGIN)
  const spanY = 2 * (0.5 + MARGIN)
  const nx = clamp(Math.round(spanX / GRID_PITCH) + 1, 8, 160)
  const ny = clamp(Math.round(spanY / GRID_PITCH) + 1, 8, 96)
  const n = nx * ny
  const L: Lattice = {
    nx,
    ny,
    ox: -spanX / 2,
    oy: -spanY / 2,
    spanX,
    spanY,
    px: new Float32Array(n),
    py: new Float32Array(n),
    dirX: new Float32Array(n),
    dirY: new Float32Array(n),
    d: new Float32Array(n * 3),
    v: new Float32Array(n * 3),
    bx: new Float32Array(n),
    by: new Float32Array(n),
    tex16: new Uint16Array(n * 4),
    grad16: new Uint16Array(n * 2),
    brush16: new Uint16Array(n * 2),
    key,
  }
  const ix = Math.max(0, hw - r)
  const iy = Math.max(0, 0.5 - r)
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const k = j * nx + i
      const x = L.ox + (spanX * i) / (nx - 1)
      const y = L.oy + (spanY * j) / (ny - 1)
      L.px[k] = x
      L.py[k] = y
      const dx = x - clamp(x, -ix, ix)
      const dy = y - clamp(y, -iy, iy)
      const len = Math.hypot(dx, dy)
      const reachIn = clamp((len - (0.5 - RIM_ZONE)) / RIM_ZONE, 0, 1)
      const k2 = (reachIn * reachIn * (3 - 2 * reachIn)) / Math.max(len, 1e-3)
      L.dirX[k] = dx * k2
      L.dirY[k] = dy * k2
    }
  }
  return L
}

interface SimState {
  hoverTarget: number
  pressTarget: number
  hover: number
  press: number
  px: number
  py: number
  prevPx: number
  prevPy: number
  dwellX: number
  dwellY: number
  phase: number
  hasPointer: boolean
  activeDirty: boolean
  maxDeform: number
  wakeX: number
  wakeY: number
}

function stepLattice(L: Lattice, dt: number, s: SimState) {
  const n = L.nx * L.ny
  const stepX = L.spanX / (L.nx - 1)
  const stepY = L.spanY / (L.ny - 1)

  const moveX = s.hasPointer ? s.px - s.prevPx : 0
  const moveY = s.hasPointer ? s.py - s.prevPy : 0
  s.prevPx = s.px
  s.prevPy = s.py

  const dwellMix = 1 - Math.exp(-dt / DWELL_TAU)
  s.dwellX += (s.px - s.dwellX) * dwellMix
  s.dwellY += (s.py - s.dwellY) * dwellMix

  const targetWakeX = clamp(moveX * (WAKE_GAIN / Math.max(dt, STEP)), -WAKE_MAX, WAKE_MAX)
  const targetWakeY = clamp(moveY * (WAKE_GAIN / Math.max(dt, STEP)), -WAKE_MAX, WAKE_MAX)
  const wakeSmooth = 1 - Math.exp(-dt * 12)
  s.wakeX += (targetWakeX - s.wakeX) * wakeSmooth
  s.wakeY += (targetWakeY - s.wakeY) * wakeSmooth

  const activeCenterX = s.px * (1 - DWELL_SHARE) + s.dwellX * DWELL_SHARE
  const activeCenterY = s.py * (1 - DWELL_SHARE) + s.dwellY * DWELL_SHARE

  const omega = 18
  const stiff = omega * omega
  const damp = 2 * 0.56 * omega
  const brushDecay = Math.exp(-dt * 1.55)

  const hasImpulse =
    s.hover > 0.002 ||
    s.press > 0.002 ||
    Math.hypot(moveX, moveY) > 1e-4 ||
    Math.hypot(s.wakeX, s.wakeY) > 1e-4

  let maxEnergy = 0
  let maxDisp = 0

  if (hasImpulse || s.activeDirty) {
    const invSwell2 = 1 / (SWELL_SIGMA * SWELL_SIGMA)
    const invPress2 = 1 / (PRESS_SIGMA * PRESS_SIGMA)
    const invBrush2 = 1 / (BRUSH_SIGMA * BRUSH_SIGMA)
    const brushScale = clamp(Math.hypot(moveX, moveY) * 14, 0, 1.5)
    const brushDirLen = Math.hypot(moveX, moveY)
    const bnx = brushDirLen > 1e-5 ? moveX / brushDirLen : 0
    const bny = brushDirLen > 1e-5 ? moveY / brushDirLen : 0

    for (let k = 0; k < n; k++) {
      const dxp = L.px[k] - activeCenterX
      const dyp = L.py[k] - activeCenterY
      const r2 = dxp * dxp + dyp * dyp

      const swellG = Math.exp(-r2 * invSwell2)
      const pressG = Math.exp(-r2 * invPress2)

      const tx =
        s.hover * (L.dirX[k] * SWELL_XY * swellG - FAR_SHRINK * L.dirX[k] * (1 - swellG) + s.wakeX * swellG) +
        s.press * dxp * 0.07 * pressG
      const ty =
        s.hover * (L.dirY[k] * SWELL_XY * swellG - FAR_SHRINK * L.dirY[k] * (1 - swellG) + s.wakeY * swellG) +
        s.press * dyp * 0.07 * pressG
      const tz = s.hover * SWELL_Z * swellG - s.press * PRESS_Z * pressG

      const i3 = k * 3
      for (let c = 0; c < 3; c++) {
        const tgt = c === 0 ? tx : c === 1 ? ty : tz
        const acc = (tgt - L.d[i3 + c]) * stiff - L.v[i3 + c] * damp
        L.v[i3 + c] += acc * dt
        L.d[i3 + c] += L.v[i3 + c] * dt
      }

      if (s.hover > 0.02 && brushDirLen > 1e-4) {
        const bg = Math.exp(-r2 * invBrush2) * BRUSH_GAIN * brushScale
        const nbx = L.bx[k] + bnx * bg
        const nby = L.by[k] + bny * bg
        const blen = Math.hypot(nbx, nby)
        if (blen > BRUSH_MAX) {
          const inv = BRUSH_MAX / blen
          L.bx[k] = nbx * inv
          L.by[k] = nby * inv
        } else {
          L.bx[k] = nbx
          L.by[k] = nby
        }
      }
      L.bx[k] *= brushDecay
      L.by[k] *= brushDecay

      const dMag = Math.abs(L.d[i3]) + Math.abs(L.d[i3 + 1])
      if (dMag > maxDisp) maxDisp = dMag
      const energy =
        dMag +
        Math.abs(L.d[i3 + 2]) +
        Math.abs(L.v[i3]) +
        Math.abs(L.v[i3 + 1]) +
        Math.abs(L.v[i3 + 2]) +
        Math.abs(L.bx[k]) +
        Math.abs(L.by[k])
      if (energy > maxEnergy) maxEnergy = energy
    }

    const inv2X = 1 / (2 * stepX)
    const inv2Y = 1 / (2 * stepY)
    for (let j = 0; j < L.ny; j++) {
      const jm = j > 0 ? j - 1 : 0
      const jp = j < L.ny - 1 ? j + 1 : L.ny - 1
      for (let i = 0; i < L.nx; i++) {
        const im = i > 0 ? i - 1 : 0
        const ip = i < L.nx - 1 ? i + 1 : L.nx - 1
        const k = j * L.nx + i
        const i3 = k * 3
        const i4 = k * 4
        const i2 = k * 2

        L.tex16[i4] = f32ToF16(L.d[i3])
        L.tex16[i4 + 1] = f32ToF16(L.d[i3 + 1])
        L.tex16[i4 + 2] = f32ToF16(L.d[i3 + 2])
        L.tex16[i4 + 3] = 0

        const gx = (L.d[(j * L.nx + ip) * 3 + 2] - L.d[(j * L.nx + im) * 3 + 2]) * inv2X
        const gy = (L.d[(jp * L.nx + i) * 3 + 2] - L.d[(jm * L.nx + i) * 3 + 2]) * inv2Y
        L.grad16[i2] = f32ToF16(gx)
        L.grad16[i2 + 1] = f32ToF16(gy)

        L.brush16[i2] = f32ToF16(L.bx[k])
        L.brush16[i2 + 1] = f32ToF16(L.by[k])
      }
    }

    s.activeDirty = maxEnergy > 1e-4 || s.hover > 0.002 || s.press > 0.002
  }

  s.maxDeform = maxDisp > 1e-4 ? maxDisp + 0.035 : 0
}

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh)
    return null
  }
  return sh
}

function createProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT)
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG)
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs)
    if (fs) gl.deleteShader(fs)
    return null
  }
  const prog = gl.createProgram()
  if (!prog) {
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    return null
  }
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog)
    return null
  }
  return prog
}

export function MohairButton({
  label = 'View Work',
  icon = 'play',
  variant = 'primary',
  onClick,
  href,
  download,
  target,
  rel,
  className = '',
  furColor = '#3B78F2',
  tipColor = '#B8E4FF',
  textColor = '#FFFFFF',
  furLength = 7.8,
  lockSize = 5,
  sway = 4.3,
  flyaways = 6,
  swirl = 70,
  strands = 100,
  sheen = 100,
  tipLight = 100,
  shadow = 34,
  glow = 26,
  ambient = 0.4,
}: MohairButtonProps) {
  const buttonRef = useRef<HTMLElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const labelTextRef = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const [isWebglReady, setIsWebglReady] = useState(true)
  const [isVisible, setIsVisible] = useState(true)

  const simRef = useRef<SimState>({
    hoverTarget: 0,
    pressTarget: 0,
    hover: 0,
    press: 0,
    px: 0,
    py: 0,
    prevPx: 0,
    prevPy: 0,
    dwellX: 0,
    dwellY: 0,
    phase: 0,
    hasPointer: false,
    activeDirty: false,
    maxDeform: 0,
    wakeX: 0,
    wakeY: 0,
  })

  const propsRef = useRef({
    label,
    icon,
    furColor,
    tipColor,
    textColor,
    furLength,
    lockSize,
    sway,
    flyaways,
    swirl,
    strands,
    sheen,
    tipLight,
    shadow,
    glow,
    ambient,
    prefersReducedMotion: Boolean(prefersReducedMotion),
    isVisible,
  })
  propsRef.current = {
    label,
    icon,
    furColor,
    tipColor,
    textColor,
    furLength,
    lockSize,
    sway,
    flyaways,
    swirl,
    strands,
    sheen,
    tipLight,
    shadow,
    glow,
    ambient,
    prefersReducedMotion: Boolean(prefersReducedMotion),
    isVisible,
  }

  const startLoopRef = useRef<(() => void) | null>(null)
  const needsStaticDrawRef = useRef(true)

  useEffect(() => {
    const btn = buttonRef.current
    if (!btn) return
    const io = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0.02,
    })
    io.observe(btn)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    needsStaticDrawRef.current = true
    startLoopRef.current?.()
  }, [isVisible, prefersReducedMotion])

  useEffect(() => {
    if (!isWebglReady) return
    const btn = buttonRef.current
    const canvas = canvasRef.current
    if (!btn || !canvas) return

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    })
    if (!gl) {
      setIsWebglReady(false)
      return
    }

    const program = createProgram(gl)
    if (!program) {
      setIsWebglReady(false)
      return
    }

    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)

    const loc = {
      uCanvas: gl.getUniformLocation(program, 'uCanvas'),
      uOrigin: gl.getUniformLocation(program, 'uOrigin'),
      uUpp: gl.getUniformLocation(program, 'uUpp'),
      uUcss: gl.getUniformLocation(program, 'uUcss'),
      uHalf: gl.getUniformLocation(program, 'uHalf'),
      uRad: gl.getUniformLocation(program, 'uRad'),
      uGrid: gl.getUniformLocation(program, 'uGrid'),
      uDeform: gl.getUniformLocation(program, 'uDeform'),
      uInflate: gl.getUniformLocation(program, 'uInflate'),
      uScale: gl.getUniformLocation(program, 'uScale'),
      uPhase: gl.getUniformLocation(program, 'uPhase'),
      uFur: gl.getUniformLocation(program, 'uFur'),
      uTip: gl.getUniformLocation(program, 'uTip'),
      uInk: gl.getUniformLocation(program, 'uInk'),
      uInkOn: gl.getUniformLocation(program, 'uInkOn'),
      uLight: gl.getUniformLocation(program, 'uLight'),
      uLock: gl.getUniformLocation(program, 'uLock'),
      uLook: gl.getUniformLocation(program, 'uLook'),
      uGround: gl.getUniformLocation(program, 'uGround'),
      uGridTex: gl.getUniformLocation(program, 'uGridTex'),
      uGridGrad: gl.getUniformLocation(program, 'uGridGrad'),
      uBrush: gl.getUniformLocation(program, 'uBrush'),
      uNoise: gl.getUniformLocation(program, 'uNoise'),
      uLabel: gl.getUniformLocation(program, 'uLabel'),
    }

    const createTex = (wrap: number, minFilter: number) => {
      const tex = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, minFilter)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      return tex
    }

    const noiseTex = createTex(gl.REPEAT, gl.LINEAR)
    const gridTex = createTex(gl.CLAMP_TO_EDGE, gl.LINEAR)
    const gradTex = createTex(gl.CLAMP_TO_EDGE, gl.LINEAR)
    const brushTex = createTex(gl.CLAMP_TO_EDGE, gl.LINEAR)
    const labelTex = createTex(gl.CLAMP_TO_EDGE, gl.LINEAR)

    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
    gl.bindTexture(gl.TEXTURE_2D, noiseTex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, bakeNoise())

    const labelCanvas = document.createElement('canvas')
    const labelCtx = labelCanvas.getContext('2d')

    let buttonW = 220
    let buttonH = 51
    let padX = 28
    let padY = 26
    let dpr = 1
    let canvasW = 1
    let canvasH = 1
    let lattice = makeLattice(0.5 * (buttonW / buttonH), 0.5, 'init')
    let latticeTexAllocated = false
    let needsLabelBake = true

    const uploadLattice = (fullAlloc: boolean) => {
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
      if (fullAlloc) {
        gl.bindTexture(gl.TEXTURE_2D, gridTex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, lattice.nx, lattice.ny, 0, gl.RGBA, gl.HALF_FLOAT, lattice.tex16)
        gl.bindTexture(gl.TEXTURE_2D, gradTex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, lattice.nx, lattice.ny, 0, gl.RG, gl.HALF_FLOAT, lattice.grad16)
        gl.bindTexture(gl.TEXTURE_2D, brushTex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, lattice.nx, lattice.ny, 0, gl.RG, gl.HALF_FLOAT, lattice.brush16)
        latticeTexAllocated = true
      } else {
        gl.bindTexture(gl.TEXTURE_2D, gridTex)
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, lattice.nx, lattice.ny, gl.RGBA, gl.HALF_FLOAT, lattice.tex16)
        gl.bindTexture(gl.TEXTURE_2D, gradTex)
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, lattice.nx, lattice.ny, gl.RG, gl.HALF_FLOAT, lattice.grad16)
        gl.bindTexture(gl.TEXTURE_2D, brushTex)
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, lattice.nx, lattice.ny, gl.RG, gl.HALF_FLOAT, lattice.brush16)
      }
    }

    const bakeLabelTexture = () => {
      if (!labelCtx) return
      const btnRect = btn.getBoundingClientRect()
      if (!btnRect.width || !btnRect.height) return

      const scale = Math.min(4, Math.max(2.5, Math.ceil(dpr * 2)))
      const cw = Math.max(16, Math.round(btnRect.width * scale))
      const ch = Math.max(16, Math.round(btnRect.height * scale))
      if (labelCanvas.width !== cw || labelCanvas.height !== ch) {
        labelCanvas.width = cw
        labelCanvas.height = ch
      }

      labelCtx.clearRect(0, 0, cw, ch)
      labelCtx.fillStyle = '#ffffff'
      labelCtx.strokeStyle = '#ffffff'

      const cs = getComputedStyle(btn)
      const fontPx = parseFloat(cs.fontSize) || 18
      const weight = cs.fontWeight || '700'
      const family = cs.fontFamily || '"Plus Jakarta Sans", system-ui, sans-serif'
      labelCtx.font = `${weight} ${(fontPx * scale).toFixed(2)}px ${family}`
      labelCtx.textAlign = 'left'
      labelCtx.textBaseline = 'middle'

      const iconEl = btn.querySelector('.cta-icon')
      const textEl = labelTextRef.current
      const iconRect = iconEl?.getBoundingClientRect()
      const textRect = textEl?.getBoundingClientRect()

      let iconLeft: number
      let iconTop: number
      let iconSize: number
      let textLeft: number
      let textCenterY: number

      if (iconRect && textRect && iconRect.width > 0 && textRect.width > 0) {
        iconSize = iconRect.width
        iconLeft = iconRect.left - btnRect.left
        iconTop = iconRect.top - btnRect.top
        textLeft = textRect.left - btnRect.left
        textCenterY = textRect.top - btnRect.top + textRect.height * 0.52
      } else {
        iconSize = fontPx * 1.05
        const gap = fontPx * 0.56
        const textWidth = labelCtx.measureText(propsRef.current.label).width / scale
        const total = iconSize + gap + textWidth
        iconLeft = (btnRect.width - total) / 2
        iconTop = (btnRect.height - iconSize) / 2
        textLeft = iconLeft + iconSize + gap
        textCenterY = btnRect.height * 0.52
      }

      // Draw button icon vector path matching Icons.tsx
      labelCtx.save()
      labelCtx.translate(iconLeft * scale, iconTop * scale)
      labelCtx.scale((iconSize * scale) / 24, (iconSize * scale) / 24)
      if (propsRef.current.icon === 'download') {
        if (typeof Path2D !== 'undefined') {
          labelCtx.fill(new Path2D(RESUME_DOWNLOAD_PATH), 'evenodd')
        } else {
          labelCtx.fillRect(5, 3, 14, 18)
        }
      } else if (propsRef.current.icon === 'github') {
        if (typeof Path2D !== 'undefined') {
          labelCtx.fill(new Path2D(GITHUB_MARK_PATH))
        } else {
          labelCtx.beginPath()
          labelCtx.arc(12, 12, 9, 0, Math.PI * 2)
          labelCtx.fill()
        }
      } else if (typeof Path2D !== 'undefined') {
        labelCtx.fill(new Path2D(PLAY_TRIANGLE_PATH))
      } else {
        labelCtx.beginPath()
        labelCtx.moveTo(6, 5)
        labelCtx.lineTo(18, 12)
        labelCtx.lineTo(6, 19)
        labelCtx.closePath()
        labelCtx.fill()
      }
      labelCtx.restore()

      labelCtx.fillText(propsRef.current.label, textLeft * scale, textCenterY * scale)

      gl.bindTexture(gl.TEXTURE_2D, labelTex)
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0)
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, labelCanvas)
      needsLabelBake = false
    }

    let raf = 0
    let accum = 0
    let lastTime = performance.now()
    let contextLost = false

    const lightMag = Math.hypot(0.62, -0.52, 0.59)
    const lx = 0.62 / lightMag
    const ly = -0.52 / lightMag
    const lz = 0.59 / lightMag

    const renderFrame = (now: number) => {
      raf = 0
      if (contextLost) return
      const p = propsRef.current
      if (document.hidden || !p.isVisible) {
        lastTime = now
        return
      }

      const rawDt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000))
      lastTime = now

      const s = simRef.current
      if (!p.prefersReducedMotion) {
        const hoverRate = 1 - Math.exp(-rawDt * 11)
        const pressRate = 1 - Math.exp(-rawDt * 22)
        s.hover += (s.hoverTarget - s.hover) * hoverRate
        s.press += (s.pressTarget - s.press) * pressRate

        const activeMix = Math.max(s.hover, s.press)
        const swayRate = SWAY_RATE + (SWAY_RATE_ACTIVE - SWAY_RATE) * activeMix
        s.phase = (s.phase + rawDt * swayRate) % (Math.PI * 200)

        accum = Math.min(accum + rawDt, STEP * 4)
        while (accum >= STEP) {
          stepLattice(lattice, STEP, s)
          accum -= STEP
        }
      } else {
        s.hover = 0
        s.press = 0
        s.phase = 0
        s.maxDeform = 0
      }

      if (!latticeTexAllocated) {
        uploadLattice(true)
      } else if (s.activeDirty) {
        uploadLattice(false)
      }

      if (needsLabelBake) {
        bakeLabelTexture()
      }

      gl.viewport(0, 0, canvasW, canvasH)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.useProgram(program)

      const uUcss = 1 / Math.max(1, buttonH)
      const uUpp = 1 / Math.max(1, buttonH * dpr)
      const hw = 0.5 * (buttonW / Math.max(1, buttonH))
      const uOriginX = -(buttonW / 2 + padX) * uUcss
      const uOriginY = -(buttonH / 2 + padY) * uUcss

      const furRgb = hexToLinearRgb(p.furColor)
      const tipRgb = hexToLinearRgb(p.tipColor)
      const inkRgb = hexToLinearRgb(p.textColor)

      const activeMix = Math.max(s.hover, s.press)
      const swayScale = clamp(p.sway / 5, 0, 2)
      const swayAmp = p.prefersReducedMotion
        ? 0
        : (SWAY_REST + (SWAY_ACTIVE - SWAY_REST) * activeMix) * swayScale

      const lockY = LOCK_LEN0 + LOCK_LEN1 * clamp(p.furLength, 1, 10)
      const lockX = Math.max(0.02, p.lockSize / 100, lockY / 3)
      const swirlAmp = (p.swirl / 100) * 1.6
      const strandContrast = p.strands / 100
      const flyReach = Math.max(0, p.flyaways) / 100
      const uScale = 1 + HOVER_GROW * s.hover - PRESS_SQUASH * s.press
      const uInflate = REST_PUFF + (1 - REST_PUFF) * s.hover

      gl.uniform2f(loc.uCanvas, canvasW, canvasH)
      gl.uniform2f(loc.uOrigin, uOriginX, uOriginY)
      gl.uniform1f(loc.uUpp, uUpp)
      gl.uniform1f(loc.uUcss, uUcss)
      gl.uniform2f(loc.uHalf, hw, 0.5)
      gl.uniform1f(loc.uRad, 0.5)
      gl.uniform4f(loc.uGrid, lattice.ox, lattice.oy, lattice.spanX, lattice.spanY)
      gl.uniform1f(loc.uDeform, s.maxDeform)
      gl.uniform1f(loc.uInflate, uInflate)
      gl.uniform1f(loc.uScale, uScale)
      gl.uniform1f(loc.uPhase, s.phase)
      gl.uniform3f(loc.uFur, furRgb[0], furRgb[1], furRgb[2])
      gl.uniform3f(loc.uTip, tipRgb[0], tipRgb[1], tipRgb[2])
      gl.uniform3f(loc.uInk, inkRgb[0], inkRgb[1], inkRgb[2])
      gl.uniform1f(loc.uInkOn, 1.0)
      gl.uniform3f(loc.uLight, lx, ly, lz)
      gl.uniform4f(loc.uLock, lockX, lockY, swirlAmp, strandContrast)
      gl.uniform4f(loc.uLook, p.sheen / 100, p.tipLight / 100, flyReach, swayAmp)
      gl.uniform3f(loc.uGround, p.shadow / 100, p.glow / 100, p.ambient)

      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, gridTex)
      gl.uniform1i(loc.uGridTex, 0)

      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, gradTex)
      gl.uniform1i(loc.uGridGrad, 1)

      gl.activeTexture(gl.TEXTURE2)
      gl.bindTexture(gl.TEXTURE_2D, brushTex)
      gl.uniform1i(loc.uBrush, 2)

      gl.activeTexture(gl.TEXTURE3)
      gl.bindTexture(gl.TEXTURE_2D, noiseTex)
      gl.uniform1i(loc.uNoise, 3)

      gl.activeTexture(gl.TEXTURE4)
      gl.bindTexture(gl.TEXTURE_2D, labelTex)
      gl.uniform1i(loc.uLabel, 4)

      gl.bindVertexArray(vao)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      needsStaticDrawRef.current = false

      if (!p.prefersReducedMotion && p.isVisible && !document.hidden) {
        raf = window.requestAnimationFrame(renderFrame)
      }
    }

    const startOrDraw = () => {
      if (contextLost) return
      const p = propsRef.current
      if (!p.isVisible || document.hidden) return
      if (p.prefersReducedMotion) {
        if (needsStaticDrawRef.current && !raf) {
          raf = window.requestAnimationFrame(renderFrame)
        }
        return
      }
      if (!raf) {
        lastTime = performance.now()
        raf = window.requestAnimationFrame(renderFrame)
      }
    }
    startLoopRef.current = startOrDraw

    const syncMetrics = () => {
      const rect = btn.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      buttonW = rect.width
      buttonH = rect.height
      const mobile = window.innerWidth <= 640
      padX = mobile ? 26 : 34
      padY = mobile ? 24 : 30

      const cssW = buttonW + 2 * padX
      const cssH = buttonH + 2 * padY
      const rawDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      const capScale = Math.sqrt(PIXEL_CAP / Math.max(1, cssW * cssH * rawDpr * rawDpr))
      dpr = Math.min(rawDpr, Math.max(0.5, capScale))

      canvasW = Math.max(1, Math.round(cssW * dpr))
      canvasH = Math.max(1, Math.round(cssH * dpr))
      if (canvas.width !== canvasW || canvas.height !== canvasH) {
        canvas.width = canvasW
        canvas.height = canvasH
      }
      canvas.style.width = `${cssW.toFixed(1)}px`
      canvas.style.height = `${cssH.toFixed(1)}px`

      const hw = 0.5 * (buttonW / buttonH)
      const nextKey = `${Math.round(hw * 200)}`
      if (lattice.key !== nextKey) {
        lattice = makeLattice(hw, 0.5, nextKey)
        latticeTexAllocated = false
      }
      needsLabelBake = true
      needsStaticDrawRef.current = true
      startOrDraw()
    }

    syncMetrics()
    uploadLattice(true)

    const ro = new ResizeObserver(syncMetrics)
    ro.observe(btn)

    const onFontReady = () => {
      needsLabelBake = true
      needsStaticDrawRef.current = true
      startOrDraw()
    }
    const fontSet = document.fonts
    fontSet?.ready.then(onFontReady)
    fontSet?.addEventListener?.('loadingdone', onFontReady)

    const onContextLost = (e: Event) => {
      e.preventDefault()
      contextLost = true
      setIsWebglReady(false)
    }
    canvas.addEventListener('webglcontextlost', onContextLost)

    const onVisibilityChange = () => {
      if (!document.hidden) startOrDraw()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    startOrDraw()

    return () => {
      startLoopRef.current = null
      if (raf) window.cancelAnimationFrame(raf)
      ro.disconnect()
      fontSet?.removeEventListener?.('loadingdone', onFontReady)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      gl.deleteTexture(noiseTex)
      gl.deleteTexture(gridTex)
      gl.deleteTexture(gradTex)
      gl.deleteTexture(brushTex)
      gl.deleteTexture(labelTex)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(program)
    }
  }, [label, icon, isWebglReady])

  function updatePointerFromEvent(e: React.PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = (e.clientX - (rect.left + rect.width / 2)) / rect.height
    const ny = (e.clientY - (rect.top + rect.height / 2)) / rect.height
    const s = simRef.current
    if (!s.hasPointer) {
      s.prevPx = nx
      s.prevPy = ny
      s.dwellX = nx
      s.dwellY = ny
      s.hasPointer = true
    }
    s.px = nx
    s.py = ny
    s.hoverTarget = 1
    s.activeDirty = true
  }

  function handlePointerLeave() {
    const s = simRef.current
    s.hoverTarget = 0
    s.pressTarget = 0
    s.hasPointer = false
    s.activeDirty = true
  }

  function handlePointerDown(e: React.PointerEvent<HTMLElement>) {
    if (prefersReducedMotion) return
    updatePointerFromEvent(e)
    simRef.current.pressTarget = 1
    simRef.current.activeDirty = true
  }

  function handlePointerUp() {
    simRef.current.pressTarget = 0
    simRef.current.activeDirty = true
  }

  const sharedProps = {
    onClick,
    onPointerEnter: updatePointerFromEvent,
    onPointerMove: updatePointerFromEvent,
    onPointerLeave: handlePointerLeave,
    onPointerDown: handlePointerDown,
    onPointerUp: handlePointerUp,
    onPointerCancel: handlePointerLeave,
    className: `cta-button cta-${variant} mohair-cta${isWebglReady ? ' is-webgl' : ''}${
      className ? ` ${className}` : ''
    }`,
    'aria-label': label,
  }

  const innerContent = (
    <>
      {!isWebglReady && <span className="cta-glass-sheen" aria-hidden="true" />}
      {isWebglReady && (
        <canvas ref={canvasRef} className="mohair-cta-canvas" aria-hidden="true" />
      )}
      <span className="mohair-cta-sizer" aria-hidden="true">
        {icon === 'download' ? (
          <DownloadIcon className="cta-icon cta-icon-download" />
        ) : icon === 'github' ? (
          <GitHubIcon className="cta-icon" />
        ) : (
          <PlayTriangle className="cta-icon" />
        )}
        <span ref={labelTextRef}>{label}</span>
      </span>
    </>
  )

  if (href) {
    return (
      <a
        ref={(node) => {
          buttonRef.current = node
        }}
        href={href}
        download={download}
        target={target}
        rel={rel}
        {...sharedProps}
      >
        {innerContent}
      </a>
    )
  }

  return (
    <button
      ref={(node) => {
        buttonRef.current = node
      }}
      type="button"
      {...sharedProps}
    >
      {innerContent}
    </button>
  )
}
