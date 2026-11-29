import React from 'react'
import { motion, type MotionValue, useReducedMotion, useTransform } from 'motion/react'

interface SpaceParticlesProps {
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
  interactive: boolean
  isActive: boolean
}

interface ParticleSpec {
  id: string
  /** Left position inside hero-stage (%) */
  left: number
  /** Top position inside hero-stage (%) */
  top: number
  /** Diameter in px */
  size: number
  /** Parallax depth scalar */
  depth: number
  /** 3D glossy sphere vs diamond crystal vs 4-point star sparkle */
  shape: 'orb' | 'spark' | 'diamond'
  /** Radial 3D studio palette stops: [specular, core, edgeGlow] */
  colors: readonly [string, string, string]
  duration: number
  delay: number
  drift: number
  mobileVisible?: boolean
}

/**
 * Curated orbital coordinates surrounding the astronaut and orbit ring,
 * deliberately keeping PRAKASH A letterforms, visor, palm, and pills unobstructed.
 */
const PARTICLES: readonly ParticleSpec[] = [
  // Glowing ruby crimson motes along outer orbit
  {
    id: 'p-ruby-left',
    left: 24.8,
    top: 47.2,
    size: 12,
    depth: 26,
    shape: 'orb',
    colors: ['#ffd6df', '#ff3b5c', 'rgba(255, 59, 92, 0.5)'],
    duration: 5.4,
    delay: 0.2,
    drift: 7,
    mobileVisible: true,
  },
  {
    id: 'p-ruby-upper-right',
    left: 63.2,
    top: 39.2,
    size: 10,
    depth: 22,
    shape: 'diamond',
    colors: ['#ffe2e8', '#f43f5e', 'rgba(244, 63, 94, 0.44)'],
    duration: 6.2,
    delay: 1.4,
    drift: 6,
    mobileVisible: true,
  },
  {
    id: 'p-coral-low',
    left: 33.4,
    top: 67.2,
    size: 11,
    depth: 29,
    shape: 'orb',
    colors: ['#ffe8df', '#ff5b49', 'rgba(255, 91, 73, 0.48)'],
    duration: 5.9,
    delay: 0.9,
    drift: 8,
  },

  // Warm sunlit amber / gold motes
  {
    id: 'p-amber-left-mid',
    left: 29.8,
    top: 58.2,
    size: 13,
    depth: 20,
    shape: 'spark',
    colors: ['#fffbeb', '#ffb703', 'rgba(255, 183, 3, 0.52)'],
    duration: 6.6,
    delay: 0.5,
    drift: 5,
    mobileVisible: true,
  },
  {
    id: 'p-amber-mid-right',
    left: 63.6,
    top: 57.5,
    size: 12,
    depth: 27,
    shape: 'orb',
    colors: ['#fff6d6', '#ffa200', 'rgba(255, 162, 0, 0.46)'],
    duration: 5.8,
    delay: 1.9,
    drift: 7,
    mobileVisible: true,
  },
  {
    id: 'p-amber-low-left',
    left: 21.5,
    top: 56.2,
    size: 9,
    depth: 18,
    shape: 'orb',
    colors: ['#fff7db', '#fbbf24', 'rgba(251, 191, 36, 0.42)'],
    duration: 7.0,
    delay: 2.3,
    drift: 6,
  },

  // Oceanic teal & cyan motes
  {
    id: 'p-teal-center-top',
    left: 34.8,
    top: 39.0,
    size: 11,
    depth: 23,
    shape: 'orb',
    colors: ['#e0fdfa', '#14b8a6', 'rgba(20, 184, 166, 0.48)'],
    duration: 6.1,
    delay: 0.7,
    drift: 6,
    mobileVisible: true,
  },
  {
    id: 'p-teal-left',
    left: 27.6,
    top: 51.4,
    size: 13,
    depth: 31,
    shape: 'diamond',
    colors: ['#ecfeff', '#06b6d4', 'rgba(6, 182, 212, 0.5)'],
    duration: 6.8,
    delay: 1.6,
    drift: 8,
    mobileVisible: true,
  },
  {
    id: 'p-cyan-bottom',
    left: 55.2,
    top: 74.2,
    size: 10,
    depth: 24,
    shape: 'orb',
    colors: ['#effbff', '#0ea5e9', 'rgba(14, 165, 233, 0.46)'],
    duration: 5.5,
    delay: 2.8,
    drift: 6,
  },

  // Pearlescent white & rose-magenta celestial glints
  {
    id: 'p-rose-left-orbit',
    left: 31.8,
    top: 43.2,
    size: 11,
    depth: 23,
    shape: 'spark',
    colors: ['#fff5fb', '#ff70c6', 'rgba(255, 112, 198, 0.48)'],
    duration: 5.2,
    delay: 1.1,
    drift: 5,
  },
  {
    id: 'p-pearl-right',
    left: 60.4,
    top: 32.8,
    size: 10,
    depth: 19,
    shape: 'orb',
    colors: ['#ffffff', '#dbeafe', 'rgba(255, 255, 255, 0.62)'],
    duration: 6.4,
    delay: 2.1,
    drift: 5,
  },
  {
    id: 'p-rose-bottom',
    left: 41.8,
    top: 76.5,
    size: 10,
    depth: 28,
    shape: 'orb',
    colors: ['#fff0f7', '#fb7185', 'rgba(251, 113, 133, 0.44)'],
    duration: 6.0,
    delay: 0.4,
    drift: 6,
  },
  {
    id: 'p-teal-far-right',
    left: 74.5,
    top: 50.8,
    size: 11,
    depth: 32,
    shape: 'spark',
    colors: ['#ecfeff', '#2dd4bf', 'rgba(45, 212, 191, 0.5)'],
    duration: 6.9,
    delay: 1.2,
    drift: 7,
  },
]

