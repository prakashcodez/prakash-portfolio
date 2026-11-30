import * as React from 'react'
import { useEffect, useRef, useState } from 'react'

export interface PaddleWheelImageItem {
  image: string
  offsetY?: number
}

export type PaddleWheelImageInput = string | PaddleWheelImageItem

export interface AppIconPaddleWheelAdvanced {
  spinDeg?: number
  startAngle?: number
  perspective?: number
  eyeLevel?: number
  tilt?: number
  offsetX?: number
  offsetY?: number
  cornerRadius?: number
  rimColor?: string
  plateColor?: string
  ambient?: number
  light?: number
  depthShade?: number
  highlight?: number
  falloff?: number
  hideAfter?: number
  fadeSpan?: number
  leanDeg?: number
  hoverBoost?: number
  pressBoost?: number
  hoverEase?: number
  dragCoast?: number
  grain?: number
  vignette?: number
  hover?: number
  faceFront?: number
  waveAmp?: number
}

export interface AppIconPaddleWheelProps {
  images?: PaddleWheelImageInput[]
  background?: string
  dragSensitivity?: number
  speed?: number
  size?: number
  ringRadius?: number
  gap?: number
  count?: number
  thickness?: number
  cornerRadius?: number
  hover?: number
  direction?: 'left' | 'right'
  imageFit?: 'contain' | 'cover'
  glow?: number
  className?: string
  style?: React.CSSProperties
  advanced?: AppIconPaddleWheelAdvanced
}

const ADVANCED_DEFAULTS = {
  spinDeg: 14,
  startAngle: 0,
  perspective: 1800,
  eyeLevel: 0,
  tilt: 0,
  offsetX: 0,
  offsetY: 0,
  cornerRadius: 22,
  rimColor: '#A6B2C4',
  plateColor: '#1C1F24',
  ambient: 88,
  light: 12,
  depthShade: 10,
  highlight: 18,
  falloff: 8,
  hideAfter: 96,
  fadeSpan: 14,
  leanDeg: 8,
  hoverBoost: 40,
  pressBoost: 150,
  hoverEase: 250,
  dragCoast: 400,
  grain: 0,
  vignette: 0,
  hover: 50,
  faceFront: 8,
  waveAmp: 12,
}

type ResolvedAdvanced = typeof ADVANCED_DEFAULTS

const S = 512
type Ctx = CanvasRenderingContext2D

function lin(c: Ctx, x0: number, y0: number, x1: number, y1: number, stops: [number, string][]) {
  const g = c.createLinearGradient(x0 * S, y0 * S, x1 * S, y1 * S)
  stops.forEach(([o, col]) => g.addColorStop(o, col))
  return g
}

function rad(
  c: Ctx,
  x0: number,
  y0: number,
  r0: number,
  x1: number,
  y1: number,
  r1: number,
  stops: [number, string][],
) {
  const g = c.createRadialGradient(x0 * S, y0 * S, r0 * S, x1 * S, y1 * S, r1 * S)
  stops.forEach(([o, col]) => g.addColorStop(o, col))
  return g
}

function fillBg(c: Ctx, top: string, bottom: string) {
  c.fillStyle = lin(c, 0, 0, 0, 1, [
    [0, top],
    [1, bottom],
  ])
  c.fillRect(0, 0, S, S)
}

function disc(c: Ctx, x: number, y: number, r: number, fill: string | CanvasGradient) {
  c.beginPath()
  c.arc(x * S, y * S, r * S, 0, Math.PI * 2)
  c.fillStyle = fill
  c.fill()
}

function ring(c: Ctx, x: number, y: number, r: number, w: number, color: string, a0 = 0, a1 = Math.PI * 2) {
  c.beginPath()
  c.arc(x * S, y * S, r * S, a0, a1)
  c.strokeStyle = color
  c.lineWidth = w * S
  c.lineCap = 'round'
  c.stroke()
}

function drawMonogramTile(
  c: Ctx,
  top: string,
  bottom: string,
  border: string,
  text: string,
  textColor: string,
) {
  fillBg(c, top, bottom)
  c.strokeStyle = border
  c.lineWidth = 0.05 * S
  c.strokeRect(0.11 * S, 0.11 * S, 0.78 * S, 0.78 * S)
  c.fillStyle = textColor
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = `800 ${0.42 * S}px "Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif`
  c.fillText(text, 0.5 * S, 0.52 * S)
}

