import { animate } from 'motion/react'
import type {
  AnimationPlaybackControls,
  Transition,
  ValueAnimationTransition,
} from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import * as THREE from 'three'

/* ------------------------------------------------------------------ *
 *  MoodSpire — Interactive 3D mechanical keycaps bar
 *  Adapted from Originkit MoodSpire into the portfolio footer stage.
 * ------------------------------------------------------------------ */

export type MoodSpireFinish = 'solid' | 'glass' | 'glow'
export type MoodSpireLayout = 'column' | 'row' | 'square'

export interface MoodSpireKey {
  /** Printed on the cap's top. ":)" or ":(" makes a face key that shows the mood; "<3" prints a heart. */
  legend: string
  /** Solid plastic, clear plastic showing the stem, or lit from inside. */
  finish: MoodSpireFinish
  /** The cap's own colour; empty follows Colors for its finish. */
  color: string
  /** Colour of the legend; empty follows Colors for its finish. */
  ink: string
}

export interface MoodSpireColors {
  solid: string
  glass: string
  glow: string
  ink: string
  glassInk: string
}

export interface MoodSpireView {
  rotate: number
  tilt: number
  turn: number
  offsetX: number
  offsetY: number
}

export interface MoodSpireMood {
  mood: 'happy' | 'sad'
  sadColor: string
  toggle: boolean
}

export interface MoodSpireAdvanced {
  scatter: number
  dish: number
  texture: number
  lens: number
  lightTurn: number
  lightHeight: number
  exposure: number
  bounce: number
  bloom: number
  vignette: number
  grain: number
}

export interface MoodSpireProps {
  keys?: Partial<MoodSpireKey>[]
  background?: string
  layout?: MoodSpireLayout
  spacing?: number
  scale?: number
  view?: Partial<MoodSpireView>
  colors?: Partial<MoodSpireColors>
  glow?: number
  delay?: number
  press?: number
  parallax?: number
  mood?: Partial<MoodSpireMood>
  speed?: number
  transition?: Transition
  advanced?: Partial<MoodSpireAdvanced>
  /** Render transparent canvas outside keycaps (for light/seamless pages). */
  transparent?: boolean
  /** Toggle directional keycap self-shadows. */
  shadows?: boolean
  style?: CSSProperties
}

const DEFAULT_KEYS: Partial<MoodSpireKey>[] = [
  { legend: 'thank', finish: 'solid' },
  { legend: 'you', finish: 'glass' },
  { legend: '<3', finish: 'solid' },
  { legend: ':)', finish: 'glow' },
]

const DEFAULT_COLORS: MoodSpireColors = {
  solid: '#C8CED9',
  glass: '#1F44FF',
  glow: '#9CF55A',
  ink: '#0A0A0A',
  glassInk: '#FFFFFF',
}

const STOCK_COLORS = [
  '#C8CED9',
  '#1F44FF',
  '#9CF55A',
  '#0A0A0A',
  '#050505',
  '#FFFFFF',
  '#E6E9EF',
  '#DCE1EA',
  '#D2D8E2',
]

const DEFAULTS = {
  background: '#070b1a',
  layout: 'row' as MoodSpireLayout,
  spacing: 0.7,
  scale: 109,
  glow: 1.3,
  delay: 0.2,
  press: 10,
  parallax: 10,
  speed: 5,
}

const DEFAULT_TRANSITION: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 19,
  mass: 1,
}

const DEFAULT_VIEW: MoodSpireView = {
  rotate: 0,
  tilt: 0,
  turn: 0,
  offsetX: 0,
  offsetY: 0,
}

const DEFAULT_MOOD: MoodSpireMood = {
  mood: 'happy',
  sadColor: '#6F86C7',
  toggle: true,
}

const DEFAULT_ADVANCED: MoodSpireAdvanced = {
  scatter: 100,
  dish: 10,
  texture: 100,
  lens: 6,
  lightTurn: 60,
  lightHeight: 10,
  exposure: 100,
  bounce: 100,
  bloom: 100,
  vignette: 35,
  grain: 2,
}

const CAP_H = 0.5
const R_BASE = 0.14
const R_TOP = 0.15
const EDGE_R = 0.07
const FOOT = 0.018
const WALL_BULGE = 1.5
const TOP_SHARE = 0.82
const FILL = 0.8

const SCATTER: [number, number][] = [
  [-9, -0.5],
  [0, 0],
  [-9, -0.5],
  [7, 0],
  [3, -0.5],
  [-5, 0.5],
]

const PRESS_TRAVEL = 0.2
const SINK_SHADE = 0.38
const PRESS_SHRINK = 0.055
const DROP_SHARE = 0.22
const DROP_SPIN = 6
const STAGGER = 0.09
const TYPE_LEAD = 0.6
const TYPE_BEAT = 0.24
const TYPE_HOLD = 0.13
const TYPE_REST = 2.8
const CELL_H = 0.022
const CELL_W = 0.03
const LEGEND_MAX = 0.86
const GLYPH_CELL = 0.034
const INK_SPREAD = 0.15
const MOOD_SECONDS = 0.6
const SAD_GLOW = 0.45
const SAD_SLUMP = 0.3
const SAD_DROOP = 6
const MOOD_HOP = 0.12
const MOOD_WOBBLE = 8
const GRAIN_FREQ = 190
const GRAIN_AMP = 0.025
const MAX_PIXELS = 2.4e6
const DEG = Math.PI / 180
const WHITE = new THREE.Color(1, 1, 1)

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const num = (x: unknown, fallback: number) =>
  typeof x === 'number' && Number.isFinite(x) ? x : fallback
const str = (x: unknown, fallback: string) =>
  typeof x === 'string' && x ? x : fallback

const ownColor = (x: unknown) =>
  typeof x === 'string' && x && !STOCK_COLORS.includes(x.toUpperCase()) ? x : ''

function resolveKeys(list: unknown, colors: MoodSpireColors): MoodSpireKey[] {
  const arr =
    Array.isArray(list) && list.length ? (list as Partial<MoodSpireKey>[]) : DEFAULT_KEYS
  return arr.map((k, i) => {
    const d = DEFAULT_KEYS[i % DEFAULT_KEYS.length]
    const finish: MoodSpireFinish =
      k?.finish === 'solid' || k?.finish === 'glass' || k?.finish === 'glow'
        ? k.finish
        : d.finish ?? 'solid'
    return {
      legend: typeof k?.legend === 'string' ? k.legend : d.legend ?? '',
      finish,
      color: ownColor(k?.color) || str(colors[finish], DEFAULT_COLORS[finish]),
      ink:
        ownColor(k?.ink) ||
        (finish === 'glass'
          ? str(colors.glassInk, DEFAULT_COLORS.glassInk)
          : str(colors.ink, DEFAULT_COLORS.ink)),
    }
  })
}

