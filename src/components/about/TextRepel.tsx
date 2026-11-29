import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { PencilHighlight } from './PencilMark'

type RepelMode = 'repel' | 'attract'

export interface TextRepelProps {
  text: string
  id?: string
  className?: string
  highlightWord?: string
  mode?: RepelMode
  strength?: number
  stiffness?: number
  damping?: number
  mass?: number
  reachMultiplier?: number
  demo?: boolean
}

const FAR = -9999

interface LetterProps {
  letter: string
  fieldRef: React.RefObject<HTMLSpanElement | null>
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
  radius: number
  strength: number
  mode: RepelMode
  stiffness: number
  damping: number
  mass: number
  layoutKey: number
}

function Letter({
  letter,
  fieldRef,
  pointerX,
  pointerY,
  radius,
  strength,
  mode,
  stiffness,
  damping,
  mass,
  layoutKey,
}: LetterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const origin = useRef({ x: 0, y: 0 })

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness, damping, mass })
  const springY = useSpring(y, { stiffness, damping, mass })
  const rotate = useTransform(springX, (v) => v * 0.22)

  useEffect(() => {
    const fieldEl = fieldRef.current
    let el: HTMLElement | null = ref.current
    if (!el || !fieldEl) return

    let ox = el.offsetWidth / 2
    let oy = el.offsetHeight / 2
    while (el && el !== fieldEl && fieldEl.contains(el)) {
      ox += el.offsetLeft
      oy += el.offsetTop
      el = el.offsetParent as HTMLElement | null
    }
    origin.current = { x: ox, y: oy }
  }, [layoutKey, fieldRef])

  useEffect(() => {
    const update = () => {
      const px = pointerX.get()
      const py = pointerY.get()
      if (px <= FAR + 1 || py <= FAR + 1) {
        x.set(0)
        y.set(0)
        return
      }
      const dx = origin.current.x - px
      const dy = origin.current.y - py
      const dist = Math.hypot(dx, dy)
      if (dist > 0 && dist < radius) {
        const force = (1 - dist / radius) ** 2 * strength * (mode === 'attract' ? -1 : 1)
        const angle = Math.atan2(dy, dx)
        x.set(Math.cos(angle) * force)
        y.set(Math.sin(angle) * force)
      } else {
        x.set(0)
        y.set(0)
      }
    }

    const offX = pointerX.on('change', update)
    const offY = pointerY.on('change', update)
    return () => {
      offX()
      offY()
    }
  }, [pointerX, pointerY, radius, strength, mode, x, y])

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      style={{ x: springX, y: springY, rotate, display: 'inline-block' }}
    >
      {letter}
    </motion.span>
  )
}

