/* eslint-disable */
import * as React from 'react'
import { useEffect, useRef } from 'react'

/**
 * PearlSpume — WebGL2 glass bead sphere with interactive pointer parting,
 * drag-spin physics, subsurface rim lighting, and dissolving droplet spray.
 */

const ADVANCED_DEFAULTS = {
  hover: 50,
  grain: 0,
  vignette: 0,
  spinMs: 12000,
  axisTilt: 15,
  startAngle: 0,
  centerX: 50,
  centerY: 50,
  beadSize: 88,
  sizeJitter: 12,
  limbSize: 70,
  camDist: 50,
  breath: 15,
  breathMs: 6000,
  innerShare: 25,
  innerRadius: 88,
  droplets: 90,
  dissolveStart: 15,
  dissolveTilt: 25,
  dissolveDepth: 30,
  dissolveNoise: 20,
  shrink: 85,
  push: 10,
  drift: 2,
  ambient: 18,
  light: 38,
  swirl: 50,
  swirlWidth: 22,
  colorJitter: 14,
  highlight: 60,
  glow: 45,
  glowSize: 60,
  depthBlur: 50,
  tealShare: 3,
  shadowColor: '#152339',
  cobaltColor: '#2F4FE0',
  midColor: '#5B93D6',
  paleColor: '#9CC8E8',
  violetColor: '#C9C4F0',
  tealColor: '#3FC0B0',
  dustColor: '#2A3FB0',
  innerColor: '#1A2A80',
  seed: 7,
}

type Advanced = typeof ADVANCED_DEFAULTS

const MOVED_CONTROLS: { into: Record<string, string>; out: Record<string, string> } = {
  into: {},
  out: { hover: 'advanced' },
}
const GROUP_FALLBACKS: Record<string, Record<string, unknown>> = {
  advanced: ADVANCED_DEFAULTS,
}

function withMovedControls<T extends object>(props: T): T {
  const src = props as Record<string, unknown>
  const out: Record<string, unknown> = { ...src }
  for (const [k, g] of Object.entries(MOVED_CONTROLS.into)) {
    const group = src[g] as Record<string, unknown> | undefined
    out[k] = group?.[k] ?? GROUP_FALLBACKS[g]?.[k]
  }
  for (const [k, g] of Object.entries(MOVED_CONTROLS.out)) {
    if (out[k] !== undefined) {
      out[g] = { ...((out[g] as Record<string, unknown>) ?? {}), [k]: out[k] }
    }
  }
  return out as T
}

const DEFAULT_PLACEMENT = { x: 0, y: 0, angle: 0, tilt: 0 }
type Placement = typeof DEFAULT_PLACEMENT
type OpenSide = 'right' | 'left' | 'top' | 'bottom'

export interface PearlSpumeProps {
  background?: string
  count?: number
  dissolve?: number
  openSide?: OpenSide
  scale?: number
  lightColor?: string
  deepColor?: string
  placement?: Partial<Placement>
  hover?: number
  dragSens?: number
  speed?: number
  advanced?: Partial<Advanced>
  style?: React.CSSProperties
  /** Optional content rendered physically inside the center (z = 0) of the sphere */
  children?: React.ReactNode
}

type RGB = [number, number, number]

const REF_W = 1200
const REF_H = 800
const REF_ASPECT = REF_W / REF_H
const TAU = Math.PI * 2
const DEG = Math.PI / 180
const LX = -0.4472
const LY = 0.5367
const LZ = 0.7155
const BEAD_LIGHT_X = -0.56
const BEAD_LIGHT_Y = -0.83
const M0: [number, number, number] = [-0.807, 0.536, -0.247]

const LIGHT_FIELD: number[] = [
  0.46, 0.64, 0.83, 0.97, 1.04, 1.06, 1.08, 1.14, 1.21,
  0.26, 0.46, 0.79, 1.04, 1.17, 1.21, 1.19, 1.21, 1.3,
  0.0, 0.35, 0.8, 1.09, 1.26, 1.34, 1.37, 1.39, 1.45,
  0.0, 0.28, 0.77, 1.09, 1.3, 1.43, 1.5, 1.56, 1.64,
  0.0, 0.16, 0.68, 1.04, 1.29, 1.45, 1.57, 1.67, 1.8,
  0.0, 0.0, 0.52, 0.92, 1.2, 1.4, 1.56, 1.71, 1.85,
  0.0, 0.0, 0.28, 0.71, 1.03, 1.27, 1.47, 1.66, 1.79,
  0.0, 0.0, 0.0, 0.42, 0.77, 1.05, 1.28, 1.5, 1.65,
  0.0, 0.0, 0.0, 0.08, 0.4, 0.75, 1.07, 1.32, 1.5,
]

const VIOLET_FIELD: number[] = [
  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
  0.06, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
  0.16, 0.09, 0.03, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
  0.29, 0.18, 0.09, 0.04, 0.01, 0.0, 0.0, 0.0, 0.0,
  0.44, 0.27, 0.16, 0.08, 0.03, 0.0, 0.0, 0.0, 0.0,
  0.56, 0.39, 0.24, 0.14, 0.07, 0.02, 0.0, 0.0, 0.0,
  0.62, 0.52, 0.34, 0.21, 0.12, 0.07, 0.02, 0.0, 0.0,
  0.63, 0.61, 0.47, 0.32, 0.21, 0.13, 0.08, 0.03, 0.0,
  0.61, 0.58, 0.52, 0.43, 0.32, 0.22, 0.13, 0.07, 0.03,
]

const FIELD_N = 9
function field(T: number[], x: number, y: number) {
  const fx = clamp((x + 1) * 0.5, 0, 1) * (FIELD_N - 1)
  const fy = clamp((y + 1) * 0.5, 0, 1) * (FIELD_N - 1)
  const i = Math.min(FIELD_N - 2, Math.floor(fx))
  const j = Math.min(FIELD_N - 2, Math.floor(fy))
  const u = fx - i
  const v = fy - j
  const a = T[j * FIELD_N + i]
  const b = T[j * FIELD_N + i + 1]
  const c = T[(j + 1) * FIELD_N + i]
  const d = T[(j + 1) * FIELD_N + i + 1]
  return a + (b - a) * u + (c - a + (d - c - b + a) * u) * v
}

const DRIFT_PERIOD = 4
const BACK_DISSOLVE = 0.35
const TEX_W = 1536
const PER_ROW = TEX_W / 3
const FLOATS = 12
const GLOW_RES = 0.5
const BLOOM_OVER = 0.28
const MAX_PIXELS = 4.2e6
const QUALITY_FLOOR = 0.6

const colorCache = new Map<string, RGB>()
function parseColor(c: unknown, fb: RGB): RGB {
  if (!c || typeof c !== 'string') return fb
  const hit = colorCache.get(c)
  if (hit) return hit
  let out = fb
  const s = c.trim()
  if (s[0] === '#') {
    let hex = s.slice(1)
    if (hex.length === 3 || hex.length === 4) {
      hex = hex
        .split('')
        .map((ch) => ch + ch)
        .join('')
    }
    if (hex.length >= 6) {
      const v = parseInt(hex.slice(0, 6), 16)
      if (!isNaN(v)) out = [(v >> 16) & 255, (v >> 8) & 255, v & 255]
    }
  } else {
    const m = s.match(/rgba?\(([^)]+)\)/i)
    if (m) {
      const parts = m[1]
        .split(/[\s,/]+/)
        .filter(Boolean)
        .map(parseFloat)
      if (parts.length >= 3 && parts.slice(0, 3).every((v) => !isNaN(v))) {
        out = [parts[0], parts[1], parts[2]]
      }
    }
  }
  colorCache.set(c, out)
  return out
}