const FONT: Record<string, string> = {
  a: '.....|.....|.###.|....#|.####|#...#|.####',
  b: '#....|#....|#.##.|##..#|#...#|#...#|####.',
  c: '.....|.....|.###.|#....|#....|#...#|.###.',
  d: '....#|....#|.##.#|#..##|#...#|#...#|.####',
  e: '.....|.....|.###.|#...#|#####|#....|.###.',
  f: '..##.|.#..#|.#...|###..|.#...|.#...|.#...',
  g: '.....|.####|#...#|#...#|.####|....#|.###.',
  h: '#....|#....|#.##.|##..#|#...#|#...#|#...#',
  i: '..#..|.....|.##..|..#..|..#..|..#..|#####',
  j: '...#.|.....|..##.|...#.|...#.|#..#.|.##..',
  k: '#....|#....|#..#.|#.#..|##...|#.#..|#..#.',
  l: '.##..|..#..|..#..|..#..|..#..|..#..|#####',
  m: '.....|.....|##.#.|#.#.#|#.#.#|#...#|#...#',
  n: '.....|.....|#.##.|##..#|#...#|#...#|#...#',
  o: '.....|.....|.###.|#...#|#...#|#...#|.###.',
  p: '.....|.....|####.|#...#|####.|#....|#....',
  q: '.....|.....|.##.#|#..##|.####|....#|....#',
  r: '.....|.....|#.##.|##..#|#....|#....|#....',
  s: '.....|.....|.####|#....|.###.|....#|####.',
  t: '.#...|.#...|###..|.#...|.#...|.#..#|..##.',
  u: '.....|.....|#...#|#...#|#...#|#..##|.##.#',
  v: '.....|.....|#...#|#...#|#...#|.#.#.|..#..',
  w: '.....|.....|#...#|#...#|#.#.#|#.#.#|.#.#.',
  x: '.....|.....|#...#|.#.#.|..#..|.#.#.|#...#',
  y: '.....|.....|#...#|#...#|.####|....#|.###.',
  z: '.....|.....|#####|...#.|..#..|.#...|#####',
  A: '.###.|#...#|#...#|#####|#...#|#...#|#...#',
  B: '####.|#...#|#...#|####.|#...#|#...#|####.',
  C: '.###.|#...#|#....|#....|#....|#...#|.###.',
  D: '####.|#...#|#...#|#...#|#...#|#...#|####.',
  E: '#####|#....|#....|####.|#....|#....|#####',
  F: '#####|#....|#....|####.|#....|#....|#....',
  G: '.###.|#...#|#....|#.###|#...#|#...#|.####',
  H: '#...#|#...#|#...#|#####|#...#|#...#|#...#',
  I: '.###.|..#..|..#..|..#..|..#..|..#..|.###.',
  J: '..###|...#.|...#.|...#.|...#.|#..#.|.##..',
  K: '#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#',
  L: '#....|#....|#....|#....|#....|#....|#####',
  M: '#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#',
  N: '#...#|#...#|##..#|#.#.#|#..##|#...#|#...#',
  O: '.###.|#...#|#...#|#...#|#...#|#...#|.###.',
  P: '####.|#...#|#...#|####.|#....|#....|#....',
  Q: '.###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#',
  R: '####.|#...#|#...#|####.|#.#..|#..#.|#...#',
  S: '.####|#....|#....|.###.|....#|....#|####.',
  T: '#####|..#..|..#..|..#..|..#..|..#..|..#..',
  U: '#...#|#...#|#...#|#...#|#...#|#...#|.###.',
  V: '#...#|#...#|#...#|#...#|#...#|.#.#.|..#..',
  W: '#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.',
  X: '#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#',
  Y: '#...#|#...#|.#.#.|..#..|..#..|..#..|..#..',
  Z: '#####|....#|...#.|..#..|.#...|#....|#####',
  '0': '.###.|#...#|#..##|#.#.#|##..#|#...#|.###.',
  '1': '..#..|.##..|..#..|..#..|..#..|..#..|.###.',
  '2': '.###.|#...#|....#|...#.|..#..|.#...|#####',
  '3': '#####|...#.|..#..|...#.|....#|#...#|.###.',
  '4': '...#.|..##.|.#.#.|#..#.|#####|...#.|...#.',
  '5': '#####|#....|####.|....#|....#|#...#|.###.',
  '6': '..##.|.#...|#....|####.|#...#|#...#|.###.',
  '7': '#####|....#|...#.|..#..|.#...|.#...|.#...',
  '8': '.###.|#...#|#...#|.###.|#...#|#...#|.###.',
  '9': '.###.|#...#|#...#|.####|....#|...#.|.##..',
  '!': '..#..|..#..|..#..|..#..|..#..|.....|..#..',
  '?': '.###.|#...#|....#|...#.|..#..|.....|..#..',
  '.': '.....|.....|.....|.....|.....|.##..|.##..',
  ',': '.....|.....|.....|.....|.##..|..#..|.#...',
  "'": '..#..|..#..|.#...|.....|.....|.....|.....',
  '-': '.....|.....|.....|#####|.....|.....|.....',
  ':': '.....|.##..|.##..|.....|.##..|.##..|.....',
  '+': '.....|..#..|..#..|#####|..#..|..#..|.....',
  '#': '.#.#.|.#.#.|#####|.#.#.|#####|.#.#.|.#.#.',
  '@': '.###.|#...#|#.###|#.#.#|#.###|#....|.####',
  '&': '.##..|#..#.|#.#..|.#...|#.#.#|#..#.|.##.#',
  '/': '.....|....#|...#.|..#..|.#...|#....|.....',
  '(': '...#.|..#..|.#...|.#...|.#...|..#..|...#.',
  ')': '.#...|..#..|...#.|...#.|...#.|..#..|.#...',
  '*': '.....|..#..|#.#.#|.###.|#.#.#|..#..|.....',
}

const SMILE = [
  '.###.....###.',
  '#...#...#...#',
  '#...#...#...#',
  '.............',
  '.............',
  '#...........#',
  '#...........#',
  '.#.........#.',
  '..#.......#..',
  '...#######...',
].join('|')

const FROWN = [
  '....#...#....',
  '..##.....##..',
  '##.........##',
  '.............',
  '.............',
  '.............',
  '...#######...',
  '..#.......#..',
  '.#.........#.',
  '#...........#',
].join('|')

const HEART = [
  '.##.##.',
  '#######',
  '#######',
  '.#####.',
  '..###..',
  '...#...',
].join('|')

const SMILES = [':)', ':-)', '☺', '🙂', '😊', '^^']
const FROWNS = [':(', ':-(', '☹', '☹️', '🙁', '😞', '😢']
const HEARTS = ['<3', '♥', '❤', '❤️']

const isFace = (legend: string) => {
  const t = legend.trim()
  return SMILES.includes(t) || FROWNS.includes(t)
}

const cellsOf = (bitmap: string): [number, number][] => {
  const out: [number, number][] = []
  bitmap.split('|').forEach((row, y) => {
    for (let x = 0; x < row.length; x++) if (row[x] === '#') out.push([x, y])
  })
  return out
}

function buildGlyph(legend: string) {
  const text = legend.trim()
  if (!text) return null
  const happy: [number, number][] = []
  let sad: [number, number][] | null = null
  let cw = CELL_W
  let ch = CELL_H
  if (isFace(text)) {
    happy.push(...cellsOf(SMILE))
    sad = cellsOf(FROWN)
    cw = ch = GLYPH_CELL
  } else if (HEARTS.includes(text)) {
    happy.push(...cellsOf(HEART))
    cw = ch = GLYPH_CELL
  } else {
    let x = 0
    for (const c of Array.from(text)) {
      if (c === ' ') {
        x += 3
        continue
      }
      const g = FONT[c] ?? FONT[c.toLowerCase()] ?? FONT[c.toUpperCase()]
      if (!g) continue
      const lit = cellsOf(g)
      if (!lit.length) continue
      const c0 = Math.min(...lit.map((p) => p[0]))
      const c1 = Math.max(...lit.map((p) => p[0]))
      lit.forEach(([cx, cy]) => happy.push([x + cx - c0, cy]))
      x += c1 - c0 + 2
    }
  }
  if (!happy.length) return null
  const all = sad ? happy.concat(sad) : happy
  const x0 = Math.min(...all.map((p) => p[0]))
  const x1 = Math.max(...all.map((p) => p[0])) + 1
  const y0 = Math.min(...all.map((p) => p[1]))
  const y1 = Math.max(...all.map((p) => p[1])) + 1
  const cols = x1 - x0
  const rows = y1 - y0
  const fit = Math.min(1, LEGEND_MAX / (cols * cw))
  const data = new Uint8Array(cols * rows * 4)
  const put = (cells: [number, number][], channel: number) =>
    cells.forEach(([x, y]) => {
      data[((y - y0) * cols + (x - x0)) * 4 + channel] = 255
    })
  put(happy, 0)
  put(sad ?? happy, 1)
  return { cols, rows, cw: cw * fit, ch: ch * fit, data }
}

interface CapShape {
  base: number
  top: number
  height: number
  dish: number
  open?: boolean
}

