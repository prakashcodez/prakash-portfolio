import React from 'react'
import { motion, type MotionValue, useReducedMotion, useTransform } from 'motion/react'

interface ParallaxLayerProps {
  children: React.ReactNode
  className?: string
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
  /** Maximum horizontal pointer displacement in px */
  depthX?: number
  /** Maximum vertical pointer displacement in px */
  depthY?: number
  /** Enable pointer tracking (disabled on touch devices) */
  interactive?: boolean
  /** Pause ambient floating animation when offscreen */
  isActive?: boolean
  /** Gentle ambient floating distance in px */
  floatY?: number
  /** Gentle ambient horizontal drift in px */
  floatX?: number
  /** Gentle ambient tilt in degrees */
  floatRotate?: number
  /** Duration of ambient loop in seconds */
  floatDuration?: number
  /** Phase offset in seconds */
  floatDelay?: number
}

/**
 * GPU-accelerated parallax & ambient zero-gravity layer powered by Motion for React.
 * Animates only transform properties so layout remains untouched.
 */
export function ParallaxLayer({
  children,
  className,
  pointerX,
  pointerY,
  depthX = 0,
  depthY = 0,
  interactive = true,
  isActive = true,
  floatY = 0,
  floatX = 0,
  floatRotate = 0,
  floatDuration = 7,
  floatDelay = 0,
}: ParallaxLayerProps) {
  const prefersReducedMotion = useReducedMotion()
  const activeDepthX = interactive && !prefersReducedMotion ? depthX : 0
  const activeDepthY = interactive && !prefersReducedMotion ? depthY : 0

  const x = useTransform(pointerX, (v) => v * activeDepthX)
  const y = useTransform(pointerY, (v) => v * activeDepthY)

  const shouldFloat =
    isActive && !prefersReducedMotion && (floatY !== 0 || floatX !== 0 || floatRotate !== 0)

  return (
    <motion.div className={className} style={{ x, y }}>
      {shouldFloat ? (
        <motion.div
          className="layer-float-inner"
          animate={{
            y: floatY ? [0, -floatY, 0, floatY * 0.65, 0] : 0,
            x: floatX ? [0, floatX, 0, -floatX * 0.75, 0] : 0,
            rotate: floatRotate ? [0, floatRotate, 0, -floatRotate * 0.8, 0] : 0,
          }}
          transition={{
            duration: floatDuration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: floatDelay,
          }}
        >
          {children}
        </motion.div>
      ) : (
        children
      )}
    </motion.div>
  )
}