/** Crisp studio-rendered toolkit tiles used until custom icon assets are provided */
const TOOLKIT_DESIGNS: Record<string, { rim: string; draw: (c: Ctx) => void }> = {
  afterEffects: {
    rim: '#36327C',
    draw: (c) => drawMonogramTile(c, '#0B084D', '#000038', 'rgba(153, 153, 255, 0.22)', 'Ae', '#9999FF'),
  },
  premierePro: {
    rim: '#4A2B7A',
    draw: (c) => drawMonogramTile(c, '#12084A', '#04002E', 'rgba(234, 119, 255, 0.22)', 'Pr', '#EA77FF'),
  },
  resolve: {
    rim: '#3B465C',
    draw: (c) => {
      fillBg(c, '#222836', '#0E121B')
      disc(c, 0.5, 0.34, 0.14, rad(c, 0.48, 0.32, 0.02, 0.5, 0.34, 0.14, [[0, '#72E6FF'], [1, '#1D74F5']]))
      disc(c, 0.35, 0.62, 0.14, rad(c, 0.34, 0.6, 0.02, 0.35, 0.62, 0.14, [[0, '#FFE478'], [1, '#F97316']]))
      disc(c, 0.65, 0.62, 0.14, rad(c, 0.64, 0.6, 0.02, 0.65, 0.62, 0.14, [[0, '#FF8AA8'], [1, '#E11D48']]))
      disc(c, 0.5, 0.52, 0.065, '#FFFFFF')
    },
  },
  blender: {
    rim: '#C8CEDB',
    draw: (c) => {
      fillBg(c, '#FFFFFF', '#EDF2F9')
      ring(c, 0.52, 0.56, 0.22, 0.095, '#F97316')
      disc(c, 0.52, 0.56, 0.1, rad(c, 0.49, 0.53, 0.02, 0.52, 0.56, 0.1, [[0, '#60A5FA'], [1, '#2563EB']]))
      c.strokeStyle = '#F97316'
      c.lineWidth = 0.09 * S
      c.lineCap = 'round'
      c.beginPath()
      c.moveTo(0.24 * S, 0.46 * S)
      c.lineTo(0.5 * S, 0.36 * S)
      c.moveTo(0.36 * S, 0.25 * S)
      c.lineTo(0.56 * S, 0.38 * S)
      c.stroke()
    },
  },
  photoshop: {
    rim: '#1E5080',
    draw: (c) => drawMonogramTile(c, '#032340', '#00162B', 'rgba(49, 168, 255, 0.24)', 'Ps', '#31A8FF'),
  },
  audition: {
    rim: '#1C5B69',
    draw: (c) => drawMonogramTile(c, '#042736', '#001522', 'rgba(0, 228, 187, 0.24)', 'Au', '#00E4BB'),
  },
  motion: {
    rim: '#5664D2',
    draw: (c) => {
      fillBg(c, '#60A5FA', '#3B5BDB')
      ring(c, 0.5, 0.5, 0.25, 0.055, 'rgba(255,255,255,0.45)')
      disc(c, 0.5, 0.5, 0.14, '#FFFFFF')
      disc(c, 0.68, 0.32, 0.055, '#F0ABFC')
    },
  },
  cosmicCutz: {
    rim: '#3857C2',
    draw: (c) => {
      fillBg(c, '#3B78F2', '#5C4CE4')
      c.save()
      c.translate(0.5 * S, 0.5 * S)
      c.rotate(-0.42)
      c.strokeStyle = 'rgba(255,255,255,0.88)'
      c.lineWidth = 0.05 * S
      c.beginPath()
      c.ellipse(0, 0, 0.34 * S, 0.11 * S, 0, 0, Math.PI * 2)
      c.stroke()
      c.restore()
      disc(c, 0.5, 0.5, 0.16, rad(c, 0.45, 0.44, 0.02, 0.5, 0.5, 0.16, [[0, '#FFFFFF'], [0.65, '#C4B5FD'], [1, '#7C3AED']]))
    },
  },
}

const TOOLKIT_ORDER = [
  'afterEffects',
  'premierePro',
  'resolve',
  'blender',
  'photoshop',
  'audition',
  'motion',
  'cosmicCutz',
] as const

let NOISE: string | null = null
function noiseUrl(): string | null {
  if (NOISE) return NOISE
  if (typeof document === 'undefined') return null
  const cv = document.createElement('canvas')
  cv.width = 128
  cv.height = 128
  const c = cv.getContext('2d')
  if (!c) return null
  const img = c.createImageData(128, 128)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255
    img.data[i] = v
    img.data[i + 1] = v
    img.data[i + 2] = v
    img.data[i + 3] = 255
  }
  c.putImageData(img, 0, 0)
  NOISE = cv.toDataURL('image/png')
  return NOISE
}

const UPLOADS = new Map<
  string,
  { state: 'loading' | 'ok' | 'err'; img: HTMLImageElement; wake: Set<() => void> }
>()

function uploadImage(src: string, wake: () => void) {
  let u = UPLOADS.get(src)
  if (!u) {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    const entry = {
      state: 'loading' as 'loading' | 'ok' | 'err',
      img,
      wake: new Set<() => void>(),
    }
    const done = (s: 'ok' | 'err') => () => {
      entry.state = s
      entry.wake.forEach((f) => f())
      entry.wake.clear()
    }
    img.onload = done('ok')
    img.onerror = done('err')
    img.src = src
    UPLOADS.set(src, entry)
    u = entry
  }
  if (u.state === 'loading') u.wake.add(wake)
  return u
}

