import { useEffect, useState } from 'react'
import type { MotionValue } from 'motion/react'

interface UseMobileParallaxOptions {
  /** Section or diorama container used to measure visibility and scroll progress */
  targetRef: React.RefObject<HTMLElement | null>
  /** Normalized horizontal parallax driver [-1, 1] */
  rawX: MotionValue<number>
  /** Normalized vertical parallax driver [-1, 1] */
  rawY: MotionValue<number>
  /** Active only on non-fine-pointer devices when reduced motion is off */
  enabled: boolean
  /** Optional explicit visibility override */
  isActive?: boolean
  /** Map scroll progress [0..1] across target to normalized X range */
  scrollRangeX?: [number, number]
  /** Map scroll progress [0..1] across target to normalized Y range */
  scrollRangeY?: [number, number]
  /** 'hero' starts neutral at scrollY=0; 'viewport' spans entry-to-exit */
  scrollMode?: 'hero' | 'viewport'
  /** Contribution weight of deviceorientation tilt when supported */
  gyroWeight?: number
  /** Optional secondary stage MotionValues (e.g. Hero particle wake) */
  stageX?: MotionValue<number>
  stageY?: MotionValue<number>
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t
}

/**
 * Tracks whether the primary pointer supports fine hover (desktop mouse/trackpad).
 */
export function useIsFinePointer(): boolean {
  const [isFinePointer, setIsFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(pointer: fine) and (hover: hover)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)')
    const syncPointerMode = () => setIsFinePointer(mq.matches)
    syncPointerMode()
    mq.addEventListener('change', syncPointerMode)
    return () => mq.removeEventListener('change', syncPointerMode)
  }, [])

  return isFinePointer
}

/**
 * Drives normalized [-1, 1] parallax MotionValues on touch/mobile browsers via
 * always-reliable scroll progress plus calibrated DeviceOrientation tilt when
 * the browser exposes motion events without blocking (e.g. Android Chrome HTTPS).
 */
export function useMobileParallax({
  targetRef,
  rawX,
  rawY,
  enabled,
  isActive = true,
  scrollRangeX = [0, 0],
  scrollRangeY = [0, 0],
  scrollMode = 'viewport',
  gyroWeight = 0.72,
  stageX,
  stageY,
}: UseMobileParallaxOptions): void {
  const [inView, setInView] = useState(true)

  const rangeXStart = scrollRangeX[0]
  const rangeXEnd = scrollRangeX[1]
  const rangeYStart = scrollRangeY[0]
  const rangeYEnd = scrollRangeY[1]

  useEffect(() => {
    const el = targetRef.current
    if (!enabled || !el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [enabled, targetRef])

  useEffect(() => {
    if (!enabled) return
    if (!isActive || !inView) {
      rawX.set(0)
      rawY.set(0)
      stageX?.set(0)
      stageY?.set(0)
      return
    }

    let rafId = 0
    let scrollX = 0
    let scrollY = 0
    let gyroX = 0
    let gyroY = 0
    let baseGamma: number | null = null
    let baseBeta: number | null = null

    const applyCombined = () => {
      rafId = 0
      const nextX = clamp(scrollX + gyroX * gyroWeight, -1, 1)
      const nextY = clamp(scrollY + gyroY * gyroWeight, -1, 1)
      rawX.set(nextX)
      rawY.set(nextY)
      stageX?.set(nextX * 0.85)
      stageY?.set(nextY * 0.85)
    }

    const scheduleApply = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyCombined)
      }
    }

    const updateScroll = () => {
      const el = targetRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1

      let progress = 0
      if (scrollMode === 'hero') {
        const span = Math.max(rect.height * 0.72, 1)
        progress = clamp(-rect.top / span, 0, 1)
      } else {
        const total = vh + rect.height
        progress = total > 0 ? clamp((vh - rect.top) / total, 0, 1) : 0.5
      }

      scrollX = lerp(rangeXStart, rangeXEnd, progress)
      scrollY = lerp(rangeYStart, rangeYEnd, progress)
      scheduleApply()
    }

    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      const { beta, gamma } = event
      if (
        beta == null ||
        gamma == null ||
        !Number.isFinite(beta) ||
        !Number.isFinite(gamma)
      ) {
        return
      }

      if (baseGamma === null || baseBeta === null) {
        baseGamma = gamma
        baseBeta = beta
      } else {
        // Gentle baseline drift prevents locking at extreme angles when shifting posture
        baseGamma += (gamma - baseGamma) * 0.008
        baseBeta += (beta - baseBeta) * 0.008
      }

      gyroX = clamp((gamma - baseGamma) / 22, -1, 1)
      gyroY = clamp((beta - baseBeta) / 22, -1, 1)
      scheduleApply()
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll, { passive: true })

    // Attach passive deviceorientation listener on HTTPS/localhost contexts;
    // Android Chrome delivers events immediately while browsers requiring an OS prompt silently no-op
    let gyroAttached = false
    try {
      if (window.isSecureContext && 'DeviceOrientationEvent' in window) {
        window.addEventListener('deviceorientation', handleDeviceOrientation, {
          passive: true,
        })
        gyroAttached = true
      }
    } catch {
      gyroAttached = false
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
      if (gyroAttached) {
        window.removeEventListener('deviceorientation', handleDeviceOrientation)
      }
    }
  }, [
    enabled,
    isActive,
    inView,
    targetRef,
    rawX,
    rawY,
    stageX,
    stageY,
    rangeXStart,
    rangeXEnd,
    rangeYStart,
    rangeYEnd,
    scrollMode,
    gyroWeight,
  ])
}