function capGeometry(s: CapShape): THREE.BufferGeometry {
  const ARC = 12
  const SIDE = 14
  type Pt = { sx: number; sz: number; c: number; s: number }
  const corners: [number, number][] = [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ]
  const samples: { a: Pt; b: Pt; t: number }[] = []
  for (let k = 0; k < 4; k++) {
    const [sx, sz] = corners[k]
    const [nx, nz] = corners[(k + 1) % 4]
    for (let q = 0; q <= ARC; q++) {
      const ang = (k + q / ARC) * (Math.PI / 2)
      const p = { sx, sz, c: Math.cos(ang), s: Math.sin(ang) }
      samples.push({ a: p, b: p, t: 0 })
    }
    const endAng = (k + 1) * (Math.PI / 2)
    const a: Pt = { sx, sz, c: Math.cos(endAng), s: Math.sin(endAng) }
    const ptB: Pt = { sx: nx, sz: nz, c: Math.cos(endAng), s: Math.sin(endAng) }
    for (let q = 1; q <= SIDE; q++) samples.push({ a, b: ptB, t: q / (SIDE + 1) })
  }
  const M = samples.length
  const rings: [number, number, number][] = []
  const ys = s.height - EDGE_R
  const foot = s.open ? 0 : FOOT
  for (let q = 0; q < (foot ? 4 : 0); q++) {
    const a = (q / 4) * (Math.PI / 2)
    const inset = foot * (1 - Math.sin(a))
    rings.push([s.base - inset, R_BASE - inset, foot * (1 - Math.cos(a))])
  }
  for (let q = 0; q <= 10; q++) {
    const t = q / 10
    rings.push([
      lerp(s.base, s.top, Math.pow(t, WALL_BULGE)),
      lerp(R_BASE, R_TOP, t),
      foot + t * (ys - foot),
    ])
  }
  for (let q = 1; q <= (s.open ? 0 : 6); q++) {
    const f = (q / 6) * (Math.PI / 2)
    const inset = EDGE_R * (1 - Math.cos(f))
    rings.push([s.top - inset, Math.max(0.01, R_TOP - inset), ys + EDGE_R * Math.sin(f)])
  }
  const h0 = s.top - EDGE_R
  const r0 = R_TOP - EDGE_R
  for (let q = 1; q <= (s.open ? 0 : 22); q++) {
    const f = 1 - q / 22
    rings.push([h0 * f, Math.max(0.001, r0 * f), s.height])
  }
  const pos = new Float32Array(rings.length * M * 3)
  let o = 0
  const at = (p: Pt, h: number, r: number): [number, number] => [
    p.sx * (h - r) + r * p.c,
    p.sz * (h - r) + r * p.s,
  ]
  rings.forEach(([h, r, y]) => {
    const rr = Math.min(r, h)
    for (const sm of samples) {
      const [ax, az] = at(sm.a, h, rr)
      const [bx, bz] = at(sm.b, h, rr)
      const x = lerp(ax, bx, sm.t)
      const z = lerp(az, bz, sm.t)
      let yy = y
      if (!s.open && s.dish > 0) {
        const into = clamp((y - (ys - 0.16)) / 0.16)
        const v = clamp(Math.abs(z) / s.top)
        yy = y - s.dish * (1 - v * v) * into * into
      }
      pos[o++] = x
      pos[o++] = yy
      pos[o++] = z
    }
  })
  const idx: number[] = []
  for (let k = 0; k < rings.length - 1; k++) {
    for (let m = 0; m < M; m++) {
      const a = k * M + m
      const b = k * M + ((m + 1) % M)
      const c = a + M
      const d = b + M
      idx.push(a, c, b, b, c, d)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  geo.computeBoundingSphere()
  return geo
}

const PRINT_HEAD = /* glsl */ `
varying vec3 vObjP;
varying vec3 vObjN;
uniform sampler2D uGlyph;
uniform vec2 uGrid;
uniform vec2 uCell;
uniform float uMood;
uniform vec3 uInk;
uniform float uInkGlow;
uniform vec3 uGlowCol;
uniform vec3 uNbrUp;
uniform vec3 uNbrDown;
uniform vec3 uNbrLeft;
uniform vec3 uNbrRight;
uniform float uSink;
uniform float uCapH;
uniform float uGrain;
float msHash(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
}
float msNoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = mix(mix(msHash(i), msHash(i + vec3(1.0, 0.0, 0.0)), f.x), mix(msHash(i + vec3(0.0, 1.0, 0.0)), msHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y);
    float b = mix(mix(msHash(i + vec3(0.0, 0.0, 1.0)), msHash(i + vec3(1.0, 0.0, 1.0)), f.x), mix(msHash(i + vec3(0.0, 1.0, 1.0)), msHash(i + vec3(1.0)), f.x), f.y);
    return mix(a, b, f.z);
}
float msCell(vec2 g) {
    if (g.x < 0.0 || g.y < 0.0 || g.x >= uGrid.x || g.y >= uGrid.y) return 0.0;
    vec2 c = floor(g);
    vec4 t = texture2D(uGlyph, (c + 0.5) / uGrid);
    float th = 0.08 + 0.84 * (0.75 * (c.y + 0.5) / uGrid.y + 0.25 * msHash(vec3(c, 7.0)));
    float k = smoothstep(th - 0.07, th + 0.07, uMood);
    float flash = abs(t.r - t.g) * 4.0 * k * (1.0 - k);
    return max(mix(t.r, t.g, k), flash);
}
float msInk(vec2 g) {
    const float B = ${INK_SPREAD.toFixed(3)};
    return max(max(msCell(g + vec2(-B, -B)), msCell(g + vec2(B, -B))), max(msCell(g + vec2(-B, B)), msCell(g + vec2(B, B))));
}
`

const PRINT_BODY = /* glsl */ `
float printA = 0.0;
{
    vec3 on = normalize(vObjN);
    float topW = smoothstep(0.35, 0.7, on.y);
    vec2 g = vObjP.xz / uCell + 0.5 * uGrid;
    vec2 d = min(fwidth(g) * 0.33, vec2(0.45));
    float a = 0.25 * (msInk(g - d) + msInk(g + vec2(d.x, -d.y)) + msInk(g + vec2(-d.x, d.y)) + msInk(g + d));
    printA = a * topW;
    diffuseColor.rgb = mix(diffuseColor.rgb, uInk, printA);
}
`

const GRAIN_BODY = /* glsl */ `
{
    vec3 q = vObjP * ${GRAIN_FREQ.toFixed(1)};
    float k = uGrain * (1.0 - smoothstep(1.2, 2.6, length(fwidth(q)))) * (1.0 - printA);
    if (k > 0.0) {
        vec3 jit = vec3(msNoise(q), msNoise(q + 19.7), msNoise(q + 41.3)) - 0.5;
        normal = normalize(normal + jit * k);
    }
}
`

const EMIT_BODY = /* glsl */ `
{
    vec3 on = normalize(vObjN);
    totalEmissiveRadiance += uInk * uInkGlow * printA;
    float wall = 1.0 - smoothstep(0.5, 0.9, on.y);
    totalEmissiveRadiance += uGlowCol * mix(1.0, 0.1, wall) * (1.0 - printA);
    float low = 1.0 - 0.7 * smoothstep(0.0, uCapH, vObjP.y);
    vec3 nb = uNbrDown * smoothstep(0.15, 0.75, on.z) + uNbrUp * smoothstep(0.15, 0.75, -on.z)
            + uNbrRight * smoothstep(0.15, 0.75, on.x) + uNbrLeft * smoothstep(0.15, 0.75, -on.x);
    totalEmissiveRadiance += nb * wall * low;
}
`

const SHADE_BODY = /* glsl */ `
{
    float ao = mix(0.6, 1.0, smoothstep(-0.02, uCapH * 0.7, vObjP.y)) * (1.0 - uSink);
    outgoingLight = (outgoingLight - totalEmissiveRadiance) * ao + totalEmissiveRadiance;
}
`

function hookCap(mat: THREE.MeshPhysicalMaterial, uniforms: Record<string, THREE.IUniform>) {
  mat.customProgramCacheKey = () => 'moodspire-cap'
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObjP;\nvarying vec3 vObjN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjP = position;\nvObjN = normal;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n' + PRINT_HEAD)
      .replace('#include <map_fragment>', '#include <map_fragment>\n' + PRINT_BODY)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + GRAIN_BODY)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + EMIT_BODY)
      .replace(
        '#include <roughnessmap_fragment>',
        '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.75, printA);',
      )
      .replace(
        '#include <transmission_fragment>',
        THREE.ShaderChunk.transmission_fragment.replace(
          'material.transmission = transmission;',
          'material.transmission = transmission * (1.0 - printA);',
        ),
      )
      .replace('#include <opaque_fragment>', SHADE_BODY + '\n#include <opaque_fragment>\ngl_FragColor.a = 1.0;')
  }
}

