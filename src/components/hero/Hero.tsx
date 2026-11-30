import React, { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import {
  ClapperboardIcon,
  CreatorSparkIcon,
  FilmStripInner,
  OrbitTrail,
  PlayTriangle,
  SparkleBurst,
} from '../shared/Icons'
import { MohairButton } from './MohairButton'
import { ParallaxLayer } from './ParallaxLayer'
import { SpaceParticles } from './SpaceParticles'

const ASSETS = `${import.meta.env.BASE_URL}assets/`
const OWNER_NAME = 'PRAKASH A'
const RESUME_URL =
  import.meta.env.VITE_RESUME_URL?.trim() || `${ASSETS}resume/Prakash-A-Resume.pdf`

/** Configurable hero bottom slot: reference CTA buttons or minimal tagline */
export const heroOptions: { bottomContent: 'buttons' | 'tagline' } = {
  bottomContent: 'buttons',
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const stageAspectRef = useRef(1.78)

  const [isFinePointer, setIsFinePointer] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 75, damping: 20, mass: 0.8 })
  const springY = useSpring(rawY, { stiffness: 75, damping: 20, mass: 0.8 })

  // Stage-normalized dual springs for micro-particle repulsion & orbit wake
  const rawStageX = useMotionValue(0)
  const rawStageY = useMotionValue(0)
  const stageFastX = useSpring(rawStageX, { stiffness: 210, damping: 24, mass: 0.35 })
  const stageFastY = useSpring(rawStageY, { stiffness: 210, damping: 24, mass: 0.35 })
  const stageTrailX = useSpring(rawStageX, { stiffness: 68, damping: 22, mass: 0.95 })
  const stageTrailY = useSpring(rawStageY, { stiffness: 68, damping: 22, mass: 0.95 })

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // Foreground clouds gently lift & fade upward into the bright textured About canvas on scroll
  const cloudsFadeOpacity = useTransform(scrollYProgress, [0, 0.55, 0.95], [1, 0.42, 0.08])
  const cloudsLiftY = useTransform(scrollYProgress, [0, 1], [0, -44])
  const dissolveGlowOpacity = useTransform(scrollYProgress, [0, 0.65], [0.92, 1])

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)')
    const syncPointerMode = () => setIsFinePointer(mq.matches)
    syncPointerMode()
    mq.addEventListener('change', syncPointerMode)
    return () => mq.removeEventListener('change', syncPointerMode)
  }, [])

  useEffect(() => {
    const stageEl = stageRef.current
    if (!stageEl) return
    const syncAspect = () => {
      const rect = stageEl.getBoundingClientRect()
      if (rect.width && rect.height) {
        stageAspectRef.current = rect.width / rect.height
      }
    }
    syncAspect()
    const ro = new ResizeObserver(syncAspect)
    ro.observe(stageEl)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (!isFinePointer || prefersReducedMotion || !isVisible) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    rawX.set(Math.max(-1, Math.min(1, nx)))
    rawY.set(Math.max(-1, Math.min(1, ny)))

    const stageRect = stageRef.current?.getBoundingClientRect()
    if (stageRect && stageRect.width && stageRect.height) {
      stageAspectRef.current = stageRect.width / stageRect.height
      const sx = ((e.clientX - stageRect.left) / stageRect.width) * 2 - 1
      const sy = ((e.clientY - stageRect.top) / stageRect.height) * 2 - 1
      rawStageX.set(Math.max(-1.2, Math.min(1.2, sx)))
      rawStageY.set(Math.max(-1.2, Math.min(1.2, sy)))
    }
  }

  function handlePointerLeave() {
    rawX.set(0)
    rawY.set(0)
    rawStageX.set(0)
    rawStageY.set(0)
  }

  function scrollTo(id: string) {
    window.dispatchEvent(new CustomEvent('portfolio:nav-target', { detail: id }))
    const target = document.getElementById(id)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  async function handleDownloadResume() {
    if (import.meta.env.VITE_RESUME_URL?.trim()) {
      const link = document.createElement('a')
      link.href = RESUME_URL
      link.download = 'Prakash-A-Resume.pdf'
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      document.body.appendChild(link)
      link.click()
      link.remove()
      return
    }

    try {
      const res = await fetch(RESUME_URL, { method: 'HEAD' })
      const contentType = res.headers.get('content-type') || ''
      if (res.ok && contentType.includes('pdf')) {
        const link = document.createElement('a')
        link.href = RESUME_URL
        link.download = 'Prakash-A-Resume.pdf'
        document.body.appendChild(link)
        link.click()
        link.remove()
        return
      }
    } catch {
      // Fallback below when resume PDF is not uploaded yet
    }

    scrollTo('contact')
  }

  const pointerInteractive = isFinePointer && isVisible && !prefersReducedMotion
  const ambientActive = isVisible && !prefersReducedMotion

  return (
    <section
      ref={heroRef}
      className="hero"
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* 1. Base Sky (overscanned for parallax without exposed borders) */}
      <ParallaxLayer
        className="layer layer-sky"
        pointerX={springX}
        pointerY={springY}
        depthX={2.5}
        depthY={2}
        interactive={pointerInteractive}
        isActive={ambientActive}
      >
        <picture className="sky-picture">
          <source media="(max-width: 640px)" srcSet={`${ASSETS}sky/sky-mobile.webp`} />
          <img
            src={`${ASSETS}sky/sky-desktop.webp`}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="sky-grade" aria-hidden="true" />
      </ParallaxLayer>

      {/* 2. Upper-right atmospheric sunlight bloom & sky haze */}
      <ParallaxLayer
        className="layer layer-atmosphere"
        pointerX={springX}
        pointerY={springY}
        depthX={5}
        depthY={4}
        interactive={pointerInteractive}
        isActive={ambientActive}
      >
        <div className="sun-bloom" aria-hidden="true" />
        <img
          className="haze-img"
          src={`${ASSETS}lighting/atmospheric-haze.webp`}
          alt=""
          aria-hidden="true"
        />
      </ParallaxLayer>

      {/* Art-directed composition stage preserving heroref.png proportions */}
      <div ref={stageRef} className="hero-stage">
        {/* 3. Far-right distant mountain peak */}
        <ParallaxLayer
          className="layer layer-far-mountain"
          pointerX={springX}
          pointerY={springY}
          depthX={9}
          depthY={6}
          interactive={pointerInteractive}
          isActive={ambientActive}
        >
          <img src={`${ASSETS}mountains/mountain-right.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>

        {/* 4. Distant cumulus clouds */}
        <ParallaxLayer
          className="layer layer-cloud-left-tall"
          pointerX={springX}
          pointerY={springY}
          depthX={8}
          depthY={6}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatX={4}
          floatDuration={11}
        >
          <img src={`${ASSETS}clouds/bank-a.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>

        <ParallaxLayer
          className="layer layer-cloud-right-ridge"
          pointerX={springX}
          pointerY={springY}
          depthX={8}
          depthY={5}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatX={-4}
          floatDuration={12}
          floatDelay={1.5}
        >
          <img src={`${ASSETS}clouds/cloud-03.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>

        <ParallaxLayer
          className="layer layer-cloud-horizon"
          pointerX={springX}
          pointerY={springY}
          depthX={10}
          depthY={7}
          interactive={pointerInteractive}
          isActive={ambientActive}
        >
          <img src={`${ASSETS}clouds/cloud-06.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>

        {/* 5. Independent Floating Waterfall Islands */}
        <ParallaxLayer
          className="layer layer-island-left"
          pointerX={springX}
          pointerY={springY}
          depthX={15}
          depthY={11}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatY={5}
          floatDuration={8.5}
          floatDelay={0.3}
        >
          <img src={`${ASSETS}mountains/island-left.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>

        <ParallaxLayer
          className="layer layer-island-right"
          pointerX={springX}
          pointerY={springY}
          depthX={14}
          depthY={10}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatY={4}
          floatDuration={9.5}
          floatDelay={1.8}
        >
          <img src={`${ASSETS}mountains/island-right.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>

        {/* 6. Midground pastel clouds enveloping waterfall bases */}
        <ParallaxLayer
          className="layer layer-mid-clouds"
          pointerX={springX}
          pointerY={springY}
          depthX={14}
          depthY={10}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatX={5}
          floatDuration={10}
        >
          <img src={`${ASSETS}clouds/bank-b.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>

        {/* 7. Signature 3D Curved PRAKASH A Typography */}
        <ParallaxLayer
          className="layer layer-title"
          pointerX={springX}
          pointerY={springY}
          depthX={7}
          depthY={5}
          interactive={pointerInteractive}
          isActive={ambientActive}
        >
          <h1 className="hero-title" aria-label={OWNER_NAME}>
            <span className="sr-only">{OWNER_NAME}</span>
            <img
              className="title-prakash"
              src={`${ASSETS}typography/title-prakash.webp`}
              alt=""
              aria-hidden="true"
              decoding="async"
            />
            <img
              className="title-a"
              src={`${ASSETS}typography/title-a.webp`}
              alt=""
              aria-hidden="true"
              decoding="async"
            />
          </h1>
        </ParallaxLayer>

        {/* 8. Rear Luminous Orbital Light Trail */}
        <ParallaxLayer
          className="layer layer-orbit-back"
          pointerX={springX}
          pointerY={springY}
          depthX={11}
          depthY={8}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatRotate={0.8}
          floatDuration={8}
        >
          <OrbitTrail className="orbit-svg" />
        </ParallaxLayer>

        {/* 8b. Luminous micro-particles surrounding the astronaut */}
        <SpaceParticles
          stageFastX={stageFastX}
          stageFastY={stageFastY}
          stageTrailX={stageTrailX}
          stageTrailY={stageTrailY}
          stageAspectRef={stageAspectRef}
          interactive={pointerInteractive}
          isActive={ambientActive}
        />

        {/* 9. Animated Astronaut GIF with reduced-motion static WebP */}
        <ParallaxLayer
          className="layer layer-astronaut"
          pointerX={springX}
          pointerY={springY}
          depthX={14}
          depthY={12}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatX={3.5}
          floatRotate={1.35}
          floatDuration={7.2}
        >
          <picture className="astronaut-media">
            <source
              media="(prefers-reduced-motion: reduce)"
              srcSet={`${ASSETS}astronaut/astronaut-static.webp`}
            />
            <img
              src={`${ASSETS}astronaut/astronaut-float.gif`}
              alt="Smiling chibi astronaut in a white and lavender spacesuit floating in the sky"
              fetchPriority="high"
            />
          </picture>
        </ParallaxLayer>

        {/* 10. Decorative 3D Props & Ambient Role Tags */}
        <ParallaxLayer
          className="layer layer-clapper"
          pointerX={springX}
          pointerY={springY}
          depthX={20}
          depthY={16}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatY={7}
          floatRotate={2.2}
          floatDuration={6.4}
          floatDelay={0.6}
        >
          <ClapperboardIcon className="clapper-svg" />
        </ParallaxLayer>

        {/* Right ambient 3D extruded tile: Video Editor */}
        <ParallaxLayer
          className="layer layer-role"
          pointerX={springX}
          pointerY={springY}
          depthX={18}
          depthY={13}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatY={5}
          floatDuration={7.6}
          floatDelay={1.1}
        >
          <div className="role-cluster">
            <p className="role-tile role-tile--editor">
              <span className="role-tile-icon role-tile-icon--editor" aria-hidden="true">
                <PlayTriangle className="role-play-icon" />
              </span>
              <span className="role-label">Video Editor</span>
            </p>
            <SparkleBurst className="role-sparkles" />
            <span className="role-lens-glint" aria-hidden="true" />
          </div>
        </ParallaxLayer>

        {/* Left-counterbalanced 3D extruded tile: Content Creator */}
        <ParallaxLayer
          className="layer layer-role-secondary"
          pointerX={springX}
          pointerY={springY}
          depthX={16}
          depthY={12}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatY={4.5}
          floatDuration={8.2}
          floatDelay={2.2}
        >
          <p className="role-tile role-tile--creator">
            <span className="role-tile-icon role-tile-icon--creator" aria-hidden="true">
              <CreatorSparkIcon className="role-spark-icon" />
            </span>
            <span className="role-label">Content Creator</span>
          </p>
        </ParallaxLayer>

        {/* Ice-azure & periwinkle frosted glass film tile */}
        <ParallaxLayer
          className="layer layer-film"
          pointerX={springX}
          pointerY={springY}
          depthX={22}
          depthY={17}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatY={8}
          floatRotate={-2.4}
          floatDuration={7.8}
          floatDelay={2.0}
        >
          <div className="film-glass-tile" aria-hidden="true">
            <FilmStripInner className="film-strip-svg" />
          </div>
        </ParallaxLayer>
      </div>

      {/* 11. Foreground Billowing Framing Clouds (scroll-fading seamlessly into light About page) */}
      <motion.div
        className="hero-clouds-dissolve-group"
        style={
          prefersReducedMotion
            ? undefined
            : { opacity: cloudsFadeOpacity, y: cloudsLiftY }
        }
      >
        <ParallaxLayer
          className="layer layer-front-left"
          pointerX={springX}
          pointerY={springY}
          depthX={28}
          depthY={20}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatX={6}
          floatDuration={10.5}
        >
          <img src={`${ASSETS}clouds/cloud-02.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>

        <ParallaxLayer
          className="layer layer-front-right"
          pointerX={springX}
          pointerY={springY}
          depthX={30}
          depthY={22}
          interactive={pointerInteractive}
          isActive={ambientActive}
          floatX={-6}
          floatDuration={11.5}
          floatDelay={0.9}
        >
          <img src={`${ASSETS}clouds/cloud-01.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>

        <ParallaxLayer
          className="layer layer-front-center"
          pointerX={springX}
          pointerY={springY}
          depthX={24}
          depthY={16}
          interactive={pointerInteractive}
          isActive={ambientActive}
        >
          <img src={`${ASSETS}clouds/cloud-06.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>
      </motion.div>

      {/* Seamless Cloud Mist Fadeout Bridge into Light Textured Surface */}
      <motion.div
        className="hero-cloud-fadeout"
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { opacity: dissolveGlowOpacity }}
      />

      {/* 12. Configurable Bottom Hero CTA Buttons */}
      <div className="hero-actions">
        {heroOptions.bottomContent === 'tagline' ? (
          <p className="hero-tagline">Video Editing &amp; Motion Graphics</p>
        ) : (
          <>
            <MohairButton
              label="View Work"
              onClick={() => scrollTo('projects')}
            />
            <MohairButton
              label="Download Resume"
              icon="download"
              variant="secondary"
              furColor="#A480FA"
              tipColor="#F5EEFF"
              textColor="#FFFFFF"
              sheen={100}
              tipLight={115}
              shadow={24}
              glow={34}
              ambient={0.78}
              onClick={handleDownloadResume}
            />
          </>
        )}
      </div>
    </section>
  )
}