function srcOf(v: PaddleWheelImageInput | unknown): string | null {
  if (!v) return null
  if (typeof v === 'string') return v
  if (typeof v === 'object' && 'image' in v) return srcOf((v as { image?: unknown }).image)
  return null
}

function offsetOf(v: PaddleWheelImageInput | unknown): number {
  const raw = typeof v === 'object' && v && 'offsetY' in v ? Number((v as { offsetY?: number }).offsetY) : 0
  return Number.isFinite(raw) ? clamp(raw, -250, 250) : 0
}

const RGB = new Map<string, [number, number, number]>()
let colorCtx: CanvasRenderingContext2D | null = null

function rgbOf(col: string): [number, number, number] {
  const hit = RGB.get(col)
  if (hit) return hit
  const m = /^var\([^,]+,\s*(.+)\)$/.exec(col.trim())
  colorCtx = colorCtx || document.createElement('canvas').getContext('2d')
  let out: [number, number, number] = [0, 0, 0]
  if (colorCtx) {
    colorCtx.fillStyle = '#000'
    colorCtx.fillStyle = m ? m[1] : col
    const f = String(colorCtx.fillStyle)
    if (f[0] === '#') {
      out = [1, 3, 5].map((i) => parseInt(f.slice(i, i + 2), 16) / 255) as [number, number, number]
    } else {
      out = (f.match(/[\d.]+/g) || []).slice(0, 3).map((x) => +x / 255) as [number, number, number]
    }
  }
  RGB.set(col, out)
  return out
}

const mod = (a: number, n: number) => ((a % n) + n) % n
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const wrapDeg = (d: number) => mod(d + 180, 360) - 180

const LX = -0.25
const LZ = 0.968

const POSE = { th: 0, local: 0, y: 0, shade: 0, visible: true }

function finPose(j: number, n: number, angle: number, adv: ResolvedAdvanced, waveAmp = 0) {
  const th = wrapDeg((j * 360) / n + adv.startAngle + angle)
  const a = Math.abs(th)
  const r = (th * Math.PI) / 180
  const cs = Math.cos(r)
  const t = clamp((n - adv.faceFront) / 16, 0, 1)
  const local = -th * (1 - t) + 90 * t
  const ry = ((th + local) * Math.PI) / 180
  let nx = Math.sin(ry)
  let nz = Math.cos(ry)
  if (nz < 0) {
    nx = -nx
    nz = -nz
  }
  const lam = Math.max(0, nx * LX + nz * LZ)
  const bright = adv.ambient / 100 + (adv.light / 100) * lam
  const depth = (adv.depthShade / 100) * (1 - Math.max(0, cs))
  let shade = clamp(1 - bright + depth, 0, 0.95)
  const fade = clamp((adv.hideAfter - a) / Math.max(1, adv.fadeSpan), 0, 1)
  shade = 1 - (1 - shade) * fade
  const wk = Math.min(0.9, (2 * Math.PI * 3) / n)
  POSE.th = th
  POSE.local = local
  POSE.y = waveAmp * Math.sin((th / 360) * n * wk)
  POSE.shade = shade
  POSE.visible = a < adv.hideAfter
  return POSE
}

const CLEAR_CACHE = new Map<string, number>()

function clearRadius(n: number, width: number, thick: number, adv: ResolvedAdvanced, base: number): number {
  const key = [n, width, thick, adv.faceFront, adv.hideAfter, base].join('|')
  const hit = CLEAR_CACHE.get(key)
  if (hit !== undefined) return hit
  const hw = width / 2
  const ht = Math.max(0, thick) / 2
  const t = clamp((n - adv.faceFront) / 16, 0, 1)
  type Box = { cx: number; cz: number; u: [number, number]; v: [number, number] }
  const reach = (b: Box, ax: [number, number]) =>
    hw * Math.abs(b.u[0] * ax[0] + b.u[1] * ax[1]) + ht * Math.abs(b.v[0] * ax[0] + b.v[1] * ax[1])
  const overlap = (a: Box, b: Box) => {
    for (const ax of [a.u, a.v, b.u, b.v]) {
      const d = Math.abs((a.cx - b.cx) * ax[0] + (a.cz - b.cz) * ax[1])
      if (d >= reach(a, ax) + reach(b, ax)) return false
    }
    return true
  }
  const hits = (rTest: number) => {
    for (let ph = 0; ph < 360 / n; ph += 0.5) {
      const boxes: Box[] = []
      for (let j = 0; j < n; j++) {
        const th = wrapDeg((j * 360) / n + ph)
        if (Math.abs(th) >= adv.hideAfter) continue
        const r = (th * Math.PI) / 180
        const ry = ((th + (-th * (1 - t) + 90 * t)) * Math.PI) / 180
        boxes.push({
          cx: rTest * Math.sin(r),
          cz: rTest * Math.cos(r),
          u: [Math.cos(ry), -Math.sin(ry)],
          v: [Math.sin(ry), Math.cos(ry)],
        })
      }
      for (let i = 0; i < boxes.length; i++) {
        for (let k = i + 1; k < boxes.length; k++) {
          if (overlap(boxes[i], boxes[k])) return true
        }
      }
    }
    return false
  }
  let lo = 0
  let hi = Math.max(0, Math.ceil((4000 - base) / 5))
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (hits(base + mid * 5)) lo = mid + 1
    else hi = mid
  }
  const rVal = base + lo * 5
  if (CLEAR_CACHE.size > 256) CLEAR_CACHE.clear()
  CLEAR_CACHE.set(key, rVal)
  return rVal
}