function buildStudio(renderer: THREE.WebGLRenderer) {
  const env = new THREE.Scene()
  env.background = new THREE.Color(0x010101)
  const panel = (w: number, h: number, c: number, x: number, y: number, z: number, k = 1) => {
    const mat = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })
    mat.color.multiplyScalar(k)
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    env.add(m)
    return m
  }
  const parts = [
    panel(6, 6, 0x1a1a1a, 0, 0, 8),
    panel(2.2, 1.2, 0xffffff, 2.5, 4, 7, 1.6),
    panel(4, 11, 0xffffff, 7, 1.5, -1.5, 12),
    panel(1.4, 9, 0xffffff, -7, 2, -1, 2.5),
    panel(9, 1.6, 0xffffff, 0, 7, -1, 3),
  ]
  const pmrem = new THREE.PMREMGenerator(renderer)
  const rt = pmrem.fromScene(env, 0.04)
  pmrem.dispose()
  parts.forEach((m) => {
    m.geometry.dispose()
    ;(m.material as THREE.Material).dispose()
  })
  return rt
}

const QUAD_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const BRIGHT_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uThreshold;
uniform vec3 uBgLin;
vec3 tap(vec2 o, inout float wsum) {
    vec4 s = texture2D(uTex, vUv + uTexel * o);
    vec3 c = max(s.rgb - uBgLin * (1.0 - s.a), 0.0);
    float w = 1.0 / (1.0 + max(c.r, max(c.g, c.b)));
    wsum += w;
    return c * w;
}
void main() {
    float ws = 0.0;
    vec3 c = tap(vec2(-0.5, -0.5), ws) + tap(vec2(0.5, -0.5), ws)
           + tap(vec2(-0.5, 0.5), ws) + tap(vec2(0.5, 0.5), ws);
    c /= ws;
    float l = max(c.r, max(c.g, c.b));
    float knee = 0.3;
    float soft = clamp(l - uThreshold + knee, 0.0, 2.0 * knee);
    soft = soft * soft / (4.0 * knee + 1e-4);
    float w = max(soft, l - uThreshold) / max(l, 1e-4);
    gl_FragColor = vec4(c * w, 1.0);
}
`

const BLUR_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
void main() {
    vec2 o1 = uStep * 1.3846153846;
    vec2 o2 = uStep * 3.2307692308;
    vec3 c = texture2D(uTex, vUv).rgb * 0.2270270270;
    c += (texture2D(uTex, vUv + o1).rgb + texture2D(uTex, vUv - o1).rgb) * 0.3162162162;
    c += (texture2D(uTex, vUv + o2).rgb + texture2D(uTex, vUv - o2).rgb) * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
}
`

const COMPOSITE_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloomA;
uniform sampler2D uBloomB;
uniform sampler2D uBloomC;
uniform float uBloom;
uniform float uExposure;
uniform float uVignette;
uniform float uGrain;
uniform float uAspect;
uniform float uTransparent;
uniform vec3 uBg;
uniform vec3 uBgLin;