function ParticleNode({
  spec,
  pointerX,
  pointerY,
  interactive,
  isActive,
}: {
  spec: ParticleSpec
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
  interactive: boolean
  isActive: boolean
}) {
  const prefersReducedMotion = useReducedMotion()

  const normX = (spec.left / 100) * 2 - 1
  const normY = (spec.top / 100) * 2 - 1

  const x = useTransform([pointerX, pointerY], ([px, py]: number[]) => {
    if (!interactive || prefersReducedMotion) return 0
    const parallax = px * spec.depth
    const dx = px - normX
    const dy = py - normY
    const dist = Math.hypot(dx * 1.35, dy)
    const radius = 0.34
    if (dist < radius && dist > 0.001) {
      const force = Math.pow(1 - dist / radius, 2)
      return parallax - (dx / dist) * force * 34
    }
    return parallax
  })

  const y = useTransform([pointerX, pointerY], ([px, py]: number[]) => {
    if (!interactive || prefersReducedMotion) return 0
    const parallax = py * spec.depth * 0.85
    const dx = px - normX
    const dy = py - normY
    const dist = Math.hypot(dx * 1.35, dy)
    const radius = 0.34
    if (dist < radius && dist > 0.001) {
      const force = Math.pow(1 - dist / radius, 2)
      return parallax - (dy / dist) * force * 34
    }
    return parallax
  })

  const scale = useTransform([pointerX, pointerY], ([px, py]: number[]) => {
    if (!interactive || prefersReducedMotion) return 1
    const dx = px - normX
    const dy = py - normY
    const dist = Math.hypot(dx * 1.35, dy)
    const radius = 0.34
    if (dist < radius) {
      const proximity = 1 - dist / radius
      return 1 + proximity * 0.58
    }
    return 1
  })

  const shouldFloat = isActive && !prefersReducedMotion
  const [highlight, core, glow] = spec.colors

  const particleStyle = {
    left: `${spec.left}%`,
    top: `${spec.top}%`,
    width: `${spec.size}px`,
    height: `${spec.size}px`,
    '--p-hi': highlight,
    '--p-core': core,
    '--p-glow': glow,
  } as React.CSSProperties

  return (
    <motion.div
      className={`space-particle space-particle--${spec.shape}${spec.mobileVisible ? ' is-mobile-visible' : ''}`}
      style={{ ...particleStyle, x, y, scale }}
    >
      <motion.div
        className="space-particle-inner"
        animate={
          shouldFloat
            ? {
                y: [0, -spec.drift, 0, spec.drift * 0.6, 0],
                x: [0, spec.drift * 0.45, 0, -spec.drift * 0.45, 0],
                rotate: spec.shape !== 'orb' ? [0, 12, 0, -10, 0] : 0,
              }
            : undefined
        }
        transition={{
          duration: spec.duration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: spec.delay,
        }}
        whileHover={
          interactive && !prefersReducedMotion
            ? {
                scale: 1.45,
                filter: 'brightness(1.2)',
                transition: { type: 'spring', stiffness: 360, damping: 18 },
              }
            : undefined
        }
      />
    </motion.div>
  )
}

export function SpaceParticles({ pointerX, pointerY, interactive, isActive }: SpaceParticlesProps) {
  return (
    <div className="layer layer-particles" aria-hidden="true">
      {PARTICLES.map((p) => (
        <ParticleNode
          key={p.id}
          spec={p}
          pointerX={pointerX}
          pointerY={pointerY}
          interactive={interactive}
          isActive={isActive}
        />
      ))}
    </div>
  )
}