const VS = `
attribute vec4 aPos;
uniform vec4 uPose;
uniform vec4 uRing;
uniform vec4 uView;
uniform float uSide;
uniform float uAsp;
varying vec2 vUV;
varying float vPart;
void main() {
    vec3 q = aPos.xyz * uSide;
    float c = cos(uPose.y), s = sin(uPose.y);
    q = vec3(c * q.x + s * q.z, q.y, -s * q.x + c * q.z);
    q.z += uPose.z;
    c = cos(uPose.x); s = sin(uPose.x);
    q = vec3(c * q.x + s * q.z, q.y + uPose.w, -s * q.x + c * q.z);
    c = cos(uRing.x); s = sin(uRing.x);
    q = vec3(q.x, c * q.y - s * q.z, s * q.y + c * q.z);
    q.xy += uRing.yz;
    float w = (uRing.w - q.z) / uRing.w;
    gl_Position = vec4(2.0 * (uView.z * w + q.x) / uView.x - w, w - 2.0 * (uView.w * w + q.y) / uView.y, -q.z / 20000.0 * w, w);
    vUV = vec2(aPos.x / uAsp, aPos.y);
    vPart = aPos.w;
}`

const FS = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform sampler2D uTex;
uniform vec3 uBase;
uniform vec3 uRim;
uniform float uShade;
uniform float uSide;
uniform float uAsp;
uniform float uRad;
uniform vec2 uGloss;
uniform vec4 uFit;
uniform float uGlow;
varying vec2 vUV;
varying float vPart;
float sdr(vec2 p) {
    vec2 q = abs(p) - (vec2(uSide * uAsp, uSide) * 0.5 - uRad);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRad;
}
float outside(float d) {
    return clamp(0.5 + d / max(1e-4, length(vec2(dFdx(d), dFdy(d)))), 0.0, 1.0);
}
void main() {
    bool back = vPart > 0.5 && vPart < 1.5;
    vec2 p = vec2(vUV.x * uAsp, vUV.y) * uSide;
    float top = outside(sdr(p - vec2(0.0, 1.5)));
    float bot = outside(sdr(p + vec2(0.0, 1.0)));
    vec2 tc = vec2(back ? 0.5 - vUV.x : 0.5 + vUV.x, 0.5 + vUV.y) * uFit.xy + uFit.zw;
    vec2 e = min(tc, 1.0 - tc) / max(fwidth(tc), 1e-5);
    vec4 t = texture2D(uTex, tc, -0.5) * clamp(min(e.x, e.y) + 1.0, 0.0, 1.0);
    vec3 glowTint = vec3(0.42, 0.72, 1.0);
    if (vPart > 1.5) {
        vec3 wallCol = uRim * (1.0 - uShade) + glowTint * (uGlow * 0.28 * (1.0 - uShade));
        gl_FragColor = vec4(wallCol, 1.0);
        return;
    }
    if (gl_FrontFacing != back) discard;
    vec3 col = t.rgb + uBase * (1.0 - t.a);
    col = mix(col, vec3(1.0), 0.2 * bot);
    col = mix(col, vec3(1.0), 0.35 * top);
    float s = vUV.x + 0.5;
    col *= 1.0 - uGloss.x * clamp(1.0 - s / 0.45, 0.0, 1.0);
    float hi = s < 0.9 ? uGloss.y * clamp((s - 0.7) / 0.2, 0.0, 1.0) : mix(uGloss.y, uGloss.y / 2.5, (s - 0.9) / 0.1);
    col = mix(col, vec3(1.0), hi);
    float edgeDist = smoothstep(0.32, 0.5, max(abs(vUV.x), abs(vUV.y)));
    float rimGlow = uGlow * (0.48 * top + 0.24 * bot + 0.26 * edgeDist) * (1.0 - uShade * 0.7);
    col += glowTint * rimGlow;
    gl_FragColor = vec4(col * (1.0 - uShade), 1.0);
}`

const SEG = 32

function tileMesh(r: number, tt: number, asp: number) {
  const pts: number[] = []
  const kx = asp / 2 - r
  const ky = 0.5 - r
  const corners = [
    [kx, ky],
    [-kx, ky],
    [-kx, -ky],
    [kx, -ky],
  ]
  for (let c = 0; c < 4; c++) {
    for (let i = 0; i <= SEG; i++) {
      const a = ((c + i / SEG) * Math.PI) / 2
      pts.push(corners[c][0] + r * Math.cos(a), corners[c][1] + r * Math.sin(a))
    }
  }
  const m = pts.length / 2
  const out: number[] = []
  const v = (i: number, w: number, part: number) => out.push(pts[2 * (i % m)], pts[2 * (i % m) + 1], w, part)
  for (const [w, part] of [
    [tt / 2, 0],
    [-tt / 2, 1],
  ] as const) {
    for (let i = 0; i < m; i++) {
      out.push(0, 0, w, part)
      v(i, w, part)
      v(i + 1, w, part)
    }
  }
  const faces = out.length / 4
  for (let i = 0; i < m; i++) {
    v(i, tt / 2, 2)
    v(i, -tt / 2, 2)
    v(i + 1, tt / 2, 2)
    v(i + 1, tt / 2, 2)
    v(i, -tt / 2, 2)
    v(i + 1, -tt / 2, 2)
  }
  return { data: new Float32Array(out), faces, all: out.length / 4 }
}

type GLState = {
  gl: WebGLRenderingContext
  prog: WebGLProgram
  buf: WebGLBuffer
  u: Record<string, WebGLUniformLocation | null>
  icons: Record<string, WebGLTexture>
  ups: Map<string, WebGLTexture>
  aniso: number
  meshKey: string
  faces: number
  all: number
}

function makeTexture(gState: GLState, src: TexImageSource) {
  const { gl } = gState
  const tex = gl.createTexture()!
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  if (gState.aniso) gl.texParameterf(gl.TEXTURE_2D, 0x84fe, gState.aniso)
  return tex
}

function initGL(canvas: HTMLCanvasElement): GLState | null {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
    preserveDrawingBuffer: false,
  }) as WebGLRenderingContext | null
  if (!gl || !gl.getExtension('OES_standard_derivatives')) return null

  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return s
  }

  const prog = gl.createProgram()!
  const vs = sh(gl.VERTEX_SHADER, VS)
  const fs = sh(gl.FRAGMENT_SHADER, FS)
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null

  gl.useProgram(prog)
  const u: GLState['u'] = {}
  for (const name of [
    'uPose',
    'uRing',
    'uView',
    'uSide',
    'uAsp',
    'uFit',
    'uBase',
    'uRim',
    'uShade',
    'uRad',
    'uGloss',
    'uGlow',
    'uTex',
  ]) {
    u[name] = gl.getUniformLocation(prog, name)
  }

  const buf = gl.createBuffer()!
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  const loc = gl.getAttribLocation(prog, 'aPos')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0)
  gl.enable(gl.DEPTH_TEST)

  const ext = gl.getExtension('EXT_texture_filter_anisotropic')
  const gState: GLState = {
    gl,
    prog,
    buf,
    u,
    icons: {},
    ups: new Map(),
    meshKey: '',
    faces: 0,
    all: 0,
    aniso: ext ? Math.min(4, gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 0,
  }

  const cv = document.createElement('canvas')
  cv.width = S
  cv.height = S
  const c = cv.getContext('2d')
  if (!c) return null
  Object.keys(TOOLKIT_DESIGNS).forEach((k) => {
    c.save()
    c.clearRect(0, 0, S, S)
    TOOLKIT_DESIGNS[k].draw(c)
    c.restore()
    gState.icons[k] = makeTexture(gState, cv)
  })
  return gState
}

const UP_SIZE = 1024
let upCanvas: HTMLCanvasElement | null = null

function uploadTexture(gState: GLState, src: string, img: HTMLImageElement) {
  let tex = gState.ups.get(src)
  if (tex) return tex
  upCanvas = upCanvas || document.createElement('canvas')
  upCanvas.width = UP_SIZE
  upCanvas.height = UP_SIZE
  const c = upCanvas.getContext('2d')
  if (!c) return null
  c.clearRect(0, 0, UP_SIZE, UP_SIZE)
  c.imageSmoothingQuality = 'high'
  try {
    c.drawImage(img, 0, 0, UP_SIZE, UP_SIZE)
    tex = makeTexture(gState, upCanvas)
  } catch {
    return null
  }
  gState.ups.set(src, tex)
  return tex
}

const FIT = new Float32Array(4)

function fitUV(ia: number, ta: number, cover: boolean, py: number) {
  const s = cover ? Math.max(ta / ia, 1) : Math.min(ta / ia, 1)
  const dw = ia * s
  const dh = s
  FIT[0] = ta / dw
  FIT[1] = 1 / dh
  FIT[2] = -(ta - dw) / 2 / dw
  FIT[3] = -((1 - dh) * py) / dh
  return FIT
}

function resizeShown(root: HTMLDivElement | null, shownRef: { current: number }) {
  if (root && root.offsetWidth) shownRef.current = root.getBoundingClientRect().width / root.offsetWidth || 1
}

/**
 * Interactive 3D WebGL rotating paddle wheel for My Creative Toolkit icons.
 */
export function AppIconPaddleWheel(rawProps: AppIconPaddleWheelProps) {
  const props: AppIconPaddleWheelProps = {
    background: 'transparent',
    dragSensitivity: 50,
    speed: 100,
    size: 162,
    ringRadius: 100,
    count: 8,
    cornerRadius: 19,
    hover: 100,
    direction: 'left',
    imageFit: 'cover',
    thickness: 7,
    gap: 0,
    glow: 38,
    ...rawProps,
  }

  const adv: ResolvedAdvanced = {
    ...ADVANCED_DEFAULTS,
    ...(props.cornerRadius !== undefined ? { cornerRadius: props.cornerRadius } : {}),
    ...(props.hover !== undefined ? { hover: props.hover } : {}),
    ...(props.advanced ?? {}),
  }

  const propsRef = useRef({ props, adv })
  propsRef.current = { props, adv }

  const srcs: { src: string; offsetY: number }[] = Array.isArray(props.images)
    ? props.images
        .map((v) => ({ src: srcOf(v) || '', offsetY: offsetOf(v) }))
        .filter((r) => Boolean(r.src))
    : []
  const srcsRef = useRef(srcs)
  srcsRef.current = srcs

  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const angleRef = useRef(0)
  const ptr = useRef({ x: 0, y: 0, tx: 0, ty: 0, over: 0, tOver: 0, down: 0, tDown: 0 })
  const drag = useRef({
    active: false,
    lastX: 0,
    moved: 0,
    offset: 0,
    vel: 0,
    hist: new Float64Array(16),
    n: 0,
  })
  const energy = useRef(0)
  const prevSigned = useRef<number | null>(null)
  const fitRef = useRef(1)
  const shownRef = useRef(1)
  const wakeRef = useRef(() => {})
  const [noise, setNoise] = useState<string | null>(() => noiseUrl())

  useEffect(() => {
    if (!noise) setNoise(noiseUrl())
  }, [noise])

  useEffect(() => wakeRef.current())

  const geometry = (p: AppIconPaddleWheelProps, a: ResolvedAdvanced) => {
    const size = p.size ?? 162
    const n = clamp(Math.round(p.count ?? 8), 6, 48)
    const f = fitRef.current
    const base = (p.ringRadius ?? 100) + (n * Math.max(0, p.gap ?? 0)) / (2 * Math.PI)
    return {
      a,
      n,
      R: clearRadius(n, size, ((p.thickness ?? 7) / 100) * size, a, base) * f,
      P: Math.max(200, a.perspective) * f,
    }
  }

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const D = drag.current
      if (!D.active) return
      const { props: p, adv: a } = propsRef.current
      const sens = Math.max(0, p.dragSensitivity ?? 50) / 50
      const dx = e.clientX - D.lastX
      D.lastX = e.clientX
      if (sens <= 0) return
      D.moved += Math.abs(dx)
      if (D.moved > 4) ptr.current.tDown = 0
      const { R, P } = geometry(p, a)
      const rPx = Math.max(1, R * (P / Math.max(P * 0.1, P - R)) * shownRef.current)
      D.offset += (dx / rPx) * (180 / Math.PI) * sens
      const i = D.n++ % 8
      D.hist[2 * i] = performance.now()
      D.hist[2 * i + 1] = D.offset
      wakeRef.current()
    }

    const up = () => {
      ptr.current.tDown = 0
      const D = drag.current
      if (D.active) {
        const now = performance.now()
        let vel = 0
        if (D.n > 1) {
          const last = (D.n - 1) % 8
          let first = last
          for (let k = 1; k < Math.min(D.n, 8); k++) {
            const i = (D.n - 1 - k) % 8
            if (now - D.hist[2 * i] > 100) break
            first = i
          }
          const dt = (D.hist[2 * last] - D.hist[2 * first]) / 1000
          if (dt > 0.008 && now - D.hist[2 * last] < 80) {
            vel = (D.hist[2 * last + 1] - D.hist[2 * first + 1]) / dt
          }
        }
        D.vel = clamp(vel, -360, 360)
      }
      D.active = false
      wakeRef.current()
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    let raf = 0
    let last = -1
    let visible = true
    let frames = 0
    let W = 900
    let H = 360
    const mq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null
    let G = initGL(canvas)

    const resize = () => {
      W = root.offsetWidth
      H = root.offsetHeight
      if (!W || !H) return
      // Scale virtual 560 x 230 wheel ring cleanly inside diorama & mobile viewports with zero clipping
      fitRef.current = Math.min(W / 560, H / 230)
      shownRef.current = canvas.getBoundingClientRect().width / W || 1
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const scale = Math.max(1, Math.min(dpr * clamp(shownRef.current, 1, 2), Math.sqrt(4.2e6 / (W * H))))
      const bw = Math.round(W * scale)
      const bh = Math.round(H * scale)
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw
        canvas.height = bh
      }
    }

    const frame = (now: number) => {
      raf = 0
      if (!visible || !G) return
      const dt = last < 0 ? 0 : Math.min((now - last) / 1000, 1 / 20)
      last = now
      if (++frames % 30 === 0) resize()

      const { props: p, adv: a } = propsRef.current
      const { n, R, P: persp } = geometry(p, a)
      const h = Math.max(0, a.hover) / 50
      const PT = ptr.current
      const k = dt > 0 ? 1 - Math.exp(-dt / Math.max(0.01, a.hoverEase / 1000)) : 0
      PT.over += (PT.tOver - PT.over) * k
      PT.down += (PT.tDown - PT.down) * k
      PT.x += (PT.tx * PT.tOver - PT.x) * k
      PT.y += (PT.ty * PT.tOver - PT.y) * k

      let easing = false
      for (const [v, t] of [
        ['over', 'tOver'],
        ['down', 'tDown'],
      ] as const) {
        if (Math.abs(PT[t] - PT[v]) > 1e-4) easing = true
        else PT[v] = PT[t]
      }
      if (Math.abs(PT.tx * PT.tOver - PT.x) > 1e-4 || Math.abs(PT.ty * PT.tOver - PT.y) > 1e-4) {
        easing = true
      }

      const dirLeft = (p.direction ?? 'left') !== 'right'
      const still = Boolean(mq?.matches)
      const spd = Math.max(0, p.speed ?? 50) / 50
      const mult = Math.max(
        0,
        1 + (a.hoverBoost / 100) * h * PT.over * (dirLeft ? -PT.x : PT.x) + (a.pressBoost / 100) * h * PT.down,
      )
      const spin = still ? 0 : a.spinDeg * spd * mult
      angleRef.current += spin * dt

      const D = drag.current
      if (!D.active && D.vel !== 0) {
        D.offset += D.vel * dt
        D.vel *= Math.exp(-dt / Math.max(0.02, a.dragCoast / 1000))
        if (Math.abs(D.vel) < 0.5) D.vel = 0
      }

      const signed = (dirLeft ? -angleRef.current : angleRef.current) + D.offset
      const size = p.size ?? 162
      const side = size * fitRef.current
      const prev = prevSigned.current
      prevSigned.current = signed
      const omega = prev === null || dt <= 0 ? 0 : (signed - prev) / dt
      energy.current +=
        (clamp(Math.abs(omega) / 10, 0, 1) - energy.current) * (dt > 0 ? 1 - Math.exp(-dt / 0.25) : 0)
      if (omega === 0 && side * (a.waveAmp / 100) * energy.current < 0.05) energy.current = 0
      const waveAmp = side * (a.waveAmp / 100) * energy.current

      const gl = G.gl
      const U = G.u
      const asp = 1
      const cr = (clamp(a.cornerRadius, 0, 50) / 100) * Math.min(1, asp)
      const tt = Math.max(0, (p.thickness ?? 7) / 100)
      const meshKey = `${cr}|${tt}|${asp}`
      if (meshKey !== G.meshKey) {
        const m = tileMesh(cr, tt, asp)
        gl.bufferData(gl.ARRAY_BUFFER, m.data, gl.STATIC_DRAW)
        G.meshKey = meshKey
        G.faces = m.faces
        G.all = m.all
      }

      const count = tt * side >= 1 ? G.all : G.faces
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

      const Ox = W / 2
      const Oy = (H * (50 + a.eyeLevel)) / 100
      const lean = a.tilt - PT.y * a.leanDeg * h * PT.over
      gl.uniform4f(U.uView, W, H, Ox, Oy)
      gl.uniform4f(
        U.uRing,
        (lean * Math.PI) / 180,
        (W * (50 + a.offsetX)) / 100 - Ox,
        (H * (50 + a.offsetY)) / 100 - Oy,
        persp,
      )
      gl.uniform1f(U.uSide, side)
      gl.uniform1f(U.uAsp, asp)
      gl.uniform1f(U.uRad, cr * side)
      gl.uniform2f(U.uGloss, a.falloff / 100, a.highlight / 100)
      gl.uniform1f(U.uGlow, clamp((p.glow ?? 38) / 100, 0, 1.5))

      const currentSrcs = srcsRef.current
      const cover = p.imageFit === 'cover'
      const plate = rgbOf(a.plateColor)
      const rimUp = rgbOf(a.rimColor)

      for (let j = 0; j < n; j++) {
        const pose = finPose(j, n, signed, a, waveAmp)
        if (!pose.visible) continue
        const kIdx = j <= n / 2 ? j : j - n
        const key = TOOLKIT_ORDER[mod(kIdx, TOOLKIT_ORDER.length)]
        const slot = currentSrcs.length ? mod(kIdx, currentSrcs.length) : -1
        const row = slot >= 0 ? currentSrcs[slot] : null
        const up = row ? uploadImage(row.src, wakeRef.current) : null
        const upTex = up && up.state === 'ok' ? uploadTexture(G, row!.src, up.img) : null
        const rim = rgbOf(TOOLKIT_DESIGNS[key].rim)
        gl.bindTexture(gl.TEXTURE_2D, upTex || G.icons[key])
        const F = upTex
          ? fitUV(
              up!.img.naturalWidth / (up!.img.naturalHeight || 1) || 1,
              asp,
              cover,
              (50 - row!.offsetY / 5) / 100,
            )
          : fitUV(1, asp, true, 0.5)
        gl.uniform4f(U.uFit, F[0], F[1], F[2], F[3])
        const base = upTex ? plate : rim
        const wall = upTex ? rimUp : rim
        gl.uniform3f(U.uBase, base[0], base[1], base[2])
        gl.uniform3f(U.uRim, wall[0], wall[1], wall[2])
        gl.uniform1f(U.uShade, pose.shade)
        gl.uniform4f(U.uPose, (pose.th * Math.PI) / 180, (pose.local * Math.PI) / 180, R, pose.y)
        gl.drawArrays(gl.TRIANGLES, 0, count)
      }

      const moving = spin !== 0 || D.active || D.vel !== 0 || easing || energy.current > 0
      if (moving) raf = requestAnimationFrame(frame)
      else last = -1
    }

    const wake = () => {
      if (!raf && visible && G) raf = requestAnimationFrame(frame)
    }
    wakeRef.current = wake

    const onLost = (e: Event) => {
      e.preventDefault()
      G = null
      cancelAnimationFrame(raf)
      raf = 0
    }
    const onRestored = () => {
      G = initGL(canvas)
      last = -1
      wake()
    }
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)

    const ro = new ResizeObserver(() => {
      resize()
      wake()
    })
    ro.observe(root)

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            if (visible) {
              last = -1
              wake()
            }
          })
        : null
    io?.observe(root)
    mq?.addEventListener?.('change', wake)
    resize()
    wake()

    return () => {
      cancelAnimationFrame(raf)
      wakeRef.current = () => {}
      ro.disconnect()
      io?.disconnect()
      mq?.removeEventListener?.('change', wake)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      if (G) {
        const { gl, icons, ups, buf, prog } = G
        Object.values(icons).forEach((tex) => gl.deleteTexture(tex))
        ups.forEach((tex) => gl.deleteTexture(tex))
        gl.deleteBuffer(buf)
        gl.deleteProgram(prog)
      }
    }
  }, [])

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    ptr.current.tx = clamp(((e.clientX - r.left) / (r.width || 1)) * 2 - 1, -1, 1)
    ptr.current.ty = clamp(((e.clientY - r.top) / (r.height || 1)) * 2 - 1, -1, 1)
    ptr.current.tOver = 1
    wakeRef.current()
  }

  return (
    <div
      ref={rootRef}
      className={props.className}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        ...props.style,
        background: props.background,
        overflow: 'hidden',
        isolation: 'isolate',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          filter:
            (props.glow ?? 38) > 0
              ? 'drop-shadow(0 0 12px rgba(59, 130, 246, 0.62)) drop-shadow(0 0 28px rgba(139, 92, 246, 0.5)) drop-shadow(0 8px 20px rgba(37, 99, 235, 0.34))'
              : undefined,
        }}
      />
      {adv.vignette > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.9) 100%)',
            opacity: adv.vignette / 100,
          }}
        />
      )}
      {adv.grain > 0 && noise && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            backgroundImage: `url(${noise})`,
            backgroundSize: '128px 128px',
            mixBlendMode: 'overlay',
            opacity: adv.grain / 100,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          cursor: (props.dragSensitivity ?? 50) > 0 ? 'grab' : undefined,
          touchAction: (props.dragSensitivity ?? 50) > 0 ? 'pan-y' : undefined,
        }}
        onPointerEnter={onMove}
        onPointerMove={onMove}
        onPointerLeave={() => {
          ptr.current.tOver = 0
          wakeRef.current()
        }}
        onPointerDown={(e) => {
          onMove(e)
          ptr.current.tDown = 1
          const D = drag.current
          D.active = true
          D.lastX = e.clientX
          D.moved = 0
          D.vel = 0
          D.n = 0
          resizeShown(rootRef.current, shownRef)
        }}
      />
    </div>
  )
}

export default AppIconPaddleWheel
