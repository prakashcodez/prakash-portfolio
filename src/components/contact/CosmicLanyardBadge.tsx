import React, { useEffect, useId, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { BrandP } from '../shared/Icons'

const BASE_ASSETS = `${import.meta.env.BASE_URL}assets/`

const N = 12
const SUB = 1 / 240
const MAX_SLOT_BEND = (32 * Math.PI) / 180
const MIN_CRIMP_ANGLE = (105 * Math.PI) / 180

interface Pt {
  x: number
  y: number
  px: number
  py: number
  im: number
}

const STARS = (() => {
  let s = 7
  const rnd = () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
  return Array.from({ length: 42 }, () => ({
    x: rnd() * 236,
    y: rnd() * 124,
    r: 0.4 + rnd() * 0.85,
    o: 0.35 + rnd() * 0.58,
  }))
})()

const BADGE_STATS = [
  { label: 'LEARNING', value: 100 },
  { label: 'BORED', value: 47 },
  { label: 'CREATIVE', value: 91 },
] as const

function parseColor(c: string): [number, number, number, number] {
  const s = c.trim()
  if (s[0] === '#') {
    let h = s.slice(1)
    if (h.length === 3 || h.length === 4) {
      h = h
        .split('')
        .map((x) => x + x)
        .join('')
    }
    const n = parseInt(h.slice(0, 6), 16)
    const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, a]
  }
  return [0, 0, 0, 1]
}

function mixColor(c1: string, c2: string, t: number): string {
  const a = parseColor(c1)
  const b = parseColor(c2)
  const k = Math.max(0, Math.min(1, t))
  return `rgba(${(a[0] + (b[0] - a[0]) * k) | 0},${(a[1] + (b[1] - a[1]) * k) | 0},${(a[2] + (b[2] - a[2]) * k) | 0},${a[3] + (b[3] - a[3]) * k})`
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const k = Math.max(0, Math.min(r, w / 2, h / 2))
  ctx.beginPath()
  ctx.moveTo(x + k, y)
  ctx.arcTo(x + w, y, x + w, y + h, k)
  ctx.arcTo(x + w, y + h, x, y + h, k)
  ctx.arcTo(x, y + h, x, y, k)
  ctx.arcTo(x, y, x + w, y, k)
  ctx.closePath()
}

function AuroraBackdrop({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 236 170"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ display: 'block', position: 'absolute', inset: 0 }}
    >
      <defs>
        <linearGradient id={`${uid}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B1230" />
          <stop offset="1" stopColor="#2E4A6E" />
        </linearGradient>
        <linearGradient id={`${uid}aur`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6FF2C2" stopOpacity="0" />
          <stop offset="0.28" stopColor="#6FF2C2" />
          <stop offset="0.62" stopColor="#5FB8FF" />
          <stop offset="1" stopColor="#B98CFF" stopOpacity="0" />
        </linearGradient>
        <filter id={`${uid}blur`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="5.5" />
        </filter>
      </defs>
      <rect width="236" height="170" fill={`url(#${uid}sky)`} />
      {STARS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFFFFF" opacity={s.o} />
      ))}
      <g filter={`url(#${uid}blur)`}>
        <path
          d="M-10 58 C 44 16, 94 68, 146 32 S 220 26, 250 48"
          stroke={`url(#${uid}aur)`}
          strokeWidth="20"
          fill="none"
          opacity="0.58"
        />
        <path
          d="M-10 86 C 54 50, 114 94, 174 60 S 232 64, 250 78"
          stroke={`url(#${uid}aur)`}
          strokeWidth="12"
          fill="none"
          opacity="0.4"
        />
      </g>
      <path
        d="M0 132 L28 110 L52 124 L84 96 L112 120 L140 102 L170 126 L198 106 L236 128 L236 170 L0 170 Z"
        fill="#16213F"
      />
      <path
        d="M0 148 L36 130 L66 144 L104 122 L138 142 L176 128 L210 146 L236 136 L236 170 L0 170 Z"
        fill="#0C1328"
      />
    </svg>
  )
}

/**
 * Merged Cosmic Holo Lanyard ID Badge:
 * - Twin-strap Verlet rope physics, metallic crimp + jump ring + split ring, and drag/fling grab from SwingingLanyardBadge (ID 2)
 * - Holographic rainbow sheen, specular sweep, animated stat bars, and smooth 3D 180-deg flip from HoloFlipBadge (ID 1)
 * - Front: Prakash A studio stats card with animated waving astronaut GIF inside the aurora artwork window
 * - Back: Replaces static placeholder flavour text with ID 2's full-bleed laminated portrait creator pass card
 */
