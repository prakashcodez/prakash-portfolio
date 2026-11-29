import React from 'react'
import { motion, useReducedMotion } from 'motion/react'

export interface PencilHighlightProps {
  children: React.ReactNode
  variant?: 'oval' | 'underline'
  delay?: number
  className?: string
}

const PENCIL_INK = '#2f56c8'

/** Hand-drawn double-pass graphite/cobalt SVG highlight for editorial text and headlines */
export function PencilHighlight({
  children,
  variant = 'oval',
  delay = 0.12,
  className = '',
}: PencilHighlightProps) {
  const prefersReducedMotion = useReducedMotion()

  const svg =
    variant === 'oval' ? (
      <svg
        className="pencil-svg pencil-svg--oval"
        viewBox="0 0 120 44"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {prefersReducedMotion ? (
          <>
            <path
              d="M6 23C4 7 32 3 64 3.5C98 4 117 11 116 23C115 35 86 40.5 52 40C20 39.5 3 32 10 14"
              stroke={PENCIL_INK}
              strokeOpacity="0.72"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M11 25C10 10 38 6 70 6.5C100 7 113 14 111 24C108 34 78 37.5 46 37C22 36.5 8 30 14 15"
              stroke={PENCIL_INK}
              strokeOpacity="0.34"
              strokeWidth="1.05"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </>
        ) : (
          <>
            <motion.path
              d="M6 23C4 7 32 3 64 3.5C98 4 117 11 116 23C115 35 86 40.5 52 40C20 39.5 3 32 10 14"
              stroke={PENCIL_INK}
              strokeOpacity="0.72"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M11 25C10 10 38 6 70 6.5C100 7 113 14 111 24C108 34 78 37.5 46 37C22 36.5 8 30 14 15"
              stroke={PENCIL_INK}
              strokeOpacity="0.34"
              strokeWidth="1.05"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.62, delay: delay + 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
          </>
        )}
      </svg>
    ) : (
      <svg
        className="pencil-svg pencil-svg--underline"
        viewBox="0 0 120 14"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {prefersReducedMotion ? (
          <>
            <path
              d="M3 9.5C34 6.2 78 5.8 117 8.4"
              stroke={PENCIL_INK}
              strokeOpacity="0.72"
              strokeWidth="1.65"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M12 11.4C48 8.8 86 9.2 111 10.6"
              stroke={PENCIL_INK}
              strokeOpacity="0.34"
              strokeWidth="1.05"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </>
        ) : (
          <>
            <motion.path
              d="M3 9.5C34 6.2 78 5.8 117 8.4"
              stroke={PENCIL_INK}
              strokeOpacity="0.72"
              strokeWidth="1.65"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.56, delay, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M12 11.4C48 8.8 86 9.2 111 10.6"
              stroke={PENCIL_INK}
              strokeOpacity="0.34"
              strokeWidth="1.05"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.48, delay: delay + 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </>
        )}
      </svg>
    )

  return (
    <span className={`pencil-mark pencil-mark--${variant}${className ? ` ${className}` : ''}`}>
      {children}
      {svg}
    </span>
  )
}