function clamp(v: number, lo: number, hi: number) {
  return v < lo ? lo : v > hi ? hi : v
}

function smooth(e0: number, e1: number, x: number) {
  if (e1 <= e0) return x >= e1 ? 1 : 0
  const t = clamp((x - e0) / (e1 - e0), 0, 1)
  return t * t * (3 - 2 * t)
}

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildRamp(stops: [number, RGB][], out: Float32Array) {
  for (let k = 0; k < 256; k++) {
    const t = k / 255
    let c0 = stops[0][1]
    let c1 = c0
    let f = 0
    if (t > stops[0][0]) {
      c0 = c1 = stops[stops.length - 1][1]
      for (let i = 1; i < stops.length; i++) {
        if (t <= stops[i][0]) {
          c0 = stops[i - 1][1]
          c1 = stops[i][1]
          f = (t - stops[i - 1][0]) / Math.max(1e-6, stops[i][0] - stops[i - 1][0])
          break
        }
      }
    }
    out[k * 3] = c0[0] + (c1[0] - c0[0]) * f
    out[k * 3 + 1] = c0[1] + (c1[1] - c0[1]) * f
    out[k * 3 + 2] = c0[2] + (c1[2] - c0[2]) * f
  }
}

const OUTER = 0
const INNER = 1
const DROP = 2

type Beads = {
  n: number
  s: number
  kind: Uint8Array
  lr: Float32Array
  X: Float32Array
  Y: Float32Array
  Z: Float32Array
  r1: Float32Array
  r2: Float32Array
  r3: Float32Array
  r4: Float32Array
  r5: Float32Array
  r6: Float32Array
  p1: Float32Array
  p2: Float32Array
  zA: Float32Array
  rec: Float32Array
  order: Int32Array
}

function makeBeads(n: number, seed: number, innerShare: number, innerR: number, dropShare: number): Beads {
  const rand = mulberry32(seed * 9973 + 17)
  const s = Math.sqrt((4 * Math.PI) / (n * 0.866))
  const nIn = Math.round(n * innerShare)
  const nD = Math.round(n * dropShare)
  const total = n + nIn + nD
  const f = () => new Float32Array(total)
  const B: Beads = {
    n: total,
    s,
    kind: new Uint8Array(total),
    lr: f(),
    X: f(),
    Y: f(),
    Z: f(),
    r1: f(),
    r2: f(),
    r3: f(),
    r4: f(),
    r5: f(),
    r6: f(),
    p1: f(),
    p2: f(),
    zA: f(),
    rec: new Float32Array(total * FLOATS),
    order: new Int32Array(total),
  }
  const ga = Math.PI * (3 - Math.sqrt(5))
  const shell = (i0: number, m: number, kind: number, radius: number, jitter: number) => {
    for (let j = 0; j < m; j++) {
      const i = i0 + j
      const yy = 1 - (2 * (j + 0.5)) / m
      const rr = Math.sqrt(Math.max(0, 1 - yy * yy))
      const phi = j * ga + (kind === INNER ? 1.3 : 0)
      const x = Math.cos(phi) * rr + (rand() - 0.5) * jitter
      const y = yy + (rand() - 0.5) * jitter
      const z = Math.sin(phi) * rr + (rand() - 0.5) * jitter
      const l = Math.hypot(x, y, z) || 1
      B.X[i] = x / l
      B.Y[i] = y / l
      B.Z[i] = z / l
      B.kind[i] = kind
      B.lr[i] = radius
    }
  }
  shell(0, n, OUTER, 1, s * 0.3)
  if (nIn > 0) shell(n, nIn, INNER, innerR, s * 0.6)
  for (let j = 0; j < nD; j++) {
    const i = n + nIn + j
    const z = rand() * 2 - 1
    const a = rand() * TAU
    const r = Math.sqrt(1 - z * z)
    B.X[i] = Math.cos(a) * r
    B.Y[i] = z
    B.Z[i] = Math.sin(a) * r
    B.kind[i] = DROP
    B.lr[i] = 0.94 + 0.1 * rand()
  }
  for (let i = 0; i < total; i++) {
    B.r1[i] = rand()
    B.r2[i] = rand()
    B.r3[i] = rand()
    B.r4[i] = rand()
    B.r5[i] = rand()
    B.r6[i] = rand()
    B.p1[i] = rand() * TAU
    B.p2[i] = rand() * TAU
    B.order[i] = i
  }
  return B
}

const VS_BEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uData;
uniform vec2 uView;
uniform float uGlow;
uniform float uPx;
out vec2 vL;
flat out vec4 vA;
flat out vec4 vB;
flat out vec4 vC;
void main() {
  int id = gl_VertexID / 6;
  int k = gl_VertexID - id * 6;
  vec2 c = vec2((k == 1 || k == 4 || k == 5) ? 1.0 : -1.0, (k == 2 || k == 3 || k == 5) ? 1.0 : -1.0);
  int t = id * 3;
  ivec2 at = ivec2(t % ${TEX_W}, t / ${TEX_W});
  vA = texelFetch(uData, at, 0);
  vB = texelFetch(uData, at + ivec2(1, 0), 0);
  vC = texelFetch(uData, at + ivec2(2, 0), 0);
  float r = max(vA.z, 1e-3);
  float ext = uGlow > 0.0 ? r * uGlow : r + vA.w + 1.5 / uPx;
  vL = c * ext / r;
  vec2 p = vA.xy + c * ext;
  gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0);
}`

const FS_BEAD = `#version 300 es
precision highp float;
in vec2 vL;
flat in vec4 vA;
flat in vec4 vB;
flat in vec4 vC;
uniform float uPx;
uniform vec2 uLight;
uniform sampler2D uG;
uniform vec2 uBuf;
uniform float uBloom;
out vec4 o;
void main() {
  float rho = length(vL);
  float rpx = max(vA.z * uPx, 0.5);
  float soft = vA.w / max(vA.z, 1e-3);
  vec3 C = vB.rgb;
  float aa = max(0.75 / rpx, soft);
  float cov = clamp((1.0 - rho) / (2.0 * aa) + 0.5, 0.0, 1.0);
  if (cov <= 0.0) discard;
  float r = min(rho, 1.0);
  float nz = sqrt(max(0.0, 1.0 - r * r));
  float side = dot(vL, uLight);
  float cs = side / max(r, 1e-3);
  vec3 col = C * (1.0 - 0.1 * side) * (0.94 + 0.06 * nz);
  float far = clamp(-cs, 0.0, 1.0);
  float edge = smoothstep(0.45, 1.0, r);
  vec3 lit = min(C * 1.25 + 0.22 * (0.4 + C), vec3(1.0));
  col = mix(col, lit, edge * (0.22 + 0.58 * far * far));
  col *= 1.0 - 0.12 * smoothstep(0.85, 1.0, r) * clamp(cs, 0.0, 1.0);
  float hi = vC.x * (1.0 - clamp(soft * 3.0, 0.0, 1.0));
  float aw = max(0.055, 0.9 / rpx);
  float arc = smoothstep(0.8, 0.93, cs) * (1.0 - smoothstep(aw * 0.5, aw * 1.4, abs(r - 0.7)));
  vec2 hp = vL - uLight * 0.42;
  float sheen = exp(-dot(hp, hp) * 5.0);
  col += (C * sheen * 0.16 + vec3(arc * 0.9)) * hi;
  if (uBloom > 0.0) col += texture(uG, gl_FragCoord.xy / uBuf).rgb * uBloom;
  col = clamp(col, 0.0, 1.0);
  o = vec4(col * cov, cov);
}`

const FS_GLOW = `#version 300 es
precision highp float;
in vec2 vL;
flat in vec4 vB;
out vec4 o;
void main() {
  float t = length(vL);
  if (t >= 1.0) discard;
  float g = t < 0.5 ? 1.0 - 1.1 * t : 0.9 * (1.0 - t);
  vec3 c = vB.rgb * (vB.a * g);
  o = vec4(c, max(c.r, max(c.g, c.b)));
}`

const VS_FULL = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`