export function TextRepel({
  text,
  id,
  className = '',
  highlightWord,
  mode = 'repel',
  strength = 15,
  stiffness = 260,
  damping = 22,
  mass = 0.45,
  reachMultiplier = 2.25,
  demo = false,
}: TextRepelProps) {
  const prefersReducedMotion = useReducedMotion()
  const [isFinePointer, setIsFinePointer] = useState(false)
  const [fontPx, setFontPx] = useState(48)
  const [layoutKey, setLayoutKey] = useState(0)

  const fieldRef = useRef<HTMLSpanElement>(null)
  const pointerX = useMotionValue(FAR)
  const pointerY = useMotionValue(FAR)
  const touched = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)')
    const sync = () => setIsFinePointer(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const interactive = isFinePointer && !prefersReducedMotion
  const radius = fontPx * reachMultiplier

  useEffect(() => {
    if (!interactive) return
    const el = fieldRef.current
    if (!el) return

    const syncMetrics = () => {
      const px = parseFloat(getComputedStyle(el).fontSize)
      if (Number.isFinite(px) && px > 0) {
        setFontPx(px)
      }
      setLayoutKey((k) => k + 1)
    }

    syncMetrics()
    const ro = new ResizeObserver(syncMetrics)
    ro.observe(el)
    const fonts = el.ownerDocument.fonts
    fonts?.ready.then(syncMetrics)
    fonts?.addEventListener?.('loadingdone', syncMetrics)

    return () => {
      ro.disconnect()
      fonts?.removeEventListener?.('loadingdone', syncMetrics)
    }
  }, [interactive, text])

  useEffect(() => {
    if (!interactive || !demo) return
    const el = fieldRef.current
    if (!el) return
    touched.current = false
    let raf = 0
    let visible = true
    const t0 = performance.now()

    const frame = (now: number) => {
      if (touched.current) return
      const t = (now - t0) / 1000
      const w = el.offsetWidth
      const h = el.offsetHeight
      pointerX.set(w / 2 + Math.sin(t * 0.7) * w * 0.42)
      pointerY.set(h / 2 + Math.sin(t * 1.4) * h * 0.22)
      raf = visible ? window.requestAnimationFrame(frame) : 0
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf && !touched.current) raf = window.requestAnimationFrame(frame)
    })
    io.observe(el)
    raf = window.requestAnimationFrame(frame)

    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      io.disconnect()
      pointerX.set(FAR)
      pointerY.set(FAR)
    }
  }, [interactive, demo, pointerX, pointerY])

  function handlePointerMove(e: React.PointerEvent<HTMLSpanElement>) {
    if (!interactive) return
    const el = fieldRef.current
    if (!el) return
    touched.current = true
    const r = el.getBoundingClientRect()
    const k = r.width ? el.offsetWidth / r.width : 1
    pointerX.set((e.clientX - r.left) * k)
    pointerY.set((e.clientY - r.top) * k)
  }

  function handlePointerLeave() {
    pointerX.set(FAR)
    pointerY.set(FAR)
  }

  const words = text.split(' ')
  const normTarget = highlightWord?.toLowerCase()

  if (!interactive) {
    return (
      <h2 id={id} className={className}>
        {words.map((word, wi) => {
          const cleanWord = word.replace(/[.,!?;:]+$/, '')
          const suffix = word.slice(cleanWord.length)
          const isHighlight = Boolean(normTarget && cleanWord.toLowerCase() === normTarget)
          return (
            <React.Fragment key={wi}>
              {isHighlight ? (
                <span className="text-repel-word">
                  <PencilHighlight variant="oval" delay={0.14}>
                    {cleanWord}
                  </PencilHighlight>
                  {suffix}
                </span>
              ) : (
                word
              )}
              {wi < words.length - 1 ? ' ' : null}
            </React.Fragment>
          )
        })}
      </h2>
    )
  }

  const renderLetters = (segment: string, keyPrefix: string) =>
    Array.from(segment).map((ch, ci) => (
      <Letter
        key={`${keyPrefix}-${ci}`}
        letter={ch}
        fieldRef={fieldRef}
        pointerX={pointerX}
        pointerY={pointerY}
        radius={radius}
        strength={strength}
        mode={mode}
        stiffness={stiffness}
        damping={damping}
        mass={mass}
        layoutKey={layoutKey}
      />
    ))

  return (
    <h2 id={id} className={className}>
      <span className="sr-only">{text}</span>
      <span
        ref={fieldRef}
        data-tr-field
        aria-hidden="true"
        className="text-repel-field"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
      >
        {words.map((word, wi) => {
          const cleanWord = word.replace(/[.,!?;:]+$/, '')
          const suffix = word.slice(cleanWord.length)
          const isHighlight = Boolean(normTarget && cleanWord.toLowerCase() === normTarget)

          return (
            <React.Fragment key={wi}>
              <span className="text-repel-word">
                {isHighlight ? (
                  <>
                    <PencilHighlight variant="oval" delay={0.14}>
                      {renderLetters(cleanWord, `hw-${wi}`)}
                    </PencilHighlight>
                    {renderLetters(suffix, `sf-${wi}`)}
                  </>
                ) : (
                  renderLetters(word, `w-${wi}`)
                )}
              </span>
              {wi < words.length - 1 ? ' ' : null}
            </React.Fragment>
          )
        })}
      </span>
    </h2>
  )
}
