import React from 'react'
import { motion, type MotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

interface SpaceParticlesProps {
  stageFastX: MotionValue<number>
  stageFastY: MotionValue<number>
  stageTrailX: MotionValue<number>
  stageTrailY: MotionValue<number>
  stageAspectRef: React.RefObject<number>
  interactive: boolean
  isActive: boolean
}

type ParticleShape = 'mote' | 'pearl' | 'glint'
type ParticleTint = 'pearl' | 'sky' | 'gold' | 'lavender'

interface ParticleSpec {
  id: string
  /** Desktop left position inside hero-stage (%) */
  left: number
  /** Desktop top position inside hero-stage (%) */
  top: number
  /** Optional mobile (<=640px) left override (%) */
  mobileLeft?: number
  /** Optional mobile (<=640px) top override (%) */
  mobileTop?: number
  /** Diameter in px (2.5 - 6px) */
  size: number
  /** Parallax depth scalar */
  depth: number
  /** Max radial pointer repulsion offset in px */
  repelPx: number
  shape: ParticleShape
  tint: ParticleTint
  duration: number
  delay: number
  driftX: number
  driftY: number
  mobileVisible?: boolean
}

const TINTS: Record<ParticleTint, readonly [string, string, string]> = {
  pearl: ['#ffffff', 'rgba(248, 251, 255, 0.92)', 'rgba(255, 255, 255, 0.52)'],
  sky: ['#ffffff', '#d8f3ff', 'rgba(164, 224, 255, 0.42)'],
  gold: ['#fffdf5', '#ffefc8', 'rgba(253, 214, 130, 0.34)'],
  lavender: ['#fbf6ff', 'rgba(212, 198, 255, 0.78)', 'rgba(196, 181, 253, 0.32)'],
}

/**
 * 16 delicate micro-particles (3-5.5px) anchored along the orbital corridor,
 * strictly clear of PRAKASH A, astronaut visor/body, props, role tags, and islands.
 * 9 mobile-visible particles sit cleanly in outer sky pockets on <=640px.
 */
const PARTICLES: readonly ParticleSpec[] = [
  {
    id: 'm-orbit-ul-1',
    left: 27.4,
    top: 41.2,
    size: 3.5,
    depth: 18,
    repelPx: 18,
    shape: 'mote',
    tint: 'pearl',
    duration: 8.2,
    delay: -1.2,
    driftX: 3,
    driftY: -4,
  },
  {
    id: 'm-orbit-ul-2',
    left: 31.2,
    top: 43.8,
    mobileLeft: 8.5,
    mobileTop: 27.5,
    size: 5.0,
    depth: 22,
    repelPx: 22,
    shape: 'glint',
    tint: 'gold',
    duration: 9.4,
    delay: -3.1,
    driftX: 2.5,
    driftY: -3.5,
    mobileVisible: true,
  },
  {
    id: 'm-orbit-ml-1',
    left: 26.2,
    top: 49.5,
    mobileLeft: 6.8,
    mobileTop: 46.5,
    size: 4.0,
    depth: 24,
    repelPx: 20,
    shape: 'pearl',
    tint: 'sky',
    duration: 8.8,
    delay: -0.7,
    driftX: 3.5,
    driftY: -3,
    mobileVisible: true,
  },
  {
    id: 'm-orbit-ml-2',
    left: 28.2,
    top: 54.2,
    mobileLeft: 10.2,
    mobileTop: 52.8,
    size: 3.0,
    depth: 17,
    repelPx: 16,
    shape: 'mote',
    tint: 'lavender',
    duration: 10.1,
    delay: -4.4,
    driftX: 2.5,
    driftY: -3,
    mobileVisible: true,
  },
  {
    id: 'm-orbit-ll-1',
    left: 36.5,
    top: 68.8,
    size: 4.5,
    depth: 23,
    repelPx: 21,
    shape: 'pearl',
    tint: 'pearl',
    duration: 9.1,
    delay: -2.5,
    driftX: 3,
    driftY: -4,
  },
  {
    id: 'm-orbit-ll-2',
    left: 37.4,
    top: 72.2,
    mobileLeft: 49.5,
    mobileTop: 72.8,
    size: 5.0,
    depth: 25,
    repelPx: 22,
    shape: 'glint',
    tint: 'sky',
    duration: 8.5,
    delay: -5.2,
    driftX: 2.5,
    driftY: -3.5,
    mobileVisible: true,
  },
  {
    id: 'm-trough-1',
    left: 41.8,
    top: 76.8,
    size: 3.5,
    depth: 21,
    repelPx: 19,
    shape: 'mote',
    tint: 'lavender',
    duration: 9.8,
    delay: -1.9,
    driftX: 3,
    driftY: -3,
  },
  {
    id: 'm-trough-2',
    left: 48.6,
    top: 78.2,
    mobileLeft: 55.8,
    mobileTop: 70.6,
    size: 4.0,
    depth: 24,
    repelPx: 20,
    shape: 'pearl',
    tint: 'pearl',
    duration: 8.6,
    delay: -3.8,
    driftX: 2.5,
    driftY: -4,
    mobileVisible: true,
  },
  {
    id: 'm-trough-3',
    left: 54.8,
    top: 76.2,
    size: 3.0,
    depth: 19,
    repelPx: 17,
    shape: 'mote',
    tint: 'sky',
    duration: 10.6,
    delay: -0.4,
    driftX: 3,
    driftY: -3,
  },
  {
    id: 'm-orbit-lr-1',
    left: 61.4,
    top: 66.2,
    mobileLeft: 78.5,
    mobileTop: 70.8,
    size: 4.0,
    depth: 22,
    repelPx: 20,
    shape: 'pearl',
    tint: 'pearl',
    duration: 9.0,
    delay: -2.1,
    driftX: -3,
    driftY: -3.5,
    mobileVisible: true,
  },
  {
    id: 'm-orbit-mr-1',
    left: 61.8,
    top: 52.8,
    mobileLeft: 90.5,
    mobileTop: 58.2,
    size: 4.5,
    depth: 23,
    repelPx: 21,
    shape: 'pearl',
    tint: 'gold',
    duration: 8.9,
    delay: -4.9,
    driftX: -3,
    driftY: -3.5,
    mobileVisible: true,
  },
  {
    id: 'm-orbit-mr-2',
    left: 65.4,
    top: 57.2,
    size: 3.0,
    depth: 18,
    repelPx: 17,
    shape: 'mote',
    tint: 'sky',
    duration: 10.2,
    delay: -1.5,
    driftX: -2.5,
    driftY: -3,
  },
  {
    id: 'm-orbit-mr-3',
    left: 71.2,
    top: 54.4,
    mobileLeft: 92.5,
    mobileTop: 36.5,
    size: 5.5,
    depth: 26,
    repelPx: 24,
    shape: 'glint',
    tint: 'pearl',
    duration: 8.0,
    delay: -6.0,
    driftX: -2.5,
    driftY: -4,
    mobileVisible: true,
  },
  {
    id: 'm-orbit-mr-4',
    left: 69.8,
    top: 61.8,
    size: 3.5,
    depth: 20,
    repelPx: 18,
    shape: 'mote',
    tint: 'lavender',
    duration: 9.5,
    delay: -2.8,
    driftX: -3,
    driftY: -3,
  },
  {
    id: 'm-sky-high-l',
    left: 35.6,
    top: 36.8,
    size: 3.0,
    depth: 15,
    repelPx: 15,
    shape: 'mote',
    tint: 'sky',
    duration: 10.8,
    delay: -3.4,
    driftX: 2.5,
    driftY: -2.5,
  },
  {
    id: 'm-sky-high-r',
    left: 60.6,
    top: 35.4,
    mobileLeft: 91.0,
    mobileTop: 27.2,
    size: 4.0,
    depth: 16,
    repelPx: 16,
    shape: 'pearl',
    tint: 'gold',
    duration: 9.7,
    delay: -5.5,
    driftX: -2.5,
    driftY: -3,
    mobileVisible: true,
  },
]

function computeFieldVector(
  px: number,
  py: number,
  tx: number,
  ty: number,
  nx: number,
  ny: number,
  tanX: number,
  tanY: number,
  aspect: number,
  spec: ParticleSpec,
) {
  const dx = (nx - px) * aspect
  const dy = ny - py
  const dist = Math.hypot(dx, dy)
  const radius = 0.30
  const parX = px * spec.depth
  const parY = py * spec.depth * 0.85

  if (dist >= radius) {
    return { x: parX, y: parY, s: 1 }
  }

  const t = 1 - dist / radius
  const falloff = t * t * (3 - 2 * t)
  const softDist = Math.hypot(dx, dy, 0.055)
  const wx = px - tx
  const wy = py - ty
  const tanProj = wx * tanX + wy * tanY

  return {
    x: parX + (dx / softDist) * falloff * spec.repelPx + (wx * 40 + tanX * tanProj * 34) * falloff,
    y: parY + (dy / softDist) * falloff * spec.repelPx + (wy * 40 + tanY * tanProj * 34) * falloff,
    s: 1 + falloff * 0.28,
  }
}

function ParticleNode({
  spec,
  stageFastX,
  stageFastY,
  stageTrailX,
  stageTrailY,
  stageAspectRef,
  interactive,
}: {
  spec: ParticleSpec
  stageFastX: MotionValue<number>
  stageFastY: MotionValue<number>
  stageTrailX: MotionValue<number>
  stageTrailY: MotionValue<number>
  stageAspectRef: React.RefObject<number>
  interactive: boolean
}) {
  const prefersReducedMotion = useReducedMotion()

  const nx = spec.left / 50 - 1
  const ny = spec.top / 50 - 1
  const ox = nx
  const oy = (ny - 0.14) * 1.8
  const oLen = Math.hypot(ox, oy) || 1
  const tanX = -oy / oLen
  const tanY = ox / oLen

  const targetX = useTransform([stageFastX, stageFastY, stageTrailX, stageTrailY], ([px, py, tx, ty]: number[]) => {
    if (!interactive || prefersReducedMotion) return 0
    return computeFieldVector(px, py, tx, ty, nx, ny, tanX, tanY, stageAspectRef.current || 1.78, spec).x
  })

  const targetY = useTransform([stageFastX, stageFastY, stageTrailX, stageTrailY], ([px, py, tx, ty]: number[]) => {
    if (!interactive || prefersReducedMotion) return 0
    return computeFieldVector(px, py, tx, ty, nx, ny, tanX, tanY, stageAspectRef.current || 1.78, spec).y
  })

  const targetScale = useTransform([stageFastX, stageFastY, stageTrailX, stageTrailY], ([px, py, tx, ty]: number[]) => {
    if (!interactive || prefersReducedMotion) return 1
    return computeFieldVector(px, py, tx, ty, nx, ny, tanX, tanY, stageAspectRef.current || 1.78, spec).s
  })

  const tier = Math.min(1, Math.max(0, (spec.depth - 15) / 12))
  const posSpring = {
    stiffness: Math.round(135 + tier * 60),
    damping: Math.round(18 + tier * 6),
    mass: Number((0.85 - tier * 0.4).toFixed(2)),
  }

  const x = useSpring(targetX, posSpring)
  const y = useSpring(targetY, posSpring)
  const scale = useSpring(targetScale, { stiffness: 200, damping: 22, mass: 0.4 })

  const [highlight, core, glow] = TINTS[spec.tint]

  const particleStyle = {
    '--p-left': `${spec.left}%`,
    '--p-top': `${spec.top}%`,
    ...(spec.mobileLeft !== undefined ? { '--p-left-m': `${spec.mobileLeft}%` } : {}),
    ...(spec.mobileTop !== undefined ? { '--p-top-m': `${spec.mobileTop}%` } : {}),
    '--p-size': `${spec.size}px`,
    '--p-hi': highlight,
    '--p-core': core,
    '--p-glow': glow,
    '--p-drift-x': `${spec.driftX}px`,
    '--p-drift-y': `${spec.driftY}px`,
    '--p-dur': `${spec.duration}s`,
    '--p-delay': `${spec.delay}s`,
  } as React.CSSProperties

  return (
    <motion.div
      className={`space-particle space-particle--${spec.shape}${spec.mobileVisible ? ' is-mobile-visible' : ''}`}
      style={{ ...particleStyle, x, y, scale }}
    >
      <div className="space-particle-inner">
        {spec.shape === 'glint' && (
          <svg className="space-glint-svg" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 1C12.9 8.2 15.8 11.1 23 12C15.8 12.9 12.9 15.8 12 23C11.1 15.8 8.2 12.9 1 12C8.2 11.1 11.1 8.2 12 1Z"
              fill={highlight}
            />
            <circle cx="12" cy="12" r="2.6" fill={core} />
          </svg>
        )}
      </div>
    </motion.div>
  )
}

export function SpaceParticles({
  stageFastX,
  stageFastY,
  stageTrailX,
  stageTrailY,
  stageAspectRef,
  interactive,
  isActive,
}: SpaceParticlesProps) {
  const prefersReducedMotion = useReducedMotion()
  const paused = !isActive || Boolean(prefersReducedMotion)

  return (
    <div className={`layer layer-particles${paused ? ' is-paused' : ''}`} aria-hidden="true">
      {PARTICLES.map((p) => (
        <ParticleNode
          key={p.id}
          spec={p}
          stageFastX={stageFastX}
          stageFastY={stageFastY}
          stageTrailX={stageTrailX}
          stageTrailY={stageTrailY}
          stageAspectRef={stageAspectRef}
          interactive={interactive}
        />
      ))}
    </div>
  )
}