vec3 RRTAndODTFit(vec3 v) {
    vec3 a = v * (v + 0.0245786) - 0.000090537;
    vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
    return a / b;
}
vec3 aces(vec3 c) {
    const mat3 IN = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
    const mat3 OUT = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
    c = OUT * RRTAndODTFit(IN * (c / 0.6));
    return clamp(c, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
    return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
    vec4 s = texture2D(uScene, vUv);
    vec3 lin = max(s.rgb - uBgLin * (1.0 - s.a), 0.0);
    if (uTransparent > 0.5) {
        if (s.a <= 1e-4) {
            gl_FragColor = vec4(0.0);
            return;
        }
        vec3 straight = (lin / s.a) * uExposure;
        float mp = max(straight.r, max(straight.g, straight.b));
        vec3 col = toSRGB(mp > 1e-5 ? straight * (aces(vec3(mp)).r / mp) : straight);
        gl_FragColor = vec4(col * s.a, s.a);
        return;
    }
    vec3 bloom = texture2D(uBloomA, vUv).rgb * 0.3 + texture2D(uBloomB, vUv).rgb * 0.6 + texture2D(uBloomC, vUv).rgb * 0.9;
    lin += bloom * uBloom * mix(1.0, 0.05, s.a);
    lin *= uExposure;
    float m = max(lin.r, max(lin.g, lin.b));
    vec3 c = toSRGB(m > 1e-5 ? lin * (aces(vec3(m)).r / m) : lin);
    c += uBg * (1.0 - s.a);
    vec2 cc = (vUv - 0.5) * vec2(uAspect, 1.0);
    float rr = dot(cc, cc) / (0.25 * (uAspect * uAspect + 1.0));
    c *= 1.0 - uVignette * smoothstep(0.2, 1.0, rr);
    float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    c += g * uGrain;
    gl_FragColor = vec4(c, 1.0);
}
`

interface Cap {
  group: THREE.Group
  mesh: THREE.Mesh
  mat: THREE.MeshPhysicalMaterial
  uni: Record<string, THREE.IUniform>
  glyph: THREE.DataTexture
  legend: string
  face: boolean
  inner: THREE.Mesh[]
  innerMats: THREE.Material[]
  lamp: THREE.PointLight | null
}

function gridOf(layout: unknown, n: number) {
  const cols = layout === 'row' ? n : layout === 'square' ? Math.ceil(Math.sqrt(n)) : 1
  return { cols, rows: Math.ceil(n / cols) }
}

export function MoodSpire({
  keys = DEFAULT_KEYS,
  background = DEFAULTS.background,
  layout = DEFAULTS.layout,
  spacing = DEFAULTS.spacing,
  scale = DEFAULTS.scale,
  view,
  colors,
  glow = DEFAULTS.glow,
  delay = DEFAULTS.delay,
  press = DEFAULTS.press,
  parallax = DEFAULTS.parallax,
  mood,
  speed = DEFAULTS.speed,
  transition = DEFAULT_TRANSITION,
  advanced,
  transparent = false,
  shadows = true,
  style,
}: MoodSpireProps) {
  const viewAt = { ...DEFAULT_VIEW, ...view }
  const moodAt = { ...DEFAULT_MOOD, ...mood }
  const colorsAt = { ...DEFAULT_COLORS, ...colors }
  const adv = { ...DEFAULT_ADVANCED, ...advanced }

  const hostRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  const live = {
    keys,
    background,
    layout,
    spacing,
    scale,
    view: viewAt,
    colors: colorsAt,
    glow,
    delay,
    press,
    parallax,
    mood: moodAt,
    speed,
    transition,
    adv,
    transparent,
    shadows,
  }
  const propsRef = useRef(live)
  propsRef.current = live
  const dirtyRef = useRef(true)
  dirtyRef.current = true

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'low-power',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(1)
    renderer.autoClear = false
    renderer.shadowMap.enabled = propsRef.current.shadows
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.shadowMap.autoUpdate = false
    renderer.getClearAlpha = () => 1

    const canvas = renderer.domElement
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    host.appendChild(canvas)

    const floatOk =
      renderer.extensions.has('EXT_color_buffer_float') ||
      renderer.extensions.has('EXT_color_buffer_half_float')
    const type = floatOk ? THREE.HalfFloatType : THREE.UnsignedByteType
    const postOpts = { type, depthBuffer: false, stencilBuffer: false }
    const rtScene = new THREE.WebGLRenderTarget(1, 1, { type, samples: 4 })
    const rts = Array.from({ length: 6 }, () => new THREE.WebGLRenderTarget(1, 1, postOpts))
    const [rtA, rtB, rtC, rtD, rtE, rtF] = rts

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(DEFAULT_ADVANCED.lens, 1, 0.5, 400)
    const env = buildStudio(renderer)
    scene.environment = env.texture
    scene.environmentIntensity = 0.35

    const stack = new THREE.Group()
    scene.add(stack)

    const key = new THREE.DirectionalLight(0xffffff, 17)
    key.castShadow = true
    key.shadow.mapSize.set(2048, 2048)
    key.shadow.bias = -0.0003
    key.shadow.normalBias = 0.03
    key.shadow.radius = 5
    key.shadow.blurSamples = 12
    scene.add(key, key.target)

    const fill = new THREE.DirectionalLight(0xdfe6ff, 0.8)
    fill.position.set(-4, -1, 6)
    scene.add(fill)

    const glint = new THREE.PointLight(0xffffff, 0, 2.6, 2)
    glint.position.set(0, 0, CAP_H + 0.9)
    scene.add(glint)

    let shapeKey = ''
    let shape: CapShape = { base: 0.485, top: 0.485 * TOP_SHARE, height: CAP_H, dish: 0.035 }
    let capGeo = capGeometry(shape)
    let innerGeo = capGeometry({
      ...shape,
      base: shape.base - 0.07,
      top: shape.top - 0.09,
      height: CAP_H - 0.06,
      open: true,
    })
    let housingGeo = capGeometry({
      base: shape.base - 0.06,
      top: shape.base - 0.08,
      height: 0.12,
      dish: 0,
    })

    const tubeGeo = new THREE.CylinderGeometry(0.11, 0.11, CAP_H - 0.1, 32, 1, true).translate(
      0,
      (CAP_H - 0.1) / 2 - 0.02,
      0,
    )
    const rimGeo = new THREE.TorusGeometry(0.11, 0.04, 14, 44)
      .rotateX(Math.PI / 2)
      .translate(0, CAP_H - 0.12, 0)
    const slotGeo = new THREE.CapsuleGeometry(0.03, 0.13, 6, 12)
      .rotateZ(Math.PI / 2)
      .translate(0, CAP_H - 0.16, 0)
    let ribGeo: THREE.BufferGeometry = new THREE.BoxGeometry(1, 1, 1)

    const blankGlyph = new THREE.DataTexture(new Uint8Array(4), 1, 1)
    blankGlyph.needsUpdate = true

    const caps: Cap[] = []
    let capsKey = ''

    const makeInner = (cap: Cap) => {
      const stemMat = new THREE.MeshPhysicalMaterial({
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        envMapIntensity: 2.2,
      })
      const shellMat = new THREE.MeshPhysicalMaterial({
        roughness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.6,
      })
      const housingMat = new THREE.MeshStandardMaterial({ color: 0xb4bed4, roughness: 0.35 })
      const shell = new THREE.Mesh(innerGeo, shellMat)
      const tube = new THREE.Mesh(tubeGeo, stemMat)
      tube.material.side = THREE.DoubleSide
      const rim = new THREE.Mesh(rimGeo, stemMat)
      const slotA = new THREE.Mesh(slotGeo, stemMat)
      const slotB = new THREE.Mesh(slotGeo, stemMat)
      slotB.rotation.y = Math.PI / 2
      const ribs = [0, 1, 2, 3].map((q) => {
        const r = new THREE.Mesh(ribGeo, stemMat)
        r.rotation.y = (q * Math.PI) / 2
        r.userData.rib = true
        return r
      })
      const housing = new THREE.Mesh(housingGeo, housingMat)
      housing.position.y = -0.14
      cap.inner = [shell, tube, rim, slotA, slotB, ...ribs, housing]
      cap.innerMats = [stemMat, shellMat, housingMat]
      cap.inner.forEach((m) => {
        m.castShadow = false
        m.receiveShadow = false
        cap.mesh.add(m)
      })
      const lamp = new THREE.PointLight(0xffffff, 2, 0.8, 2)
      lamp.position.set(0.18, CAP_H * 0.92, -0.18)
      cap.mesh.add(lamp)
      cap.lamp = lamp
    }

    const dropInner = (cap: Cap) => {
      cap.inner.forEach((m) => cap.mesh.remove(m))
      cap.innerMats.forEach((m) => m.dispose())
      cap.inner = []
      cap.innerMats = []
      if (cap.lamp) {
        cap.mesh.remove(cap.lamp)
        cap.lamp.dispose()
        cap.lamp = null
      }
    }

    const placeRibs = () => {
      const reach = shape.top - 0.05
      ribGeo.dispose()
      const len = reach - 0.16
      ribGeo = new THREE.CapsuleGeometry(0.065, len, 8, 16)
        .rotateZ(Math.PI / 2)
        .translate(0.12 + len / 2, CAP_H - 0.13, 0)
      caps.forEach((c) =>
        c.inner.forEach((m) => {
          if (m.userData.rib) m.geometry = ribGeo
        }),
      )
    }

    const setLegend = (c: Cap, legend: string) => {
      if (c.glyph !== blankGlyph) c.glyph.dispose()
      const g = buildGlyph(legend)
      if (g) {
        const t = new THREE.DataTexture(g.data, g.cols, g.rows)
        t.magFilter = THREE.NearestFilter
        t.minFilter = THREE.NearestFilter
        t.generateMipmaps = false
        t.needsUpdate = true
        c.glyph = t
        ;(c.uni.uGrid.value as THREE.Vector2).set(g.cols, g.rows)
        ;(c.uni.uCell.value as THREE.Vector2).set(g.cw, g.ch)
      } else {
        c.glyph = blankGlyph
        ;(c.uni.uGrid.value as THREE.Vector2).set(0, 0)
        ;(c.uni.uCell.value as THREE.Vector2).set(1, 1)
      }
      c.uni.uGlyph.value = c.glyph
      c.legend = legend
      c.face = isFace(legend)
    }

    const buildCaps = (list: MoodSpireKey[]) => {
      while (caps.length > list.length) {
        const c = caps.pop()
        if (!c) break
        dropInner(c)
        stack.remove(c.group)
        c.mat.dispose()
        if (c.glyph !== blankGlyph) c.glyph.dispose()
      }
      while (caps.length < list.length) {
        const uni: Record<string, THREE.IUniform> = {
          uGlyph: { value: blankGlyph },
          uGrid: { value: new THREE.Vector2() },
          uCell: { value: new THREE.Vector2(1, 1) },
          uMood: { value: 0 },
          uInk: { value: new THREE.Color() },
          uInkGlow: { value: 0 },
          uGlowCol: { value: new THREE.Color(0, 0, 0) },
          uNbrUp: { value: new THREE.Color(0, 0, 0) },
          uNbrDown: { value: new THREE.Color(0, 0, 0) },
          uNbrLeft: { value: new THREE.Color(0, 0, 0) },
          uNbrRight: { value: new THREE.Color(0, 0, 0) },
          uSink: { value: 0 },
          uCapH: { value: CAP_H },
          uGrain: { value: 0 },
        }
        const mat = new THREE.MeshPhysicalMaterial({ roughness: 0.4 })
        hookCap(mat, uni)
        const mesh = new THREE.Mesh(capGeo, mat)
        mesh.rotation.x = Math.PI / 2
        mesh.castShadow = true
        mesh.receiveShadow = true
        mesh.userData.index = caps.length
        const group = new THREE.Group()
        group.add(mesh)
        stack.add(group)
        caps.push({
          group,
          mesh,
          mat,
          uni,
          glyph: blankGlyph,
          legend: '\u0000',
          face: false,
          inner: [],
          innerMats: [],
          lamp: null,
        })
      }
      caps.forEach((c, i) => {
        const k = list[i]
        if (k.legend !== c.legend) setLegend(c, k.legend)
        const glass = k.finish === 'glass'
        if (glass && !c.inner.length) makeInner(c)
        if (!glass && c.inner.length) dropInner(c)
        const m = c.mat
        const glowFinish = k.finish === 'glow'
        m.transmission = glass ? 1 : 0
        m.thickness = 0.05
        m.ior = 1.5
        m.attenuationDistance = 0.6
        m.roughness = glass ? 0.02 : glowFinish ? 0.55 : 0.3
        m.clearcoat = glass ? 1 : glowFinish ? 0.35 : 0.75
        m.clearcoatRoughness = glass ? 0.02 : glowFinish ? 0.25 : 0.1
        m.specularIntensity = glowFinish ? 0.15 : 1
        m.envMapIntensity = glass ? 1.5 : glowFinish ? 0.8 : 1.4
        m.needsUpdate = true
      })
      placeRibs()
    }

    const rebuildShape = (gap: number, dish: number) => {
      const base = 0.5 - gap / 2
      shape = { base, top: base * TOP_SHARE, height: CAP_H, dish }
      capGeo.dispose()
      innerGeo.dispose()
      housingGeo.dispose()
      capGeo = capGeometry(shape)
      innerGeo = capGeometry({
        ...shape,
        base: base - 0.07,
        top: shape.top - 0.09,
        height: CAP_H - 0.06,
        open: true,
      })
      housingGeo = capGeometry({ base: base - 0.06, top: base - 0.08, height: 0.12, dish: 0 })
      caps.forEach((c) => {
        c.mesh.geometry = capGeo
        if (c.inner.length) {
          c.inner[0].geometry = innerGeo
          c.inner[c.inner.length - 1].geometry = housingGeo
        }
      })
      placeRibs()
    }

    const postScene = new THREE.Scene()
    const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const quadGeo = new THREE.PlaneGeometry(2, 2)
    const shader = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) =>
      new THREE.ShaderMaterial({
        vertexShader: QUAD_VERTEX,
        fragmentShader,
        uniforms,
        depthTest: false,
        depthWrite: false,
      })
    const uBgLin = { value: new THREE.Vector3() }
    const bright = shader(BRIGHT_FRAGMENT, {
      uTex: { value: rtScene.texture },
      uTexel: { value: new THREE.Vector2() },
      uThreshold: { value: 1.25 },
      uBgLin,
    })
    const blur = shader(BLUR_FRAGMENT, {
      uTex: { value: null },
      uStep: { value: new THREE.Vector2() },
    })
    const composite = shader(COMPOSITE_FRAGMENT, {
      uScene: { value: rtScene.texture },
      uBloomA: { value: rtA.texture },
      uBloomB: { value: rtD.texture },
      uBloomC: { value: rtF.texture },
      uBloom: { value: 0.5 },
      uExposure: { value: 1 },
      uVignette: { value: 0.35 },
      uGrain: { value: 0.04 },
      uAspect: { value: 1 },
      uTransparent: { value: 0 },
      uBg: { value: new THREE.Vector3() },
      uBgLin,
    })
    const quad = new THREE.Mesh(quadGeo, composite)
    quad.frustumCulled = false
    postScene.add(quad)
    const pass = (mat: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) => {
      quad.material = mat
      renderer.setRenderTarget(target)
      renderer.render(postScene, postCam)
    }

    let W = 1
    let H = 1
    let quality = 1
    let needs = true
    const resize = () => {
      const r = host.getBoundingClientRect()
      W = Math.max(1, Math.round(host.clientWidth || r.width))
      H = Math.max(1, Math.round(host.clientHeight || r.height))
      let dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (W * H * dpr * dpr > MAX_PIXELS) dpr = Math.sqrt(MAX_PIXELS / (W * H))
      dpr *= quality
      const cw = Math.max(1, Math.round(W * dpr))
      const chh = Math.max(1, Math.round(H * dpr))
      renderer.setSize(cw, chh, false)
      rtScene.setSize(cw, chh)
      rts.forEach((rt, i) => {
        const sh = (i >> 1) + 1
        rt.setSize(Math.max(1, cw >> sh), Math.max(1, chh >> sh))
      })
      camera.aspect = W / H
      composite.uniforms.uAspect.value = W / H
      needs = true
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    const pt = { cx: 0, cy: 0, u: 0.5, v: 0.5, over: false, down: false, moved: false, tapped: false }

    const onMove = (e: PointerEvent) => {
      pt.cx = e.clientX
      pt.cy = e.clientY
      pt.over = true
      pt.moved = true
    }
    const onDown = (e: PointerEvent) => {
      onMove(e)
      pt.down = true
      pt.tapped = true
    }
    const onUp = (e: PointerEvent) => {
      pt.down = false
      if (e.pointerType === 'touch') pt.over = false
      pt.moved = true
    }
    const onLeave = () => {
      pt.over = false
      pt.down = false
      pt.moved = true
    }
    const onScroll = () => {
      if (pt.over) pt.moved = true
    }
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerdown', onDown)
    host.addEventListener('pointerup', onUp)
    host.addEventListener('pointercancel', onLeave)
    host.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })

    let visible = true
    const io =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver((es) => {
            visible = es.some((e) => e.isIntersecting)
          })
        : null
    io?.observe(host)
    const reduce =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null

    const MAX_KEYS = 64
    const rise = new Float32Array(MAX_KEYS)
    const pressPos = new Float32Array(MAX_KEYS)
    const pressVel = new Float32Array(MAX_KEYS)
    const flare = new Float32Array(MAX_KEYS)
    const hop = new Float32Array(MAX_KEYS)
    const hopV = new Float32Array(MAX_KEYS)
    const wob = new Float32Array(MAX_KEYS)
    const wobV = new Float32Array(MAX_KEYS)
    const landed = new Uint8Array(MAX_KEYS)
    let anims: AnimationPlaybackControls[] = []
    let running = 0
    let entered = false
    const enter = (n: number) => {
      const p = propsRef.current
      if (reduce && reduce.matches) {
        rise.fill(1)
        needs = true
        return
      }
      const t = p.transition as ValueAnimationTransition<number>
      const d0 = Math.max(0, num(p.delay, DEFAULTS.delay))
      for (let i = 0; i < n; i++) {
        running++
        anims.push(
          animate(0, 1, {
            ...t,
            delay: d0 + i * STAGGER,
            onUpdate: (v: number) => {
              rise[i] = v
            },
            onComplete: () => {
              running--
              rise[i] = 1
              needs = true
            },
          }),
        )
      }
      rise.fill(1, n)
      needs = true
    }

    const ray = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    const aim = new THREE.Vector3()
    const bg = new THREE.Color()
    const disp = new THREE.Color()
    const sadCol = new THREE.Color()
    const colLin: THREE.Color[] = Array.from({ length: MAX_KEYS }, () => new THREE.Color())
    const spill = new Float32Array(MAX_KEYS)
    const jitter = Array.from({ length: MAX_KEYS }, (_, i) => Math.sin(i * 12.9898) * 0.04)
    let raf = 0
    let last = -1
    let lastDraw = -1e9
    let gapEma = 16
    let startAt = -1
    let warm = true
    const glintAt = new THREE.Vector3(0, 0, CAP_H + 0.9)
    const glintGoal = new THREE.Vector3(0, 0, CAP_H + 0.9)
    let glintK = 0
    let leanX = 0
    let leanY = 0
    let typeClock = 0
    let announced = false
    let hover = -1
    let wasActive = true
    let moodProp = ''
    let moodGoal = 0
    let moodT = -1
    const meshes: THREE.Object3D[] = []

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = last < 0 ? 0 : Math.min(0.05, (now - last) / 1000)
      const moodDt = last < 0 ? 0 : Math.min(0.25, (now - last) / 1000)
      last = now
      if (startAt < 0) startAt = now
      if (!visible && announced) return
      const p = propsRef.current
      const A = p.adv
      const V = p.view
      const MD = p.mood
      const still = !!(reduce && reduce.matches)

      if (dirtyRef.current) {
        dirtyRef.current = false
        needs = true
        renderer.shadowMap.needsUpdate = true
      }

      const list = resolveKeys(p.keys, p.colors).slice(0, MAX_KEYS)
      const n = list.length
      const gap = (clamp(num(p.spacing, DEFAULTS.spacing), 0, 10) / 100) * 1.1
      const dish = (clamp(num(A.dish, DEFAULT_ADVANCED.dish), 0, 15) / 100) * CAP_H
      const sk = `${gap},${dish}`
      if (sk !== shapeKey) {
        shapeKey = sk
        rebuildShape(gap, dish)
      }
      const ck = JSON.stringify(list)
      if (ck !== capsKey) {
        capsKey = ck
        buildCaps(list)
        meshes.length = 0
        caps.forEach((c) => meshes.push(c.mesh))
        needs = true
      }

      const moved = pt.moved
      if (pt.moved) {
        pt.moved = false
        const r = host.getBoundingClientRect()
        pt.u = clamp((pt.cx - r.left) / Math.max(1, r.width), -0.2, 1.2)
        pt.v = clamp((pt.cy - r.top) / Math.max(1, r.height), -0.2, 1.2)
        needs = true
      }

      const par = clamp(num(p.parallax, DEFAULTS.parallax), 0, 10) / 10
      const kl = 1 - Math.exp(-dt * 4)
      const leanTY = pt.over ? (pt.u - 0.5) * 2 * par * 9 * DEG : 0
      const leanTX = pt.over ? (pt.v - 0.5) * 2 * par * 9 * DEG : 0
      leanY += (leanTY - leanY) * kl
      leanX += (leanTX - leanX) * kl
      const leaning = Math.abs(leanTY - leanY) > 2e-4 || Math.abs(leanTX - leanX) > 2e-4

      const lens = clamp(num(A.lens, DEFAULT_ADVANCED.lens), 4, 60)
      camera.fov = lens
      camera.updateProjectionMatrix()
      const sc = clamp(num(p.scale, DEFAULTS.scale), 20, 120) / 100
      const { cols, rows } = gridOf(p.layout, n)
      const rot = clamp(num(V.rotate, 0), -180, 180) * DEG
      stack.rotation.z = rot
      const bw0 = cols - gap
      const bh0 = rows - gap
      const cr = Math.abs(Math.cos(rot))
      const sr = Math.abs(Math.sin(rot))
      const bw = bw0 * cr + bh0 * sr
      const bh = bw0 * sr + bh0 * cr
      const aspect = W / H
      const halfH = Math.max(bh / (2 * FILL), bw / (2 * FILL * aspect))
      const dist = halfH / Math.tan((lens * DEG) / 2) / sc
      const yaw = clamp(num(V.turn, 0), -60, 60) * DEG + leanY
      const pitch = clamp(clamp(num(V.tilt, 0), -60, 60) * DEG + leanX, -75 * DEG, 75 * DEG)
      aim.set(0, 0, CAP_H * 0.6)
      camera.position.set(
        aim.x + Math.sin(yaw) * Math.cos(pitch) * dist,
        aim.y - Math.sin(pitch) * dist,
        aim.z + Math.cos(yaw) * Math.cos(pitch) * dist,
      )
      camera.up.set(0, 1, 0)
      camera.lookAt(aim)
      camera.updateMatrixWorld()
      const ox = clamp(num(V.offsetX, 0), -50, 50) / 100
      const oy = clamp(num(V.offsetY, 0), -50, 50) / 100
      camera.projectionMatrix.elements[8] -= 2 * ox
      camera.projectionMatrix.elements[9] += 2 * oy
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()

      const lt = num(A.lightTurn, DEFAULT_ADVANCED.lightTurn) * DEG
      const lh = clamp(num(A.lightHeight, DEFAULT_ADVANCED.lightHeight), 5, 89) * DEG
      key.position
        .set(Math.cos(lh) * Math.cos(lt), Math.cos(lh) * Math.sin(lt), Math.sin(lh))
        .multiplyScalar(30)
      key.target.position.set(0, 0, 0)
      const ext = Math.hypot(bw0, bh0) / 2 + 1
      const sc2 = key.shadow.camera
      if (sc2.right !== ext) {
        sc2.left = -ext
        sc2.right = ext
        sc2.top = ext
        sc2.bottom = -ext
        sc2.near = 1
        sc2.far = 60
        sc2.updateProjectionMatrix()
      }

      const sunk = (clamp(num(p.press, DEFAULTS.press), 0, 10) / 10) * PRESS_TRAVEL
      if (moved || wasActive || pt.tapped) {
        hover = -1
        if (pt.over && pt.u >= 0 && pt.u <= 1 && pt.v >= 0 && pt.v <= 1) {
          ndc.set(pt.u * 2 - 1, 1 - pt.v * 2)
          ray.setFromCamera(ndc, camera)
          const hit = ray.intersectObjects(meshes, false)[0]
          if (hit) hover = hit.object.userData.index as number
          const d = ray.ray.direction
          const o = ray.ray.origin
          if (Math.abs(d.z) > 1e-4) {
            const t = (CAP_H - o.z) / d.z
            glintGoal.set(o.x + d.x * t, o.y + d.y * t, CAP_H + 0.9)
          }
        }
      }

      const moodName = MD.mood === 'sad' ? 'sad' : 'happy'
      if (moodName !== moodProp) {
        moodProp = moodName
        moodGoal = moodName === 'sad' ? 1 : 0
      }
      if (pt.tapped) {
        pt.tapped = false
        if (hover >= 0 && hover < n && !still) {
          if (caps[hover].face && MD.toggle !== false) {
            moodGoal = 1 - moodGoal
            hopV[hover] += moodGoal ? -10 : 26
            wobV[hover] += moodGoal ? 14 : 24
          }
        }
      }
      if (moodT < 0 || still) moodT = moodGoal
      const moodFrom = moodT
      moodT += clamp(moodGoal - moodT, -moodDt / MOOD_SECONDS, moodDt / MOOD_SECONDS)
      const moodMoving = moodT !== moodFrom
      const moodE = moodT * moodT * (3 - 2 * moodT)

      const tempo = still ? 0 : clamp(num(p.speed, DEFAULTS.speed), 0, 10) / 5
      const cycle = TYPE_LEAD + n * TYPE_BEAT + TYPE_REST
      const typing = tempo > 0 && running === 0 && entered
      if (typing) typeClock = (typeClock + dt * tempo) % cycle

      let springing = false
      const sdt = dt / 2
      for (let i = 0; i < n; i++) {
        const tk = TYPE_LEAD + i * TYPE_BEAT + jitter[i]
        const auto = typing && typeClock >= tk && typeClock < tk + TYPE_HOLD ? 1 : 0
        const slump = caps[i].face ? SAD_SLUMP * moodE : 0
        const target = Math.max(
          i === hover && sunk > 0 ? (pt.down ? 1 : 0.32) : 0,
          auto,
          slump,
        )
        if (!(target === 0 && pressPos[i] === 0 && pressVel[i] === 0)) {
          for (let s = 0; s < 2; s++) {
            const a = 1100 * (target - pressPos[i]) - 34 * pressVel[i]
            pressVel[i] += a * sdt
            pressPos[i] += pressVel[i] * sdt
          }
          if (Math.abs(target - pressPos[i]) < 1e-3 && Math.abs(pressVel[i]) < 1e-2) {
            pressPos[i] = target
            pressVel[i] = 0
          } else springing = true
        }
        if (!landed[i] && rise[i] >= 0.97 && running > 0) {
          landed[i] = 1
          pressVel[i] += 5
          springing = true
        }
        if (hop[i] !== 0 || hopV[i] !== 0 || wob[i] !== 0 || wobV[i] !== 0) {
          for (let s = 0; s < 2; s++) {
            hopV[i] += (-620 * hop[i] - 22 * hopV[i]) * sdt
            hop[i] += hopV[i] * sdt
            wobV[i] += (-520 * wob[i] - 11 * wobV[i]) * sdt
            wob[i] += wobV[i] * sdt
          }
          if (
            Math.abs(hop[i]) +
              Math.abs(hopV[i]) * 0.05 +
              Math.abs(wob[i]) +
              Math.abs(wobV[i]) * 0.05 <
            1e-3
          ) {
            hop[i] = hopV[i] = wob[i] = wobV[i] = 0
          } else springing = true
        }
        const ft = target > 0.9 ? 1 : 0
        const f0 = flare[i]
        flare[i] += (ft - f0) * (1 - Math.exp(-dt * (ft ? 16 : 3.5)))
        if (Math.abs(ft - flare[i]) < 1e-3) flare[i] = ft
        if (flare[i] !== f0) springing = true
      }

      const gk = 1 - Math.exp(-dt * 22)
      const gTarget = pt.over && !still ? 1 : 0
      const g0x = glintAt.x
      const g0k = glintK
      glintAt.lerp(glintGoal, gk)
      glintK += (gTarget - glintK) * (1 - Math.exp(-dt * 8))
      if (Math.abs(gTarget - glintK) < 1e-3) glintK = gTarget
      const glinting =
        Math.abs(glintAt.x - g0x) > 1e-4 ||
        glintK !== g0k ||
        glintAt.distanceToSquared(glintGoal) > 1e-6

      const active = running > 0 || springing || leaning || moodMoving || glinting
      wasActive = active
      if (!needs && !active) return
      if (!needs && now - lastDraw < 1000 / 60 - 2) return
      const gapMs = now - lastDraw
      if (active && gapMs < 100 && running === 0 && !warm) {
        gapEma += (gapMs - gapEma) * 0.1
        if (gapEma > 30 && quality === 1 && now - startAt > 4000) {
          quality = 0.8
          resize()
        }
      }
      lastDraw = now
      needs = false

      const scat = clamp(num(A.scatter, DEFAULT_ADVANCED.scatter), 0, 300) / 100
      const gl = clamp(num(p.glow, DEFAULTS.glow), 0, 10) / 10
      const bounceK = clamp(num(A.bounce, DEFAULT_ADVANCED.bounce), 0, 300) / 100
      const grain = (clamp(num(A.texture, DEFAULT_ADVANCED.texture), 0, 300) / 100) * GRAIN_AMP
      const drop = dist * DROP_SHARE
      sadCol.set(MD.sadColor || DEFAULT_MOOD.sadColor)
      for (let i = 0; i < n; i++) {
        const c = caps[i]
        const k = list[i]
        const r = warm ? 1 : rise[i]
        const x = (i % cols) - (cols - 1) / 2
        const y = (rows - 1) / 2 - Math.floor(i / cols)
        const [sx, sy] = SCATTER[i % SCATTER.length]
        c.group.position.set(x, y, (1 - r) * drop - pressPos[i] * sunk)
        const droop = c.face ? SAD_DROOP * moodE : 0
        const spin = (1 - r) * DROP_SPIN * (i % 2 ? -1 : 1) + wob[i] * MOOD_WOBBLE
        c.group.rotation.set((sy * scat + droop) * DEG, sx * scat * DEG, spin * DEG, 'YXZ')
        const grow = clamp(r * 3)
        const depth = pressPos[i] * (sunk / PRESS_TRAVEL)
        c.group.scale.setScalar(
          Math.max(
            1e-3,
            (1 - (1 - grow) * (1 - grow) * (1 - grow)) *
              (1 - PRESS_SHRINK * depth) *
              (1 + MOOD_HOP * hop[i]),
          ),
        )
        c.group.visible = r > 0.001

        colLin[i].set(k.color)
        if (c.face) colLin[i].lerp(sadCol, moodE)
        c.mat.color.copy(colLin[i])
        c.mat.attenuationColor.copy(colLin[i])
        if (k.finish === 'glass') c.mat.color.lerp(WHITE, 0.12)
        ;(c.uni.uInk.value as THREE.Color).set(k.ink)
        c.uni.uInkGlow.value = k.finish === 'glass' ? 0.15 + 0.9 * flare[i] : 0
        c.uni.uMood.value = c.face ? moodT : 0
        c.uni.uGrain.value = k.finish === 'glass' ? 0 : k.finish === 'glow' ? grain * 0.5 : grain
        const sadK = c.face ? lerp(1, SAD_GLOW, moodE) : 1
        const glowK = k.finish === 'glow' ? (0.32 + 0.7 * flare[i]) * gl * 1.6 * sadK : 0
        ;(c.uni.uGlowCol.value as THREE.Color).copy(colLin[i]).multiplyScalar(glowK)
        c.uni.uSink.value = clamp(depth * SINK_SHADE, 0, 0.6)
        spill[i] =
          k.finish === 'glow' ? 0.25 + 1.6 * glowK : k.finish === 'glass' ? 0.32 : 0.05
        if (c.inner.length) {
          const stem = c.innerMats[0] as THREE.MeshPhysicalMaterial
          const shell = c.innerMats[1] as THREE.MeshPhysicalMaterial
          stem.color.copy(colLin[i]).multiplyScalar(0.7)
          shell.color.copy(colLin[i]).lerp(WHITE, 0.2)
        }
      }
      glint.position.copy(glintAt)
      glint.intensity = 2.2 * glintK

      const at = (cc: number, rr: number) =>
        cc >= 0 && cc < cols && rr >= 0 && rr * cols + cc < n ? rr * cols + cc : -1
      const tint = (out: THREE.Color, j: number) => {
        if (j < 0) out.setRGB(0, 0, 0)
        else
          out
            .copy(colLin[j])
            .multiplyScalar(spill[j] * bounceK * (warm ? 1 : clamp(rise[j])))
      }
      for (let i = 0; i < n; i++) {
        const u = caps[i].uni
        const cc = i % cols
        const rr = Math.floor(i / cols)
        tint(u.uNbrUp.value as THREE.Color, at(cc, rr - 1))
        tint(u.uNbrDown.value as THREE.Color, at(cc, rr + 1))
        tint(u.uNbrLeft.value as THREE.Color, at(cc - 1, rr))
        tint(u.uNbrRight.value as THREE.Color, at(cc + 1, rr))
      }
      renderer.shadowMap.enabled = p.shadows
      renderer.shadowMap.needsUpdate = p.shadows

      bg.set(p.background)
      renderer.setRenderTarget(rtScene)
      renderer.setClearColor(bg, 0)
      renderer.clear()
      renderer.render(scene, camera)

      uBgLin.value.set(bg.r, bg.g, bg.b)
      if (!p.transparent) {
        ;(bright.uniforms.uTexel.value as THREE.Vector2).set(
          1 / rtScene.width,
          1 / rtScene.height,
        )
        pass(bright, rtA)
        const step = blur.uniforms.uStep.value as THREE.Vector2
        const levels: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget, THREE.WebGLRenderTarget][] =
          [
            [rtA, rtB, rtA],
            [rtA, rtC, rtD],
            [rtD, rtE, rtF],
          ]
        levels.forEach(([src, mid, dst], i) => {
          blur.uniforms.uTex.value = src.texture
          step.set((i === 0 ? 1 : 2) / src.width, 0)
          pass(blur, mid)
          blur.uniforms.uTex.value = mid.texture
          step.set(0, (i === 0 ? 1 : 2) / mid.height)
          pass(blur, dst)
        })
      }

      disp.copy(bg).convertLinearToSRGB()
      ;(composite.uniforms.uBg.value as THREE.Vector3).set(disp.r, disp.g, disp.b)
      composite.uniforms.uTransparent.value = p.transparent ? 1 : 0
      composite.uniforms.uBloom.value =
        (0.55 * clamp(num(A.bloom, DEFAULT_ADVANCED.bloom), 0, 300)) / 100
      composite.uniforms.uExposure.value =
        clamp(num(A.exposure, DEFAULT_ADVANCED.exposure), 20, 300) / 100
      composite.uniforms.uVignette.value =
        clamp(num(A.vignette, DEFAULT_ADVANCED.vignette), 0, 100) / 100
      composite.uniforms.uGrain.value =
        clamp(num(A.grain, DEFAULT_ADVANCED.grain), 0, 30) / 100
      renderer.setRenderTarget(null)
      renderer.setClearColor(0x000000, 0)
      renderer.clear()
      pass(composite, null)

      if (warm) {
        warm = false
        needs = true
        return
      }
      if (!announced) {
        announced = true
        setReady(true)
      }
      if (!entered) {
        entered = true
        enter(n)
      }
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      anims.forEach((a) => a.stop())
      anims = []
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerdown', onDown)
      host.removeEventListener('pointerup', onUp)
      host.removeEventListener('pointercancel', onLeave)
      host.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll, { capture: true })
      io?.disconnect()
      ro.disconnect()
      caps.forEach((c) => {
        dropInner(c)
        c.mat.dispose()
        if (c.glyph !== blankGlyph) c.glyph.dispose()
      })
      blankGlyph.dispose()
      ;[capGeo, innerGeo, housingGeo, tubeGeo, rimGeo, slotGeo, ribGeo, quadGeo].forEach((g) =>
        g.dispose(),
      )
      ;[bright, blur, composite].forEach((m) => m.dispose())
      ;[rtScene, ...rts].forEach((rt) => rt.dispose())
      env.dispose()
      key.dispose()
      fill.dispose()
      glint.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  }, [])

  return (
    <div
      style={{
        ...style,
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: transparent ? 'transparent' : background,
      }}
    >
      <div
        ref={hostRef}
        style={{
          position: 'absolute',
          inset: 0,
          opacity: ready ? 1 : 0,
          transition: 'opacity 0.4s ease',
          touchAction: 'pan-y',
          userSelect: 'none',
          cursor: 'pointer',
        }}
      />
    </div>
  )
}

export default MoodSpire