const FS_COMP = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uG;
uniform float uK;
out vec4 o;
void main() {
  vec4 g = texture(uG, vUv) * uK;
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  g.a = min(g.a, 1.0);
  g.rgb = clamp(g.rgb + n / 255.0, 0.0, g.a);
  o = g;
}`

type Prog = {
  p: WebGLProgram
  loc: Record<string, WebGLUniformLocation | null>
  cache: Record<string, Float64Array>
}

function makeProg(gl: WebGL2RenderingContext, vs: string, fs: string, names: string[]): Prog | null {
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)
    if (!s) return null
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null
    return s
  }
  const v = sh(gl.VERTEX_SHADER, vs)
  const f = sh(gl.FRAGMENT_SHADER, fs)
  const p = gl.createProgram()
  if (!v || !f || !p) return null
  gl.attachShader(p, v)
  gl.attachShader(p, f)
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null
  const loc: Record<string, WebGLUniformLocation | null> = {}
  const cache: Record<string, Float64Array> = {}
  for (const n of names) {
    loc[n] = gl.getUniformLocation(p, n)
    cache[n] = new Float64Array([NaN, NaN])
  }
  return { p, loc, cache }
}

function u1(gl: WebGL2RenderingContext, P: Prog, name: string, a: number) {
  const c = P.cache[name]
  if (c[0] === a) return
  c[0] = a
  gl.uniform1f(P.loc[name], a)
}

function u2(gl: WebGL2RenderingContext, P: Prog, name: string, a: number, b: number) {
  const c = P.cache[name]
  if (c[0] === a && c[1] === b) return
  c[0] = a
  c[1] = b
  gl.uniform2f(P.loc[name], a, b)
}

type GPU = {
  bead: Prog
  glow: Prog
  comp: Prog
  vao: WebGLVertexArrayObject | null
  data: WebGLTexture | null
  dataRows: number
  gTex: WebGLTexture | null
  gFbo: WebGLFramebuffer | null
  gW: number
  gH: number
  gHalf: boolean
}

type Live = {
  count: number
  dissolve: number
  openSide: OpenSide
  scale: number
  lightColor: string
  deepColor: string
  place: Placement
  dragSens: number
  speed: number
  adv: Advanced
}

function sameLive(a: Live | null, b: Live) {
  if (!a) return false
  const ka = a as unknown as Record<string, unknown>
  const kb = b as unknown as Record<string, unknown>
  for (const k in kb) {
    const x = ka[k]
    const y = kb[k]
    if (x === y) continue
    if (x && y && typeof x === 'object' && typeof y === 'object') {
      const ox = x as Record<string, unknown>
      const oy = y as Record<string, unknown>
      for (const j in oy) if (ox[j] !== oy[j]) return false
      for (const j in ox) if (!(j in oy)) return false
      continue
    }
    return false
  }
  return true
}

function noiseTile(): string {
  const size = 128
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const g = c.getContext('2d')
  if (!g) return ''
  const data = g.createImageData(size, size)
  const rand = mulberry32(4242)
  for (let i = 0; i < size * size; i++) {
    const v = Math.floor(rand() * 255)
    data.data[i * 4] = v
    data.data[i * 4 + 1] = v
    data.data[i * 4 + 2] = v
    data.data[i * 4 + 3] = 255
  }
  g.putImageData(data, 0, 0)
  return c.toDataURL()
}

function PearlSpumeBase(rawProps: PearlSpumeProps) {
  const props = withMovedControls(rawProps)
  const {
    background = 'transparent',
    count = 1100,
    dissolve = 26,
    openSide = 'left',
    scale = 69,
    lightColor = '#008BFF',
    deepColor = '#1B467C',
    placement,
    dragSens = 50,
    speed = 50,
    advanced,
    style,
    children,
  } = props
  const adv: Advanced = { ...ADVANCED_DEFAULTS, ...(advanced ?? {}) }
  const place: Placement = { ...DEFAULT_PLACEMENT, ...(placement ?? {}) }

  const rootRef = useRef<HTMLDivElement>(null)
  const backCanvasRef = useRef<HTMLCanvasElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hasInnerSlot = Boolean(children)
  const hasInnerRef = useRef(hasInnerSlot)
  hasInnerRef.current = hasInnerSlot
  const touchRef = useRef<HTMLDivElement>(null)
  const grainRef = useRef<HTMLDivElement>(null)
  const liveRef = useRef<Live | null>(null)
  const wakeRef = useRef<() => void>(() => {})

  const next: Live = {
    count,
    dissolve,
    openSide,
    scale,
    lightColor,
    deepColor,
    place,
    dragSens,
    speed,
    adv,
  }
  const changed = !sameLive(liveRef.current, next)
  if (changed) liveRef.current = next

  useEffect(() => {
    if (changed) wakeRef.current()
  })

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const backCanvas = backCanvasRef.current
    if (!root || !canvas) return
    const backCtx = backCanvas ? backCanvas.getContext('2d') : null
    const touch = touchRef.current
    const grainEl = grainRef.current

    let w = 0
    let h = 0
    let shown = 1
    let quality = 1
    let sizeDirty = true
    let rect: DOMRect | null = null
    const readRect = () => {
      const r = root.getBoundingClientRect()
      if (w > 0 && r.width > 0) {
        const s = r.width / w
        if (Math.abs(s - shown) / shown > 0.05) {
          shown = s
          sizeDirty = true
        }
      }
      rect = r
    }
    const ro = new ResizeObserver(() => {
      const nw = root.offsetWidth
      const nh = root.offsetHeight
      if (nw !== w || nh !== h) {
        w = nw
        h = nh
        sizeDirty = true
      }
      readRect()
      wake()
    })
    ro.observe(root)

    let reduced = false
    const mq = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
    reduced = !!mq?.matches
    const onMq = () => {
      reduced = !!mq?.matches
      wake()
    }
    mq?.addEventListener?.('change', onMq)

    let onScreen = true
    let tabVisible = document.visibilityState !== 'hidden'
    const io =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver((es) => {
            for (const e of es) onScreen = e.isIntersecting
            if (onScreen) wake()
          })
        : null
    io?.observe(root)
    const onVis = () => {
      tabVisible = document.visibilityState !== 'hidden'
      if (tabVisible) wake()
    }
    document.addEventListener('visibilitychange', onVis)

    const ptr = { cx: 0, cy: 0, u: 0.5, v: 0.5, over: false, down: false, moved: false }
    const ep = { u: 0.5, v: 0.5, o: 0, d: 0 }
    const drag = { on: false, id: -1, lx: 0, ly: 0, dx: 0, dy: 0, vx: 0, vy: 0, yaw: 0, pitch: 0 }
    const hist = new Float64Array(16 * 3)
    let histN = 0
    let scrolled = false
    let firstOver = false
    const onMove = (e: PointerEvent) => {
      if (e.clientX === ptr.cx && e.clientY === ptr.cy && ptr.over && !drag.on) return
      ptr.cx = e.clientX
      ptr.cy = e.clientY
      ptr.moved = true
      if (drag.on) {
        if (e.pointerType === 'mouse' && e.buttons === 0) {
          endDrag()
        } else {
          drag.dx += e.clientX - drag.lx
          drag.dy += e.clientY - drag.ly
          drag.lx = e.clientX
          drag.ly = e.clientY
        }
      }
      if (!ptr.over) {
        ptr.over = true
        if (ep.o < 0.02) firstOver = true
      }
      wake()
    }
    const onLeave = (e: PointerEvent) => {
      if (drag.on && e.pointerType !== 'touch') return
      ptr.over = false
      ptr.down = false
      wake()
    }
    const endDrag = () => {
      if (!drag.on) return
      drag.on = false
      const now = performance.now()
      let sx = 0
      let sy = 0
      let t0 = now
      for (let k = 0; k < histN; k++) {
        const t = hist[k * 3]
        if (now - t <= 80) {
          sx += hist[k * 3 + 1]
          sy += hist[k * 3 + 2]
          if (t < t0) t0 = t
        }
      }
      const span = Math.max(0.016, (now - t0) / 1000 + 0.016)
      drag.vx = sx / span
      drag.vy = sy / span
      root.style.cursor = (liveRef.current?.dragSens ?? 0) > 0 ? 'grab' : ''
      wake()
    }
    const onDown = (e: PointerEvent) => {
      onMove(e)
      // Preserve interactive clicks on buttons/links seated inside the sphere
      if ((e.target as HTMLElement | null)?.closest('button, a')) return
      ptr.down = true
      const L = liveRef.current
      if (L && Math.max(0, L.dragSens) > 0) {
        if (e.pointerType === 'mouse') e.preventDefault()
        drag.on = true
        drag.id = e.pointerId
        drag.lx = e.clientX
        drag.ly = e.clientY
        drag.dx = 0
        drag.dy = 0
        drag.vx = 0
        drag.vy = 0
        histN = 0
        root.style.cursor = 'grabbing'
        try {
          root.setPointerCapture(e.pointerId)
        } catch {
          // ignore
        }
      }
      wake()
    }
    const onUp = (e: PointerEvent) => {
      if (!drag.on || e.pointerId === drag.id) {
        ptr.down = false
        endDrag()
        if (e.pointerType === 'touch') ptr.over = false
        wake()
      }
    }
    const noSelect = (e: Event) => {
      if (drag.on) e.preventDefault()
    }
    const onScroll = () => {
      scrolled = true
    }
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerenter', onMove)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointerdown', onDown)
    root.addEventListener('lostpointercapture', endDrag)
    root.addEventListener('dragstart', noSelect)
    root.addEventListener('selectstart', noSelect)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })

    let gl: WebGL2RenderingContext | null = null
    let gpu: GPU | null = null
    const initGPU = (): GPU | null => {
      if (!gl) return null
      const bead = makeProg(gl, VS_BEAD, FS_BEAD, ['uView', 'uGlow', 'uPx', 'uLight', 'uBuf', 'uBloom'])
      const glow = makeProg(gl, VS_BEAD, FS_GLOW, ['uView', 'uGlow', 'uPx'])
      const comp = makeProg(gl, VS_FULL, FS_COMP, ['uK'])
      if (!bead || !glow || !comp) return null
      gl.useProgram(bead.p)
      gl.uniform1i(gl.getUniformLocation(bead.p, 'uData'), 0)
      gl.uniform1i(gl.getUniformLocation(bead.p, 'uG'), 2)
      gl.useProgram(glow.p)
      gl.uniform1i(gl.getUniformLocation(glow.p, 'uData'), 0)
      gl.useProgram(comp.p)
      gl.uniform1i(gl.getUniformLocation(comp.p, 'uG'), 2)
      const vao = gl.createVertexArray()
      gl.bindVertexArray(vao)
      return {
        bead,
        glow,
        comp,
        vao,
        data: null,
        dataRows: 0,
        gTex: null,
        gFbo: null,
        gW: 0,
        gH: 0,
        gHalf: false,
      }
    }
    try {
      gl = canvas.getContext('webgl2', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
        preserveDrawingBuffer: false,
      })
    } catch {
      gl = null
    }
    if (gl) gpu = initGPU()
    const onLost = (e: Event) => {
      e.preventDefault()
      gpu = null
    }
    const onRestored = () => {
      gpu = initGPU()
      sizeDirty = true
      wake()
    }
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)

    const ensureData = (g: WebGL2RenderingContext, G: GPU, rows: number) => {
      if (G.data && G.dataRows >= rows) return
      if (G.data) g.deleteTexture(G.data)
      const t = g.createTexture()
      g.activeTexture(g.TEXTURE0)
      g.bindTexture(g.TEXTURE_2D, t)
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST)
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST)
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE)
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE)
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA32F, TEX_W, rows, 0, g.RGBA, g.FLOAT, null)
      G.data = t
      G.dataRows = rows
    }

    const ensureGlow = (g: WebGL2RenderingContext, G: GPU, gw: number, gh: number) => {
      if (G.gFbo && G.gW === gw && G.gH === gh) return
      if (G.gTex) g.deleteTexture(G.gTex)
      if (G.gFbo) g.deleteFramebuffer(G.gFbo)
      const make = (half: boolean) => {
        const t = g.createTexture()
        g.activeTexture(g.TEXTURE2)
        g.bindTexture(g.TEXTURE_2D, t)
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR)
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR)
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE)
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE)
        if (half) g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, gw, gh, 0, g.RGBA, g.HALF_FLOAT, null)
        else g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, gw, gh, 0, g.RGBA, g.UNSIGNED_BYTE, null)
        const f = g.createFramebuffer()
        g.bindFramebuffer(g.FRAMEBUFFER, f)
        g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0)
        const ok = g.checkFramebufferStatus(g.FRAMEBUFFER) === g.FRAMEBUFFER_COMPLETE
        g.bindFramebuffer(g.FRAMEBUFFER, null)
        if (!ok) {
          g.deleteTexture(t)
          g.deleteFramebuffer(f)
          return null
        }
        return { t, f }
      }
      let r = G.gHalf ? make(true) : null
      if (!r) {
        G.gHalf = false
        r = make(false)
      }
      G.gTex = r ? r.t : null
      G.gFbo = r ? r.f : null
      G.gW = gw
      G.gH = gh
    }

    let beads: Beads | null = null
    let beadKey = ''
    let data = new Float32Array(0)
    const ramp = new Float32Array(256 * 3)
    let rampKey = ''
    let time = 0
    let spin = 0
    let frameNo = 0
    let grainUrl = ''
    let grainShown = false
    let touchKey = ''

    let raf = 0
    let lastTick = 0
    let lastDraw = 0
    const gaps = new Float64Array(9)
    let gapN = 0
    const sortBuf = new Float64Array(9)
    let divisor = 1
    const median = (src: Float64Array, n: number) => {
      const m = Math.min(n, src.length)
      if (m === 0) return 16.7
      for (let i = 0; i < m; i++) sortBuf[i] = src[i]
      const view = sortBuf.subarray(0, m)
      view.sort()
      return view[m >> 1]
    }
    const drawGaps = new Float64Array(9)
    let drawGapN = 0
    let slowSince = 0
    let goodSince = 0
    let probeAt = 0
    let probeBase = 0
    let banUntil = 0
    let climbAfter = 0
    let drawnFrames = 0
    const ladder = (now: number, target: number) => {
      drawnFrames++
      if (drawnFrames < 30 || drawGapN < 9) return
      const med = median(drawGaps, drawGapN)
      const t = Math.min(target, 33.4)
      if (probeAt > 0) {
        if (now - probeAt > 1500) {
          if (med > probeBase * 0.87) {
            quality = Math.min(1, quality + 0.1)
            sizeDirty = true
            banUntil = now + 30000
          } else climbAfter = now + 60000
          probeAt = 0
        }
        return
      }
      const pressed = target > 21 && target < 34
      if (med > t * 1.3 || pressed) {
        goodSince = 0
        if (!slowSince) slowSince = now
        if (now - slowSince > 500 && quality > QUALITY_FLOOR + 1e-3 && now > banUntil) {
          probeBase = med
          probeAt = now
          quality = Math.max(QUALITY_FLOOR, quality - 0.1)
          sizeDirty = true
          slowSince = 0
        }
      } else {
        slowSince = 0
        if (med < t * 1.08 && quality < 1 - 1e-3 && now > climbAfter) {
          if (!goodSince) goodSince = now
          if (now - goodSince > 4000) {
            quality = Math.min(1, quality + 0.1)
            sizeDirty = true
            goodSince = 0
          }
        } else goodSince = 0
      }
    }

    const running = () => onScreen && tabVisible
    const tick = (now: number) => {
      raf = 0
      if (!running()) {
        lastTick = 0
        lastDraw = 0
        return
      }
      if (lastTick > 0) gaps[gapN++ % 9] = now - lastTick
      lastTick = now
      const cadence = Math.max(4, median(gaps, gapN))
      const x = 16.7 / cadence + 0.25
      if (x < divisor - 0.1 || x >= divisor + 1.1) divisor = Math.max(1, Math.floor(x))
      if (lastDraw > 0 && now - lastDraw < (divisor - 0.5) * cadence) {
        raf = requestAnimationFrame(tick)
        return
      }
      const dt = lastDraw > 0 ? Math.min(0.1, (now - lastDraw) / 1000) : 1 / 60
      if (lastDraw > 0) {
        drawGaps[drawGapN++ % 9] = now - lastDraw
        ladder(now, divisor * cadence)
      }
      lastDraw = now
      const busy = draw(dt)
      if (busy) raf = requestAnimationFrame(tick)
      else {
        lastDraw = 0
        lastTick = 0
      }
    }
    function wake() {
      if (!raf && running()) raf = requestAnimationFrame(tick)
    }
    wakeRef.current = wake

    const draw = (dt: number): boolean => {
      const L = liveRef.current
      const g = gl
      const G = gpu
      if (!L || !g || !G || g.isContextLost() || w < 2 || h < 2) return false
      const adv = L.adv
      const pl = L.place
      frameNo++

      if (ptr.moved || scrolled || !rect || frameNo % 30 === 0) {
        readRect()
        scrolled = false
      }
      if (sizeDirty) {
        sizeDirty = false
        const dpr = Math.min(2, window.devicePixelRatio || 1)
        let s = dpr * clamp(shown, 1, 2) * quality
        if (w * h * s * s > MAX_PIXELS) s = Math.sqrt(MAX_PIXELS / (w * h))
        const bw = Math.max(1, Math.round(w * s))
        const bh = Math.max(1, Math.round(h * s))
        if (canvas.width !== bw) canvas.width = bw
        if (canvas.height !== bh) canvas.height = bh
        if (backCanvas) {
          if (backCanvas.width !== bw) backCanvas.width = bw
          if (backCanvas.height !== bh) backCanvas.height = bh
        }
      }
      if (ptr.moved && rect && rect.width > 0 && rect.height > 0) {
        ptr.u = (ptr.cx - rect.left) / rect.width
        ptr.v = (ptr.cy - rect.top) / rect.height
        ptr.moved = false
        if (firstOver) {
          ep.u = ptr.u
          ep.v = ptr.v
          firstOver = false
        }
      }

      if (!reduced) time += (dt * Math.max(0, L.speed)) / 50

      const hk = Math.max(0, adv.hover) / 50
      const ease = 1 - Math.exp(-dt / 0.045)
      const fade = 1 - Math.exp(-dt / 0.13)
      ep.u += (ptr.u - ep.u) * ease
      ep.v += (ptr.v - ep.v) * ease
      ep.o += ((ptr.over ? 1 : 0) - ep.o) * fade
      ep.d += ((ptr.down ? 1 : 0) - ep.d) * fade
      if (Math.abs(ep.u - ptr.u) < 1e-4) ep.u = ptr.u
      if (Math.abs(ep.v - ptr.v) < 1e-4) ep.v = ptr.v
      if (Math.abs(ep.o - (ptr.over ? 1 : 0)) < 2e-3) ep.o = ptr.over ? 1 : 0
      if (Math.abs(ep.d - (ptr.down ? 1 : 0)) < 2e-3) ep.d = ptr.down ? 1 : 0
      if (!reduced) spin += ((dt * Math.max(0, L.speed)) / 50) * (1 - 0.5 * Math.min(1, ep.o * hk))

      const n = clamp(Math.round(L.count), 200, 1500)
      const seed = Math.round(adv.seed)
      const innerShare = clamp(adv.innerShare, 0, 100) / 100
      const innerR = clamp(adv.innerRadius, 50, 100) / 100
      const dropShare = clamp(adv.droplets, 0, 200) / 100
      const bk = `${n}|${seed}|${innerShare}|${innerR}|${dropShare}`
      if (!beads || bk !== beadKey) {
        beads = makeBeads(n, seed, innerShare, innerR, dropShare)
        beadKey = bk
      }
      const B = beads
      const N = B.n

      const shadow = parseColor(adv.shadowColor, [12, 30, 58])
      const deep = parseColor(L.deepColor, [18, 56, 110])
      const cobalt = parseColor(adv.cobaltColor, [40, 88, 150])
      const mid = parseColor(adv.midColor, [80, 135, 170])
      const pale = parseColor(adv.paleColor, [125, 170, 190])
      const light = parseColor(L.lightColor, [188, 216, 220])
      const violet = parseColor(adv.violetColor, [168, 172, 232])
      const teal = parseColor(adv.tealColor, [63, 192, 176])
      const dust = parseColor(adv.dustColor, [42, 63, 176])
      const inner = parseColor(adv.innerColor, [26, 42, 128])
      const rk = `${adv.shadowColor}|${L.deepColor}|${adv.cobaltColor}|${adv.midColor}|${adv.paleColor}|${L.lightColor}`
      if (rk !== rampKey) {
        rampKey = rk
        const top: RGB = [
          light[0] + (255 - light[0]) * 0.45,
          light[1] + (255 - light[1]) * 0.45,
          light[2] + (255 - light[2]) * 0.45,
        ]
        buildRamp(
          [
            [0, shadow],
            [0.22, deep],
            [0.42, cobalt],
            [0.62, mid],
            [0.8, pale],
            [0.92, light],
            [1, top],
          ],
          ramp,
        )
      }

      const S = Math.min(h, w / REF_ASPECT)
      const cx = w / 2 + ((adv.centerX - 50) / 100) * S * REF_ASPECT + (pl.x / 100) * w
      const cy = h / 2 + ((adv.centerY - 50) / 100) * S + (pl.y / 100) * h
      const R0 = ((clamp(L.scale, 10, 150) / 100) * S) / 2
      const R = R0 * (1 - (adv.breath / 1000) * Math.cos((TAU * time * 1000) / Math.max(100, adv.breathMs)))
      const D = Math.max(1.5, adv.camDist / 10)
      const ks = D / Math.sqrt(D * D - 1)
      const roll = clamp(pl.angle, -180, 180) * DEG
      const cr = Math.cos(roll)
      const srl = Math.sin(roll)

      const dragK = clamp(L.dragSens, 0, 100) / 50 / Math.max(1, R)
      const toLayout = 1 / Math.max(0.05, shown)
      const ddx = (drag.dx * cr + drag.dy * srl) * toLayout
      const ddy = (-drag.dx * srl + drag.dy * cr) * toLayout
      let coasting = false
      if (drag.on) {
        drag.yaw += ddx * dragK
        drag.pitch += ddy * dragK
        if (histN >= 16) {
          hist.copyWithin(0, 3)
          histN = 15
        }
        hist[histN * 3] = performance.now()
        hist[histN * 3 + 1] = drag.dx
        hist[histN * 3 + 2] = drag.dy
        histN++
      } else if (Math.abs(drag.vx) + Math.abs(drag.vy) > 2) {
        const vx = (drag.vx * cr + drag.vy * srl) * toLayout
        const vy = (-drag.vx * srl + drag.vy * cr) * toLayout
        drag.yaw += vx * dt * dragK
        drag.pitch += vy * dt * dragK
        const decay = Math.exp(-dt / 0.6)
        drag.vx *= decay
        drag.vy *= decay
        coasting = true
      } else {
        drag.vx = 0
        drag.vy = 0
      }
      drag.dx = 0
      drag.dy = 0
      drag.pitch = clamp(drag.pitch, -70 * DEG, 70 * DEG)

      const pdx = (ep.u * w - cx) / Math.max(1, R)
      const pdy = (ep.v * h - cy) / Math.max(1, R)
      const pxN = pdx * cr + pdy * srl
      const pyN = pdx * srl - pdy * cr
      const pow = ep.o * hk
      const yaw = clamp(pxN, -1, 1) * 22 * DEG * pow
      const tiltA =
        adv.axisTilt * DEG - clamp(pyN, -1, 1) * 22 * DEG * pow + drag.pitch - clamp(pl.tilt, -90, 90) * DEG
      const theta = adv.startAngle * DEG + (TAU * spin * 1000) / Math.max(500, adv.spinMs) + yaw + drag.yaw
      const ct = Math.cos(theta)
      const st = Math.sin(theta)
      const ca = Math.cos(tiltA)
      const sa = Math.sin(tiltA)

      const a0 = adv.axisTilt * DEG
      const th0 = adv.startAngle * DEG
      const my = M0[1] * Math.cos(a0) + M0[2] * Math.sin(a0)
      const mz1 = -M0[1] * Math.sin(a0) + M0[2] * Math.cos(a0)
      const mx = M0[0] * Math.cos(th0) - mz1 * Math.sin(th0)
      const mz = M0[0] * Math.sin(th0) + mz1 * Math.cos(th0)

      const side = L.openSide
      const ux = side === 'left' ? -1 : side === 'top' || side === 'bottom' ? 0 : 1
      const uy = side === 'top' ? 1 : side === 'bottom' ? -1 : 0
      const vertical = uy !== 0
      const pu = clamp(pxN, -1, 1) * ux + clamp(pyN, -1, 1) * uy
      const shift = (clamp(L.dissolve, 0, 100) - 50) / 50
      const start = adv.dissolveStart / 100 - shift * 0.6 - 0.2 * pow * Math.max(0, pu)
      const amt = clamp(L.dissolve / 10, 0, 1)
      const tiltD = adv.dissolveTilt / 100
      const fwdD = clamp(adv.dissolveDepth, 0, 200) / 100
      const normD = 1 / Math.sqrt(1 + tiltD * tiltD + fwdD * fwdD)
      const dn = adv.dissolveNoise / 100
      const shrink = clamp(adv.shrink / 100, 0, 1)
      const push = adv.push / 100
      const drift = adv.drift / 100
      const wd = TAU / DRIFT_PERIOD
      const base = 0.5 * B.s * (adv.beadSize / 100)
      const jit = adv.sizeJitter / 100
      const limbK = clamp(adv.limbSize / 100, 0.1, 1)
      const ambient = adv.ambient / 100
      const lightK = adv.light / 100
      const swirlK = adv.swirl / 100
      const swirlW = Math.max(0.02, adv.swirlWidth / 100)
      const cj = adv.colorJitter / 100
      const tealShare = adv.tealShare / 100
      const hiK = clamp(adv.highlight / 100, 0, 1)
      const glowK = clamp(adv.glow / 100, 0, 1)
      const glowScale = 1 + Math.max(0, adv.glowSize) / 100
      const blurK = (Math.max(0, adv.depthBlur) / 100) * 0.03 * R
      const press = 1 + ep.d * hk * 0.8
      const rr0 = (hasInnerRef.current ? 0.54 : 0.4) * (1 + 0.35 * ep.d)
      const rrInv = 1 / (rr0 * rr0)
      const repK = (hasInnerRef.current ? 0.54 : 0.35) * pow * (1 + 0.6 * ep.d)
      const margin = Math.max(glowScale, 1.2)

      const X = B.X
      const Y = B.Y
      const Z = B.Z
      const zA = B.zA
      const rec = B.rec
      for (let i = 0; i < N; i++) {
        const kind = B.kind[i]
        const LR = B.lr[i]
        const x1 = X[i] * ct + Z[i] * st
        const z1 = -X[i] * st + Z[i] * ct
        const nx = x1
        const ny = Y[i] * ca - z1 * sa
        const nz = Y[i] * sa + z1 * ca
        const f = D / (D - nz * LR)
        const sx = (nx * LR * f) / ks
        const sy = (ny * LR * f) / ks
        const front = smooth(-0.15, 0.15, nz)

        const su = sx * ux + sy * uy
        const sv = vertical ? sx : sy
        let d = smooth(start, 1, (su + tiltD * sv + fwdD * nz) * normD + (B.r2[i] - 0.5) * 2 * dn) * amt
        d *= BACK_DISSOLVE + (1 - BACK_DISSOLVE) * front

        let hx = 0
        let hy = 0
        let ring = 0
        let lift = 0
        if (pow > 0.001 && nz > -0.15) {
          const ex = sx - pxN
          const ey = sy - pyN
          const hv = Math.exp(-(ex * ex + ey * ey) * rrInv) * front
          const loc = hv * pow * 0.32 * (0.6 + 0.4 * B.r3[i])
          if (loc > d) d = loc
          const sp = (repK * hv * (0.8 + 0.4 * B.r3[i])) / rr0
          hx = ex * sp
          hy = ey * sp
          ring = Math.min(1, hv * (1 - hv) * 4 * Math.min(1, pow))
          lift = hv * pow * 0.1
        }
        if (d > 1) d = 1

        const pk = (kind === DROP ? push * d * (0.3 + 1.7 * B.r3[i]) : push * d * (0.5 + B.r3[i])) * press + lift
        const k = (1 + pk) * LR
        const qx = nx * k
        const qy = ny * k
        const qz = nz * k
        const f2 = D / Math.max(0.2, D - qz)
        const dr = drift * d * (kind === DROP ? 1.6 : 1)
        const ox = dr * Math.sin(wd * time + B.p1[i])
        const oy = dr * Math.cos(wd * time + B.p2[i])
        const rx = (qx * f2) / ks + ox + hx
        const ry = -((qy * f2) / ks + oy + hy)
        const px = cx + (rx * cr - ry * srl) * R
        const py = cy + (rx * srl + ry * cr) * R
        zA[i] = qz

        let sr: number
        if (kind === DROP) {
          sr = base * 0.2 * (0.35 + 0.9 * B.r1[i] * B.r1[i]) * R * (f2 / ks) * smooth(0.18, 0.7, d)
        } else {
          const limb = limbK + (1 - limbK) * Math.abs(nz)
          const gone = smooth(0.15 + 0.6 * B.r6[i], 0.3 + 0.6 * B.r6[i], d)
          sr = base * (1 + jit * (B.r1[i] * 2 - 1)) * R * (f2 / ks) * limb * (1 - shrink * d) * (1 - gone)
        }
        if (ring > 0) sr *= 1 + 0.3 * ring
        const o = i * FLOATS
        const ext = sr * margin
        if (sr < 0.35 || px + ext < 0 || px - ext > w || py + ext < 0 || py - ext > h) {
          rec[o + 2] = 0
          continue
        }

        const lam = Math.max(0, nx * LX + ny * LY + nz * LZ)
        let cR: number
        let cG: number
        let cB: number
        if (kind === DROP) {
          const t = 0.35 + 0.65 * lam
          cR = dust[0] * t + cobalt[0] * (1 - t) * 0.6
          cG = dust[1] * t + cobalt[1] * (1 - t) * 0.6
          cB = dust[2] * t + cobalt[2] * (1 - t) * 0.6
          const dim = 0.45 + 0.55 * front
          cR *= dim
          cG *= dim
          cB *= dim
        } else {
          const bd = X[i] * mx + Y[i] * my + Z[i] * mz
          const bw = swirlW * (0.75 + 0.5 * B.r6[i])
          const band = Math.exp(-(bd * bd) / (bw * bw))
          let tb = ambient + lightK * field(LIGHT_FIELD, nx, ny) + swirlK * band + (B.r4[i] - 0.5) * cj
          if (kind === INNER) tb = tb * 0.75 + 0.06
          const li = Math.round(clamp(tb, 0, 1) * 255) * 3
          cR = ramp[li]
          cG = ramp[li + 1]
          cB = ramp[li + 2]
          const vk = field(VIOLET_FIELD, nx, ny) * (kind === INNER ? 0.4 : 1)
          cR += (violet[0] - cR) * vk
          cG += (violet[1] - cG) * vk
          cB += (violet[2] - cB) * vk
          if (B.r5[i] < tealShare) {
            cR += (teal[0] - cR) * 0.4
            cG += (teal[1] - cG) * 0.4
            cB += (teal[2] - cB) * 0.4
          }
          const dk = Math.min(1, d * 1.2) * 0.55
          cR += (dust[0] - cR) * dk
          cG += (dust[1] - cG) * dk
          cB += (dust[2] - cB) * dk
          const sk = Math.max(0, d - 0.5) * 1.4 * 0.35
          cR += (shadow[0] - cR) * sk
          cG += (shadow[1] - cG) * sk
          cB += (shadow[2] - cB) * sk
          const tk = B.r5[i] < 0.2 ? 0.6 : 0.1
          const bl = 0.8 - 0.3 * B.r4[i]
          const bR = (inner[0] + (teal[0] - inner[0]) * tk) * bl
          const bG = (inner[1] + (teal[1] - inner[1]) * tk) * bl
          const bB = (inner[2] + (teal[2] - inner[2]) * tk) * bl
          cR = bR + (cR - bR) * front
          cG = bG + (cG - bG) * front
          cB = bB + (cB - bB) * front
        }
        if (ring > 0) {
          const rb = ring * 0.5
          cR += (light[0] - cR) * rb
          cG += (light[1] - cG) * rb
          cB += (light[2] - cB) * rb
        }
        const lum = (0.2126 * cR + 0.7152 * cG + 0.0722 * cB) / 255
        rec[o] = px
        rec[o + 1] = py
        rec[o + 2] = sr
        rec[o + 3] = blurK * Math.max(0, -qz - 0.1)
        rec[o + 4] = cR / 255
        rec[o + 5] = cG / 255
        rec[o + 6] = cB / 255
        rec[o + 7] = glowK * (0.1 + 0.9 * lum * lum) * (1 - 0.6 * d) * (0.35 + 0.65 * front) + glowK * ring * 0.9
        rec[o + 8] = hiK * (0.5 + 0.5 * front) * (1 + 0.6 * ring)
        rec[o + 9] = kind
        rec[o + 10] = front
        rec[o + 11] = 0
      }

      const order = B.order
      for (let a = 1; a < N; a++) {
        const v = order[a]
        const z = zA[v]
        let b = a - 1
        while (b >= 0 && zA[order[b]] > z) {
          order[b + 1] = order[b]
          b--
        }
        order[b + 1] = v
      }
      const rows = Math.max(1, Math.ceil(N / PER_ROW))
      if (data.length < rows * TEX_W * 4) data = new Float32Array(rows * TEX_W * 4)
      let m = 0
      let split = 0
      let x0 = w
      let y0 = h
      let x1b = 0
      let y1b = 0
      for (let a = 0; a < N; a++) {
        const idx = order[a]
        const o = idx * FLOATS
        const sr = rec[o + 2]
        if (sr <= 0) continue
        if (zA[idx] <= 0) split = m + 1
        const q = m * FLOATS
        for (let c = 0; c < FLOATS; c++) data[q + c] = rec[o + c]
        const e = sr * glowScale + 2
        if (rec[o] - e < x0) x0 = rec[o] - e
        if (rec[o] + e > x1b) x1b = rec[o] + e
        if (rec[o + 1] - e < y0) y0 = rec[o + 1] - e
        if (rec[o + 1] + e > y1b) y1b = rec[o + 1] + e
        m++
      }

      if (grainEl) {
        const ga = clamp(adv.grain / 100, 0, 1) * 0.22
        if (ga > 0) {
          if (!grainUrl) grainUrl = noiseTile()
          if (!grainShown) {
            grainEl.style.backgroundImage = `url(${grainUrl})`
            grainEl.style.display = 'block'
            grainShown = true
          }
          grainEl.style.opacity = String(ga)
          grainEl.style.transform = `translate(${-((frameNo * 37) % 128)}px, ${-((frameNo * 61) % 128)}px)`
        } else if (grainShown) {
          grainEl.style.display = 'none'
          grainShown = false
        }
      }
      if (touch) {
        const tr = R * 1.08
        const tk = L.dragSens > 0 ? `${Math.round(cx - tr)}|${Math.round(cy - tr)}|${Math.round(tr * 2)}` : 'off'
        if (tk !== touchKey) {
          touchKey = tk
          if (tk === 'off') touch.style.display = 'none'
          else {
            touch.style.display = 'block'
            touch.style.width = touch.style.height = `${Math.round(tr * 2)}px`
            touch.style.transform = `translate(${Math.round(cx - tr)}px, ${Math.round(cy - tr)}px)`
          }
        }
      }

      const bw = canvas.width
      const bh = canvas.height
      const pxs = bw / w
      g.bindVertexArray(G.vao)
      ensureData(g, G, rows)
      g.activeTexture(g.TEXTURE0)
      g.bindTexture(g.TEXTURE_2D, G.data)
      const used = Math.max(1, Math.ceil((m * 3) / TEX_W))
      if (m > 0) g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, TEX_W, used, g.RGBA, g.FLOAT, data, 0)
      g.disable(g.DEPTH_TEST)
      g.enable(g.BLEND)

      const doGlow = glowK > 0 && m > 0
      if (doGlow) {
        const gw = Math.max(1, Math.min(1024, Math.round(w * GLOW_RES)))
        const gh = Math.max(1, Math.round((h * gw) / w))
        ensureGlow(g, G, gw, gh)
      }
      const glowReady = doGlow && !!G.gFbo
      if (glowReady) {
        g.bindFramebuffer(g.FRAMEBUFFER, G.gFbo)
        g.viewport(0, 0, G.gW, G.gH)
        g.disable(g.SCISSOR_TEST)
        g.clearColor(0, 0, 0, 0)
        g.clear(g.COLOR_BUFFER_BIT)
        g.blendFunc(g.ONE, g.ONE)
        g.useProgram(G.glow.p)
        u2(g, G.glow, 'uView', w, h)
        u1(g, G.glow, 'uGlow', glowScale)
        u1(g, G.glow, 'uPx', G.gW / w)
        g.drawArrays(g.TRIANGLES, 0, m * 6)
        g.bindFramebuffer(g.FRAMEBUFFER, null)
      }

      g.viewport(0, 0, bw, bh)
      g.disable(g.SCISSOR_TEST)
      g.clearColor(0, 0, 0, 0)
      g.clear(g.COLOR_BUFFER_BIT)
      const splitPasses = hasInnerRef.current && backCtx !== null
      if (m > 0) {
        if (glowReady) {
          const sx0 = Math.max(0, Math.floor(x0 * pxs))
          const sy0 = Math.max(0, Math.floor((h - y1b) * pxs))
          const sx1 = Math.min(bw, Math.ceil(x1b * pxs))
          const sy1 = Math.min(bh, Math.ceil((h - y0) * pxs))
          g.activeTexture(g.TEXTURE2)
          g.bindTexture(g.TEXTURE_2D, G.gTex)
          if (sx1 > sx0 && sy1 > sy0) {
            g.enable(g.SCISSOR_TEST)
            g.scissor(sx0, sy0, sx1 - sx0, sy1 - sy0)
            g.disable(g.BLEND)
            g.useProgram(G.comp.p)
            u1(g, G.comp, 'uK', 1)
            g.drawArrays(g.TRIANGLES, 0, 3)
            g.enable(g.BLEND)
            g.disable(g.SCISSOR_TEST)
          }
        }
        g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA)
        g.useProgram(G.bead.p)
        u2(g, G.bead, 'uView', w, h)
        u1(g, G.bead, 'uGlow', 0)
        u1(g, G.bead, 'uPx', pxs)
        u2(g, G.bead, 'uBuf', bw, bh)
        u1(g, G.bead, 'uBloom', glowReady ? BLOOM_OVER : 0)
        u2(g, G.bead, 'uLight', BEAD_LIGHT_X * cr - BEAD_LIGHT_Y * srl, BEAD_LIGHT_X * srl + BEAD_LIGHT_Y * cr)

        if (splitPasses) {
          // Pass A: back-wall beads (z <= 0) + bloom copied behind the inner slot
          if (split > 0) {
            g.drawArrays(g.TRIANGLES, 0, split * 6)
          }
          backCtx.globalCompositeOperation = 'copy'
          backCtx.drawImage(canvas, 0, 0)

          // Pass B: front-wall beads (z > 0) rendered in front of the inner slot
          g.clear(g.COLOR_BUFFER_BIT)
          const frontCount = m - split
          if (frontCount > 0) {
            g.drawArrays(g.TRIANGLES, split * 6, frontCount * 6)
          }
        } else {
          g.drawArrays(g.TRIANGLES, 0, m * 6)
        }
      } else if (splitPasses) {
        backCtx.clearRect(0, 0, bw, bh)
      }

      const easing =
        ep.u !== ptr.u ||
        ep.v !== ptr.v ||
        ep.o !== (ptr.over ? 1 : 0) ||
        ep.d !== (ptr.down ? 1 : 0)
      return (!reduced && L.speed > 0) || drag.on || coasting || easing || sizeDirty
    }

    wake()
    return () => {
      cancelAnimationFrame(raf)
      raf = 0
      ro.disconnect()
      io?.disconnect()
      mq?.removeEventListener?.('change', onMq)
      document.removeEventListener('visibilitychange', onVis)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerenter', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointerdown', onDown)
      root.removeEventListener('lostpointercapture', endDrag)
      root.removeEventListener('dragstart', noSelect)
      root.removeEventListener('selectstart', noSelect)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('scroll', onScroll, { capture: true })
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      wakeRef.current = () => {}
    }
  }, [])

  const vig = clamp(adv.vignette / 100, 0, 1)
  return (
    <div
      ref={rootRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        aspectRatio: `${REF_W} / ${REF_H}`,
        ...style,
        overflow: 'hidden',
        background,
        touchAction: 'pan-y',
        cursor: dragSens > 0 ? 'grab' : undefined,
        userSelect: 'none',
        WebkitUserSelect: 'none',
      }}
    >
      <canvas
        ref={backCanvasRef}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          height: '100%',
          display: hasInnerSlot ? 'block' : 'none',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
      {children && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            display: 'grid',
            placeItems: 'center',
            pointerEvents: 'none',
          }}
        >
          {children}
        </div>
      )}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          zIndex: 3,
          pointerEvents: 'none',
        }}
      />
      <div
        ref={touchRef}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 0,
          height: 0,
          borderRadius: '50%',
          touchAction: 'none',
        }}
      />
      {vig > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: `radial-gradient(circle farthest-corner at 50% 50%, rgba(0,0,0,0) 35%, rgba(0,0,0,${vig}) 100%)`,
          }}
        />
      )}
      <div
        ref={grainRef}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          right: -128,
          bottom: -128,
          display: 'none',
          pointerEvents: 'none',
          backgroundRepeat: 'repeat',
          willChange: 'transform',
        }}
      />
    </div>
  )
}

const PRESET_PROPS: PearlSpumeProps = {
  lightColor: '#5A56FF',
  deepColor: '#9D00FF',
  count: 1500,
  dissolve: 45,
  scale: 60,
  placement: { x: 0, y: 0, angle: 0, tilt: 0 },
  hover: 100,
  dragSens: 89,
  speed: 100,
  advanced: {
    grain: 0,
    vignette: 0,
    spinMs: 23800,
    axisTilt: -45,
    startAngle: 172,
    centerX: 50,
    centerY: 50,
    beadSize: 91,
    sizeJitter: 6,
    limbSize: 70,
    camDist: 50,
    breath: 15,
    breathMs: 6000,
    innerShare: 25,
    innerRadius: 88,
    droplets: 90,
    dissolveStart: 15,
    dissolveTilt: 25,
    dissolveDepth: 30,
    dissolveNoise: 20,
    shrink: 85,
    push: 10,
    drift: 10,
    ambient: 18,
    light: 38,
    swirl: 50,
    swirlWidth: 22,
    colorJitter: 14,
    highlight: 60,
    glow: 45,
    glowSize: 60,
    depthBlur: 50,
    tealShare: 3,
    shadowColor: '#152339',
    cobaltColor: '#2F4FE0',
    midColor: '#5B93D6',
    paleColor: '#9CC8E8',
    violetColor: '#C9C4F0',
    tealColor: '#3FC0B0',
    dustColor: '#2A3FB0',
    innerColor: '#1A2A80',
    seed: 7,
  },
}

export function PearlSpume(props: PearlSpumeProps) {
  return <PearlSpumeBase {...PRESET_PROPS} {...props} />
}