export function CosmicLanyardBadge() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '')

  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frontCanvasRef = useRef<HTMLCanvasElement>(null)
  const holderWrapRef = useRef<HTMLDivElement>(null)
  const card3dRef = useRef<HTMLDivElement>(null)
  const sheenFrontRef = useRef<HTMLDivElement>(null)
  const glareFrontRef = useRef<HTMLDivElement>(null)
  const holoBackRef = useRef<HTMLDivElement>(null)
  const glareBackRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  const [sizeBox, setSizeBox] = useState({ w: 460, h: 480 })
  const [isDragging, setIsDragging] = useState(false)
  const [isBackFace, setIsBackFace] = useState(false)

  const flipFnRef = useRef<(dir?: number) => void>(() => {})

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    const frontCanvas = frontCanvasRef.current
    if (!stage || !canvas || !frontCanvas) return
    const ctx = canvas.getContext('2d')
    const fctx = frontCanvas.getContext('2d')
    if (!ctx || !fctx) return

    let W = stage.offsetWidth || 460
    let H = stage.offsetHeight || 480
    let dpr = Math.min(2, window.devicePixelRatio || 1)
    let raf = 0
    let last = -1
    let acc = 0
    let visible = true

    const pts: Pt[] = Array.from({ length: 2 * N + 3 }, () => ({ x: 0, y: 0, px: 0, py: 0, im: 1 }))
    const iJ = N
    const iRA = N + 1
    const iP = 2 * N + 1
    const iB = 2 * N + 2
    const leftIdx = [...Array.from({ length: N }, (_, k) => k), iJ]
    const rightIdx = [...Array.from({ length: N }, (_, k) => iRA + k), iJ]

    let ptrX = W / 2
    let ptrY = H / 2
    let inside = false
    let lastMove = -1e9
    let over = 0
    let overTarget = 0
    let drag: null | {
      t: number
      lx: number
      tx: number
      ty: number
      startX: number
      startY: number
      moved: boolean
      pointerId: number
    } = null

    const cardSt = {
      flip: 0,
      flipV: 0,
      flipT: 0,
      tx: 0,
      txV: 0,
      ty: 0,
      tyV: 0,
      autoT: 0,
      idleT: 0,
      wasAuto: false,
      front: true,
    }

    const computeGeom = () => {
      const hW = Math.round(Math.min(224, W * 0.58, H * 0.44))
      const hH = Math.round(hW * (364 / 260))
      const s = hW / 260
      const slotY = 18 * s
      const stick = hH - slotY
      const clipLen = 46 * s
      const cx = W / 2
      const ay = Math.max(-18, -H * 0.04)
      const jy = Math.max(84, Math.round(H * 0.24))
      const spread = 68 * s
      const segL = Math.hypot(spread, jy - ay) / N
      const strapW = 11 * s
      const minJB = Math.sqrt(
        clipLen * clipLen + stick * stick + 2 * clipLen * stick * Math.cos(MAX_SLOT_BEND),
      )
      const minSP = Math.sqrt(
        segL * segL + clipLen * clipLen - 2 * segL * clipLen * Math.cos(MIN_CRIMP_ANGLE),
      )
      return { s, cx, ay, jy, spread, clipLen, slotY, hH, hW, stick, segL, strapW, minJB, minSP }
    }

    let G = computeGeom()

    const place = () => {
      for (let k = 0; k <= N; k++) {
        const t = k / N
        pts[leftIdx[k]].x = G.cx - G.spread * (1 - t)
        pts[leftIdx[k]].y = G.ay + (G.jy - G.ay) * t
        pts[rightIdx[k]].x = G.cx + G.spread * (1 - t)
        pts[rightIdx[k]].y = G.ay + (G.jy - G.ay) * t
      }
      pts[iP].x = G.cx
      pts[iP].y = G.jy + G.clipLen
      pts[iB].x = G.cx
      pts[iB].y = G.jy + G.clipLen + G.stick
      for (const p of pts) {
        p.px = p.x
        p.py = p.y
      }
    }

    const satisfy = (a: Pt, b: Pt, rest: number) => {
      const dx = b.x - a.x
      const dy = b.y - a.y
      const d = Math.hypot(dx, dy) || 1e-6
      const w = a.im + b.im
      if (!w) return
      const diff = (d - rest) / (d * w)
      a.x += dx * diff * a.im
      a.y += dy * diff * a.im
      b.x -= dx * diff * b.im
      b.y -= dy * diff * b.im
    }

    const soft = (a: Pt, b: Pt, rest: number, k: number) => {
      const dx = b.x - a.x
      const dy = b.y - a.y
      const d = Math.hypot(dx, dy) || 1e-6
      const w = a.im + b.im
      if (!w) return
      const diff = ((d - rest) / (d * w)) * k
      a.x += dx * diff * a.im
      a.y += dy * diff * a.im
      b.x -= dx * diff * b.im
      b.y -= dy * diff * b.im
    }

    const apart = (a: Pt, b: Pt, minD: number) => {
      const dx = b.x - a.x
      const dy = b.y - a.y
      const d = Math.hypot(dx, dy) || 1e-6
      if (d >= minD) return
      const w = a.im + b.im
      if (!w) return
      const diff = (d - minD) / (d * w)
      a.x += dx * diff * a.im
      a.y += dy * diff * a.im
      b.x -= dx * diff * b.im
      b.y -= dy * diff * b.im
    }

    const tether = (A: Pt, p: Pt, maxD: number) => {
      const dx = p.x - A.x
      const dy = p.y - A.y
      const d = Math.hypot(dx, dy)
      if (d > maxD && d > 0) {
        p.x = A.x + (dx / d) * maxD
        p.y = A.y + (dy / d) * maxD
      }
    }

    const grabPoint = (t: number, lx: number) => {
      const P = pts[iP]
      const B = pts[iB]
      const len = Math.hypot(B.x - P.x, B.y - P.y) || 1
      const ux = (B.x - P.x) / len
      const uy = (B.y - P.y) / len
      return { x: P.x + ux * t * len + uy * lx, y: P.y + uy * t * len - ux * lx }
    }

    const keepIn = () => {
      const P = pts[iP]
      const B = pts[iB]
      const padX = 10
      const padBottom = 6
      const hw = G.hW / 2
      if (W <= G.hW + padX * 2 || H <= G.hH + padBottom * 2) return
      for (const t of [-G.slotY / G.stick, 1]) {
        for (const side of [-1, 1]) {
          const len = Math.hypot(B.x - P.x, B.y - P.y) || 1
          const ux = (B.x - P.x) / len
          const uy = (B.y - P.y) / len
          const cxp = P.x + ux * t * len + uy * side * hw
          const cyp = P.y + uy * t * len - ux * side * hw
          const dx = Math.max(0, padX - cxp) + Math.min(0, W - padX - cxp)
          const dy = Math.max(0, padX - cyp) + Math.min(0, H - padBottom - cyp)
          if (!dx && !dy) continue
          const den = (1 - t) * (1 - t) + t * t
          P.x += (dx * (1 - t)) / den
          P.y += (dy * (1 - t)) / den
          B.x += (dx * t) / den
          B.y += (dy * t) / den
        }
      }
    }

    const stepPhysics = (h: number, settling: boolean) => {
      const ropeIm = 1 / 0.15
      for (let i = 0; i < pts.length; i++) pts[i].im = ropeIm
      pts[iP].im = 1
      pts[iB].im = 1
      const LA = pts[0]
      const RA = pts[iRA]
      LA.im = 0
      RA.im = 0
      LA.x = LA.px = G.cx - G.spread
      LA.y = LA.py = G.ay
      RA.x = RA.px = G.cx + G.spread
      RA.y = RA.py = G.ay

      const g = 11.5 * H
      const c = settling ? 12 : 3.4
      const keep = Math.exp(-c * h)
      const maxStep = H * 0.04
      for (const p of pts) {
        if (p.im === 0) continue
        let vx = (p.x - p.px) * keep
        let vy = (p.y - p.py) * keep
        const sp = Math.hypot(vx, vy)
        if (sp > maxStep) {
          vx *= maxStep / sp
          vy *= maxStep / sp
        }
        p.px = p.x
        p.py = p.y
        p.x += vx
        p.y += vy + g * h * h
      }

      if (!settling && !drag && over > 0.001) {
        const B = pts[iB]
        B.x += (ptrX - B.x) * 8.5 * over * h * h
      }
      if (drag) {
        const P = pts[iP]
        const B = pts[iB]
        const gp = grabPoint(drag.t, drag.lx)
        const f = 1 - Math.exp(-20 * h)
        const dX = (drag.tx - gp.x) * f
        const dY = (drag.ty - gp.y) * f
        const t = drag.t
        const den = (1 - t) * (1 - t) + t * t
        P.x += (dX * (1 - t)) / den
        P.y += (dY * (1 - t)) / den
        B.x += (dX * t) / den
        B.y += (dY * t) / den
      }

      const iters = 12
      const kIter = 1 - Math.pow(0.88, 1 / iters)
      const reach = 1.28
      for (let it = 0; it < iters; it++) {
        for (let k = 0; k < N; k++) {
          soft(pts[leftIdx[k]], pts[leftIdx[k + 1]], G.segL, kIter)
          soft(pts[rightIdx[k]], pts[rightIdx[k + 1]], G.segL, kIter)
        }
        satisfy(pts[iJ], pts[iP], G.clipLen)
        satisfy(pts[iP], pts[iB], G.stick)
        for (let k = 1; k <= N; k++) {
          tether(LA, pts[leftIdx[k]], k * G.segL * reach)
          tether(RA, pts[rightIdx[k]], k * G.segL * reach)
        }
        satisfy(pts[leftIdx[N - 1]], pts[rightIdx[N - 1]], 0)
        apart(pts[iJ], pts[iB], G.minJB)
        apart(pts[leftIdx[N - 1]], pts[iP], G.minSP)
        apart(pts[rightIdx[N - 1]], pts[iP], G.minSP)
        satisfy(pts[iJ], pts[iP], G.clipLen)
        satisfy(pts[iP], pts[iB], G.stick)
        keepIn()
      }
    }

    const settle = () => {
      place()
      for (let i = 0; i < 600; i++) stepPhysics(SUB, true)
      for (const p of pts) {
        p.px = p.x
        p.py = p.y
      }
    }

    const replayStats = () => {
      const fills = statsRef.current?.querySelectorAll<HTMLElement>('[data-fill]')
      fills?.forEach((f, i) => {
        f.style.transition = 'none'
        f.style.transform = 'scaleX(0)'
        void f.offsetWidth
        f.style.transition = `transform 850ms cubic-bezier(0.2, 0.8, 0.2, 1) ${120 + i * 90}ms`
        f.style.transform = ''
      })
    }

    const flipCard = (sign = 1) => {
      cardSt.flipT += 180 * sign
      const B = pts[iB]
      B.px -= sign * 12
      if (prefersReducedMotion) {
        cardSt.flip = cardSt.flipT
        cardSt.flipV = 0
      }
      const nextBack = Math.round(cardSt.flipT / 180) % 2 !== 0
      setIsBackFace(nextBack)
    }

    flipFnRef.current = flipCard

    const smoothCurve = (e: number[][], first: boolean) => {
      if (first) ctx.moveTo(e[0][0], e[0][1])
      else ctx.lineTo(e[0][0], e[0][1])
      for (let i = 1; i < e.length - 1; i++) {
        ctx.quadraticCurveTo(e[i][0], e[i][1], (e[i][0] + e[i + 1][0]) / 2, (e[i][1] + e[i + 1][1]) / 2)
      }
      ctx.lineTo(e[e.length - 1][0], e[e.length - 1][1])
    }

    const drawStrapHalf = (
      list: Pt[],
      width: number,
      sMerge: number,
      sFull: number,
      strapColor: string,
    ) => {
      const n = list.length
      const L: number[][] = []
      const R: number[][] = []
      const fade: number[] = []
      const sUp: number[] = new Array(n)
      sUp[n - 1] = 0
      for (let i = n - 2; i >= 0; i--) {
        sUp[i] = sUp[i + 1] + Math.hypot(list[i + 1].x - list[i].x, list[i + 1].y - list[i].y)
      }
      for (let i = 0; i < n; i++) {
        const a = list[Math.max(0, i - 1)]
        const b = list[Math.min(n - 1, i + 1)]
        const tx = b.x - a.x
        const ty = b.y - a.y
        const tl = Math.hypot(tx, ty) || 1
        const k = Math.max(0, Math.min(1, (sUp[i] - sMerge) / Math.max(1e-3, sFull - sMerge)))
        const fd = k * k * (3 - 2 * k)
        fade.push(fd)
        const nx = -ty / tl
        const ny = tx / tl
        const hw = (width / 2) * (0.9 + 0.1 * fd)
        L.push([list[i].x + nx * hw, list[i].y + ny * hw])
        R.push([list[i].x - nx * hw, list[i].y - ny * hw])
      }
      ctx.beginPath()
      smoothCurve(L, true)
      smoothCurve([...R].reverse(), false)
      ctx.closePath()
      ctx.fillStyle = strapColor
      ctx.fill()

      const g = ctx.createLinearGradient(list[0].x, list[0].y, list[n - 1].x, list[n - 1].y)
      g.addColorStop(0, 'rgba(255,255,255,0.14)')
      g.addColorStop(0.55, 'rgba(255,255,255,0.06)')
      g.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.beginPath()
      smoothCurve(
        L.map((l, i) => [l[0] + (R[i][0] - l[0]) * 0.3, l[1] + (R[i][1] - l[1]) * 0.3]),
        true,
      )
      ctx.strokeStyle = g
      ctx.lineWidth = width * 0.22
      ctx.lineJoin = 'round'
      ctx.stroke()
    }

    const drawHardware = (ang: number) => {
      const J = pts[iJ]
      const P = pts[iP]
      const Sl = pts[leftIdx[N - 1]]
      const Sr = pts[rightIdx[N - 1]]
      const s = G.s
      const L = Math.hypot(P.x - J.x, P.y - J.y) || 1
      const ux = (P.x - J.x) / L
      const uy = (P.y - J.y) / L
      const clipAng = Math.atan2(uy, ux) - Math.PI / 2

      const cobalt = '#3B78F2'
      const light = mixColor(cobalt, '#FFFFFF', 0.65)
      const dark = mixColor(cobalt, '#0B1230', 0.48)

      // Split ring threads cleanly FROM the jump ring (T) DOWN OVER the card's top border INTO the slot center (Bt = P + down * 3*s)
      const T = { x: J.x + ux * 0.24 * L, y: J.y + uy * 0.24 * L }
      const cs = Math.cos(ang)
      const sn = Math.sin(ang)
      const Bt = { x: P.x - sn * 3 * s, y: P.y + cs * 3 * s }
      const ry = Math.max(6 * s, Math.hypot(Bt.x - T.x, Bt.y - T.y) / 2)
      const rx = Math.max(5.5 * s, ry * 0.48)
      const ringW = Math.max(3.2, 4.4 * s)
      const ringAng = Math.atan2(Bt.y - T.y, Bt.x - T.x) - Math.PI / 2

      const wire = (target: CanvasRenderingContext2D, a0: number, a1: number, shade: number) => {
        target.lineCap = 'round'
        target.beginPath()
        target.ellipse(0, 0, rx, ry, 0, a0, a1)
        target.strokeStyle = mixColor(dark, '#0B1230', shade)
        target.lineWidth = ringW
        target.stroke()

        target.beginPath()
        target.ellipse(0, 0, rx, ry, 0, a0, a1)
        target.strokeStyle = mixColor(cobalt, '#0B1230', shade * 0.85)
        target.lineWidth = ringW * 0.62
        target.stroke()

        target.beginPath()
        target.ellipse(0, 0, rx, ry, 0, a0 + 0.14, a1 - 0.14)
        target.strokeStyle = `rgba(255,255,255,${(0.78 * (1 - shade)).toFixed(2)})`
        target.lineWidth = ringW * 0.22
        target.stroke()
      }

      // Rear shaded right half goes behind the card top edge (on ctx)
      ctx.save()
      ctx.translate((T.x + Bt.x) / 2, (T.y + Bt.y) / 2)
      ctx.rotate(ringAng)
      wire(ctx, -Math.PI / 2, Math.PI / 2, 0.32)
      ctx.restore()

      // Front bright left arc + cast shadow sits IN FRONT of card top rim, diving right INTO the recessed slot at Bt (on fctx)
      fctx.save()
      fctx.translate((T.x + Bt.x) / 2, (T.y + Bt.y) / 2)
      fctx.rotate(ringAng)
      fctx.save()
      fctx.shadowColor = 'rgba(15, 28, 66, 0.32)'
      fctx.shadowBlur = 3.2 * s * dpr
      fctx.shadowOffsetX = 1.6 * s * dpr
      fctx.shadowOffsetY = 2 * s * dpr
      wire(fctx, Math.PI / 2, Math.PI * 1.5, 0)
      fctx.restore()
      fctx.restore()

      // Draw crimp & jump ring on foreground canvas so clasp sits seamlessly atop strap + split ring
      fctx.save()
      fctx.translate(J.x, J.y)
      fctx.rotate(clipAng)
      const strapW = G.strapW
      const sx = (Sl.x + Sr.x) / 2 - J.x
      const sy = (Sl.y + Sr.y) / 2 - J.y
      const stemLen = Math.hypot(sx, sy) || 1
      const tabLen = Math.min(stemLen, strapW * 0.25)

      fctx.save()
      fctx.rotate(-clipAng)
      fctx.rotate(Math.atan2(sy, sx) + Math.PI / 2)
      fctx.fillStyle = '#232E4B'
      roundedRect(fctx, -strapW / 2, -tabLen, strapW, tabLen + 0.05 * L, strapW * 0.15)
      fctx.fill()
      fctx.restore()

      // Jump ring linking crimp cap to split ring
      fctx.lineWidth = Math.max(2, 0.04 * L)
      fctx.strokeStyle = dark
      fctx.beginPath()
      fctx.ellipse(0, 0.23 * L, 0.062 * L, 0.075 * L, 0, 0, Math.PI * 2)
      fctx.stroke()
      fctx.lineWidth = Math.max(1.2, 0.02 * L)
      fctx.strokeStyle = light
      fctx.beginPath()
      fctx.ellipse(0, 0.23 * L, 0.062 * L, 0.075 * L, 0, Math.PI * 0.85, Math.PI * 1.65)
      fctx.stroke()

      // Metal crimp cap
      const cw = strapW * 1.58
      const ch = 0.23 * L
      const metal = fctx.createLinearGradient(-cw / 2, 0, cw / 2, 0)
      metal.addColorStop(0, light)
      metal.addColorStop(0.35, cobalt)
      metal.addColorStop(0.75, '#2550B5')
      metal.addColorStop(1, dark)
      fctx.fillStyle = metal
      roundedRect(fctx, -cw / 2, -0.03 * L, cw, ch, 0.06 * L)
      fctx.fill()
      fctx.strokeStyle = 'rgba(255,255,255,0.48)'
      fctx.lineWidth = Math.max(1, 0.015 * L)
      roundedRect(fctx, -cw / 2 + 0.03 * L, -0.03 * L + 0.03 * L, cw - 0.06 * L, ch - 0.06 * L, 0.04 * L)
      fctx.stroke()
      fctx.restore()
    }

    const drawCanvas = (ang: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      fctx.clearRect(0, 0, W, H)

      const left = leftIdx.map((i) => pts[i])
      const right = rightIdx.map((i) => pts[i])
      const J = left[left.length - 1]
      const S = left[left.length - 2]
      const stem = Math.hypot(S.x - J.x, S.y - J.y)
      const lx = left[left.length - 3].x - S.x
      const ly = left[left.length - 3].y - S.y
      const rx = right[right.length - 3].x - S.x
      const ry = right[right.length - 3].y - S.y
      const c = (lx * rx + ly * ry) / ((Math.hypot(lx, ly) * Math.hypot(rx, ry)) || 1)
      const half = Math.acos(Math.max(-1, Math.min(1, c))) / 2
      const crotch = stem + Math.min(4 * G.strapW, G.strapW / 2 / Math.max(0.05, Math.sin(half)))
      const sMerge = crotch + 0.5 * G.strapW
      const sFull = sMerge + 2.5 * G.strapW

      // Soft shadow beneath straps
      ctx.save()
      ctx.shadowColor = 'rgba(20, 32, 68, 0.16)'
      ctx.shadowBlur = 12 * G.s * dpr
      ctx.shadowOffsetX = 6 * G.s * dpr
      ctx.shadowOffsetY = 10 * G.s * dpr
      ctx.lineWidth = G.strapW
      ctx.lineJoin = 'round'
      ctx.strokeStyle = 'rgba(35, 46, 75, 0.02)'
      ctx.beginPath()
      ctx.moveTo(left[0].x, left[0].y)
      for (let i = 1; i < left.length; i++) ctx.lineTo(left[i].x, left[i].y)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(right[0].x, right[0].y)
      for (let i = 1; i < right.length; i++) ctx.lineTo(right[i].x, right[i].y)
      ctx.stroke()
      ctx.restore()

      drawStrapHalf(left, G.strapW, sMerge, sFull, '#232E4B')
      drawStrapHalf(right, G.strapW, sMerge, sFull, '#232E4B')
      drawHardware(ang)
    }

    const hitCard = (x: number, y: number, pad = 6) => {
      const P = pts[iP]
      const B = pts[iB]
      const len = Math.hypot(B.x - P.x, B.y - P.y) || 1
      const ux = (B.x - P.x) / len
      const uy = (B.y - P.y) / len
      const dx = x - P.x
      const dy = y - P.y
      const lx = dx * uy - dy * ux
      const ly = dx * ux + dy * uy
      if (Math.abs(lx) <= G.hW / 2 + pad && ly >= -G.slotY - pad && ly <= G.stick + pad) {
        return { t: Math.max(0.02, Math.min(1, ly / G.stick)), lx }
      }
      return null
    }

    const localCoords = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect()
      const kx = r.width > 0 ? W / r.width : 1
      const ky = r.height > 0 ? H / r.height : 1
      return [(e.clientX - r.left) * kx, (e.clientY - r.top) * ky] as const
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      const [x, y] = localCoords(e)
      ptrX = x
      ptrY = y
      inside = true
      lastMove = performance.now()
      const hit = hitCard(x, y, 8)
      if (!hit) return
      drag = {
        t: hit.t,
        lx: hit.lx,
        tx: x,
        ty: y,
        startX: x,
        startY: y,
        moved: false,
        pointerId: e.pointerId,
      }
      setIsDragging(true)
      try {
        stage.setPointerCapture(e.pointerId)
      } catch {
        // Ignore capture failure on synthetic pointers
      }
    }

    const onMove = (e: PointerEvent) => {
      const [x, y] = localCoords(e)
      ptrX = x
      ptrY = y
      inside = true
      lastMove = performance.now()
      overTarget = 1
      if (drag) {
        drag.tx = x
        drag.ty = y
        if (Math.hypot(x - drag.startX, y - drag.startY) > 7) {
          drag.moved = true
        }
        return
      }
      if (!prefersReducedMotion && e.pointerType === 'mouse') {
        stage.style.cursor = hitCard(x, y) ? 'grab' : 'default'
      }
    }

    const onUp = (e: PointerEvent) => {
      if (!drag) return
      const wasMoved = drag.moved
      const clickX = drag.startX
      const P = pts[iP]
      try {
        stage.releasePointerCapture(e.pointerId)
      } catch {
        // Ignore
      }
      drag = null
      setIsDragging(false)
      if (!wasMoved) {
        const sign = clickX >= P.x ? 1 : -1
        flipCard(sign)
      }
    }

    const onLeave = () => {
      inside = false
      if (!drag) overTarget = 0
    }

    const syncSize = () => {
      const w = stage.offsetWidth
      const h = stage.offsetHeight
      if (!w || !h) return
      W = w
      H = h
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      frontCanvas.width = Math.round(W * dpr)
      frontCanvas.height = Math.round(H * dpr)
      G = computeGeom()
      setSizeBox((prev) => (prev.w === G.hW && prev.h === G.hH ? prev : { w: G.hW, h: G.hH }))
      settle()
    }

    const frame = (now: number) => {
      if (!visible) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(frame)
      const dt = last < 0 ? 0 : Math.min((now - last) / 1000, 1 / 20)
      last = now

      over += (overTarget - over) * (1 - Math.exp(-dt * 6))
      if (!prefersReducedMotion) {
        acc += dt
        let steps = 0
        while (acc >= SUB && steps < 24) {
          stepPhysics(SUB, false)
          acc -= SUB
          steps++
        }
        if (steps >= 24) acc = 0
      }

      const P = pts[iP]
      const B = pts[iB]
      const ang = Math.atan2(B.y - P.y, B.x - P.x) - Math.PI / 2

      // 3D holographic tilt + auto showcase cycle
      cardSt.idleT += dt
      const pointerOverCard = inside && !!hitCard(ptrX, ptrY, 10)
      const userActive =
        drag !== null || (inside && (now - lastMove < 2400 || pointerOverCard))
      const auto = !userActive && !prefersReducedMotion

      let u = 0
      let v = 0
      let sheenMix = 0

      if (auto) {
        if (!cardSt.wasAuto) cardSt.autoT = 0
        const cycle = 7.6
        const prev = cardSt.autoT
        cardSt.autoT += dt
        if (cardSt.autoT >= cycle) cardSt.autoT -= cycle
        if (prev < 2.2 && cardSt.autoT >= 2.2 && Math.round(cardSt.flipT / 180) % 2 === 0) {
          flipCard(1)
        } else if (prev < 5.4 && cardSt.autoT >= 5.4 && Math.round(cardSt.flipT / 180) % 2 !== 0) {
          flipCard(-1)
        }
        if (cardSt.autoT > 2.5 && cardSt.autoT < 5.3) {
          const f = (cardSt.autoT - 2.5) / 2.8
          sheenMix = Math.sin(Math.PI * f)
          u = -0.6 + 1.2 * f
          v = -0.2 + 0.35 * Math.sin(Math.PI * f)
        }
      } else if (pointerOverCard || drag) {
        sheenMix = 1
        u = Math.max(-1, Math.min(1, (ptrX - P.x) / (G.hW / 2)))
        v = Math.max(-1, Math.min(1, (ptrY - (P.y + G.stick * 0.5)) / (G.hH / 2)))
      }
      cardSt.wasAuto = auto

      const idleYaw = prefersReducedMotion ? 0 : 3.2 * Math.sin(cardSt.idleT * 1.45 + 0.7)
      const idlePitch = prefersReducedMotion ? 0 : 1.1 * Math.sin(cardSt.idleT * 1.1 + 1.9)
      const velYaw = (P.x - P.px) * 1.3
      const tyT = idleYaw + velYaw + u * 12
      const txT = idlePitch - v * 10

      const wrap = Math.round(cardSt.flipT / 360) * 360
      if (wrap !== 0) {
        cardSt.flipT -= wrap
        cardSt.flip -= wrap
      }

      if (prefersReducedMotion) {
        cardSt.flip = cardSt.flipT
        cardSt.flipV = 0
        cardSt.tx = 0
        cardSt.ty = 0
      } else {
        const sub3d = Math.max(1, Math.ceil(dt / (1 / 240)))
        const h = dt / sub3d
        for (let i = 0; i < sub3d; i++) {
          cardSt.flipV += (-64 * (cardSt.flip - cardSt.flipT) - 16 * cardSt.flipV) * h
          cardSt.flip += cardSt.flipV * h
          cardSt.txV += (-170 * (cardSt.tx - txT) - 22 * cardSt.txV) * h
          cardSt.tx += cardSt.txV * h
          cardSt.tyV += (-170 * (cardSt.ty - tyT) - 22 * cardSt.tyV) * h
          cardSt.ty += cardSt.tyV * h
        }
      }

      const frontVisible = Math.cos(((cardSt.flip + cardSt.ty) * Math.PI) / 180) > 0
      if (frontVisible && !cardSt.front && !prefersReducedMotion) replayStats()
      cardSt.front = frontVisible

      drawCanvas(ang)

      if (holderWrapRef.current) {
        holderWrapRef.current.style.transform = `translate3d(${P.x.toFixed(2)}px, ${P.y.toFixed(2)}px, 0) rotate(${ang.toFixed(4)}rad)`
      }
      if (card3dRef.current) {
        card3dRef.current.style.transform = `rotateX(${cardSt.tx.toFixed(2)}deg) rotateY(${(cardSt.flip + cardSt.ty).toFixed(2)}deg)`
      }

      const fs = Math.sin((cardSt.flip * Math.PI) / 180)
      const drift = 12 * Math.sin(cardSt.idleT * 0.9) + 6 * Math.sin(cardSt.idleT * 0.5)
      const pos = Math.max(0, Math.min(100, 50 + (cardSt.ty / 12) * 35 + fs * 30 + drift))
      const posY = Math.max(0, Math.min(100, 50 - (cardSt.tx / 12) * 25 + drift * 0.45))

      if (sheenFrontRef.current) {
        sheenFrontRef.current.style.opacity = String(0.14 + sheenMix * 0.24)
        sheenFrontRef.current.style.backgroundPosition = `${pos}% ${posY}%`
      }
      if (glareFrontRef.current) {
        glareFrontRef.current.style.opacity = String(sheenMix * 0.36)
        glareFrontRef.current.style.backgroundPosition = `${pos}% ${posY}%`
      }
      if (holoBackRef.current) {
        holoBackRef.current.style.backgroundPosition = `${pos}% ${posY}%`
      }
      if (glareBackRef.current) {
        glareBackRef.current.style.opacity = String(0.16 + sheenMix * 0.28)
        glareBackRef.current.style.backgroundPosition = `${100 - pos}% ${posY}%`
      }
    }

    const ro = new ResizeObserver(syncSize)
    ro.observe(stage)
    syncSize()

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) {
        last = -1
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(stage)
    raf = requestAnimationFrame(frame)

    stage.addEventListener('pointerdown', onDown)
    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      stage.removeEventListener('pointerdown', onDown)
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [prefersReducedMotion])

  const cardW = sizeBox.w
  const cardH = sizeBox.h
  const scale = cardW / 260
  const px = (v: number) => `${(v * scale).toFixed(2)}px`
  const slotOffset = 18 * scale

  return (
    <div className="lanyard-badge-root">
      <div
        ref={stageRef}
        className={`lanyard-badge-stage${isDragging ? ' is-dragging' : ''}`}
      >
        <canvas ref={canvasRef} className="lanyard-rope-canvas" aria-hidden="true" />
        <canvas ref={frontCanvasRef} className="lanyard-front-canvas" aria-hidden="true" />

        {/* Hanging DOM 3D Card attached precisely at rope joint P */}
        <div
          ref={holderWrapRef}
          className="lanyard-holder-pivot"
          style={{ width: cardW, height: cardH }}
        >
          <div
            className="lanyard-card-offset"
            style={{
              left: -cardW / 2,
              top: -slotOffset,
              width: cardW,
              height: cardH,
            }}
          >
            <div ref={card3dRef} className="lanyard-card-3d">
              {/* FRONT FACE — HoloFlipBadge Design + Waving Astronaut GIF + Punched Frosted Sleeve */}
              <div className="lanyard-face lanyard-face--front" style={{ borderRadius: px(16) }}>
                <div
                  className="lanyard-sleeve-holes"
                  style={{ top: px(14), left: px(14), right: px(14), height: px(8) }}
                  aria-hidden="true"
                >
                  <span className="lanyard-hole" style={{ width: px(8), height: px(8) }} />
                  <span className="lanyard-slot" style={{ width: px(40), height: px(8) }} />
                  <span className="lanyard-hole" style={{ width: px(8), height: px(8) }} />
                </div>
                <div className="lanyard-keyline" style={{ inset: px(6), borderRadius: px(11) }} />

                <div className="lanyard-front-head" style={{ top: px(32), left: px(16), right: px(16) }}>
                  <span className="lanyard-card-name" style={{ fontSize: px(15) }}>
                    PRAKASH A
                  </span>
                  <span className="lanyard-stars" aria-label="5 stars">
                    {Array.from({ length: 5 }, (_, i) => (
                      <svg key={i} viewBox="0 0 12 12" width={px(9)} height={px(9)} aria-hidden="true">
                        <path
                          d="M6 0.8 7.5 4.2 11.2 4.6 8.4 7.1 9.2 10.8 6 8.9 2.8 10.8 3.6 7.1 0.8 4.6 4.5 4.2Z"
                          fill="#1E1B22"
                        />
                      </svg>
                    ))}
                  </span>
                </div>

                {/* Artwork Window: Deep Aurora Sky + Animated Waving Astronaut GIF */}
                <div
                  className="lanyard-art-window"
                  style={{
                    left: px(14),
                    top: px(54),
                    width: px(232),
                    height: px(164),
                    borderRadius: px(9),
                  }}
                >
                  <AuroraBackdrop uid={uid} />
                  <img
                    src={`${BASE_ASSETS}astronaut/${
                      prefersReducedMotion ? 'astronaut-wave-static.webp' : 'astronaut-wave.gif'
                    }`}
                    alt="Animated waving astronaut on Prakash A creator ID card"
                    className="lanyard-wave-gif"
                    draggable={false}
                  />
                </div>

                {/* Role Pill Bar */}
                <div
                  className="lanyard-role-bar"
                  style={{
                    left: px(14),
                    top: px(225),
                    width: px(232),
                    height: px(22),
                    borderRadius: px(6),
                    paddingInline: px(8),
                  }}
                >
                  <span className="lanyard-caps-text" style={{ fontSize: px(7.5) }}>
                    EDITOR · DEVELOPER
                  </span>
                  <BrandP className="lanyard-brand-mark" />
                </div>

                {/* Animated Stat Bars */}
                <div ref={statsRef} className="lanyard-stats-group" style={{ top: px(257), left: px(16), right: px(16), gap: px(8) }}>
                  {BADGE_STATS.map((s) => (
                    <div key={s.label} className="lanyard-stat-row">
                      <span className="lanyard-stat-label" style={{ fontSize: px(7.2) }}>
                        {s.label}
                      </span>
                      <div className="lanyard-stat-track" style={{ height: px(4.5) }}>
                        <div
                          data-fill=""
                          className="lanyard-stat-fill"
                          style={{ width: `${s.value}%` }}
                        />
                      </div>
                      <span className="lanyard-stat-val" style={{ fontSize: px(8.5) }}>
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="lanyard-footer-rule" style={{ top: px(326), left: px(16), right: px(16) }} />
                <div className="lanyard-front-foot" style={{ top: px(336), left: px(16), right: px(16), fontSize: px(7) }}>
                  <span className="lanyard-caps-text">ID · 008</span>
                  <span className="lanyard-illus">Illus. COSMIC</span>
                </div>

                <div ref={sheenFrontRef} className="lanyard-holo-sheen" aria-hidden="true" />
                <div ref={glareFrontRef} className="lanyard-glare" aria-hidden="true" />
                <div className="lanyard-sleeve-gloss" aria-hidden="true" />
              </div>

              {/* BACK FACE — Merged ID 2 Full-Portrait Card + Holographic Studio Pass (Zero Phone Number) */}
              <div className="lanyard-face lanyard-face--back" style={{ borderRadius: px(16) }}>
                <div ref={holoBackRef} className="lanyard-holo-foil" aria-hidden="true" />
                <div
                  className="lanyard-sleeve-holes"
                  style={{ top: px(14), left: px(14), right: px(14), height: px(8) }}
                  aria-hidden="true"
                >
                  <span className="lanyard-hole" style={{ width: px(8), height: px(8) }} />
                  <span className="lanyard-slot" style={{ width: px(40), height: px(8) }} />
                  <span className="lanyard-hole" style={{ width: px(8), height: px(8) }} />
                </div>
                <div className="lanyard-keyline" style={{ inset: px(6), borderRadius: px(11) }} />

                <div className="lanyard-back-head" style={{ top: px(32), left: px(16), right: px(16) }}>
                  <span className="lanyard-caps-text" style={{ fontSize: px(7.2) }}>
                    CREATOR PASS
                  </span>
                  <span className="lanyard-caps-text" style={{ fontSize: px(7.2), opacity: 0.72 }}>
                    008
                  </span>
                </div>

                {/* ID 2 Portrait Pass Insert */}
                <div
                  className="lanyard-portrait-card"
                  style={{
                    left: px(14),
                    top: px(54),
                    width: px(232),
                    height: px(258),
                    borderRadius: px(10),
                  }}
                >
                  <div className="lanyard-portrait-sky" aria-hidden="true" />
                  <img
                    src={`${BASE_ASSETS}astronaut/${
                      prefersReducedMotion ? 'astronaut-wave-static.webp' : 'astronaut-wave.gif'
                    }`}
                    alt="Waving astronaut mascot on creator pass back"
                    className="lanyard-portrait-gif"
                    draggable={false}
                  />
                  <div className="lanyard-portrait-caption">
                    <strong style={{ fontSize: px(12.5) }}>PRAKASH A</strong>
                    <span style={{ fontSize: px(8.2) }}>Video Editing &amp; Motion Graphics</span>
                    <span style={{ fontSize: px(7.6) }}>B.E. CSD · Chennai · 30K+ @cosmic-ae</span>
                  </div>
                </div>

                <div className="lanyard-front-foot" style={{ top: px(332), left: px(16), right: px(16), fontSize: px(7.2) }}>
                  <span className="lanyard-caps-text">AFTER EFFECTS · MOTION</span>
                  <BrandP className="lanyard-brand-mark" />
                </div>

                <div ref={glareBackRef} className="lanyard-glare" aria-hidden="true" />
                <div className="lanyard-sleeve-gloss" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="lanyard-controls-bar">
        <span className="lanyard-hint">Drag to swing · Click card to flip</span>
        <button
          type="button"
          className="lanyard-flip-btn"
          aria-pressed={isBackFace}
          onClick={() => flipFnRef.current(1)}
        >
          {isBackFace ? 'Show front ID' : 'Flip pass'}
        </button>
      </div>
    </div>
  )
}
