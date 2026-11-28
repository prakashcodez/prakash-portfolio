import React, { useEffect, useRef, useState } from 'react'
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import {
  BrandP,
  ClapperboardIcon,
  CloseIcon,
  FilmStripInner,
  MailOutline,
  MenuIcon,
  OrbitTrail,
  PlayTriangle,
  SparkleBurst,
} from './Icons'
import { ParallaxLayer } from './ParallaxLayer'

const ASSETS = `${import.meta.env.BASE_URL}assets/`
const OWNER_NAME = 'PRAKASH A'
const NAV_LINKS = ['Work', 'About', 'Projects', 'Contact'] as const

type NavSection = (typeof NAV_LINKS)[number]

/** Configurable hero bottom slot: reference CTA buttons or minimal tagline */
export const heroOptions: { bottomContent: 'buttons' | 'tagline' } = {
  bottomContent: 'buttons',
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const [activeNav, setActiveNav] = useState<NavSection>('Work')
  const [menuOpen, setMenuOpen] = useState(false)
  const [previewSection, setPreviewSection] = useState<string>('')
  const [isFinePointer, setIsFinePointer] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 75, damping: 20, mass: 0.8 })
  const springY = useSpring(rawY, { stiffness: 75, damping: 20, mass: 0.8 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)')
    const syncPointerMode = () => setIsFinePointer(mq.matches)
    syncPointerMode()
    mq.addEventListener('change', syncPointerMode)
    return () => mq.removeEventListener('change', syncPointerMode)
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
  }

  function handlePointerLeave() {
    rawX.set(0)
    rawY.set(0)
  }

  function handleNavAction(section: NavSection) {
    setActiveNav(section)
    setMenuOpen(false)
    setPreviewSection(section)
  }

  const pointerInteractive = isFinePointer && isVisible && !prefersReducedMotion
  const ambientActive = isVisible && !prefersReducedMotion

  return (
    <main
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
          <source media="(max-width: 640px)" srcSet={`${ASSETS}Sky_Cinematic_Mobile.webp`} />
          <img
            src={`${ASSETS}Sky_Cinematic_Desktop.webp`}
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
          src={`${ASSETS}Atmospheric_Haze_RGBA.webp`}
          alt=""
          aria-hidden="true"
        />
      </ParallaxLayer>

      {/* Art-directed composition stage preserving heroref.png proportions */}
      <div className="hero-stage">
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
          <img src={`${ASSETS}mountain-right.webp`} alt="" aria-hidden="true" />
        </ParallaxLayer>

        {/* 4. Distant cumulus clouds (left column behind island, horizon & right sunlit ridge) */}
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
          <img src={`${ASSETS}Cloud_Bank_A_RGBA.webp`} alt="" aria-hidden="true" />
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
          <img src={`${ASSETS}cloud_03.webp`} alt="" aria-hidden="true" />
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
          <img src={`${ASSETS}cloud_06.webp`} alt="" aria-hidden="true" />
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
          <img src={`${ASSETS}island-left.webp`} alt="" aria-hidden="true" />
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
          <img src={`${ASSETS}island-right.webp`} alt="" aria-hidden="true" />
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
          <img src={`${ASSETS}Cloud_Bank_B_RGBA.webp`} alt="" aria-hidden="true" />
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
              src={`${ASSETS}title-prakash.webp`}
              alt=""
              aria-hidden="true"
              decoding="async"
            />
            <img
              className="title-a"
              src={`${ASSETS}title-a.webp`}
              alt=""
              aria-hidden="true"
              decoding="async"
            />
          </h1>
        </ParallaxLayer>

        {/* 8. Rear Luminous Pink Orbital Light Trail */}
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

        {/* 9. Animated Astronaut (astroutgif.gif with static high-res fallback for reduced motion) */}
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
              srcSet={`${ASSETS}astronaut-static.webp`}
            />
            <img
              src={`${ASSETS}astroutgif.gif`}
              alt="Smiling chibi astronaut in a white and lavender spacesuit floating in the sky"
              fetchPriority="high"
            />
          </picture>
        </ParallaxLayer>

        {/* 10. Decorative 3D Clapperboard, Film Tile & Video Editor Role Capsule */}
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
            <p className="role-pill">
              <span className="role-badge" aria-hidden="true">
                <PlayTriangle className="role-play-icon" />
              </span>
              <span className="role-label">Video Editor</span>
            </p>
            <SparkleBurst className="role-sparkles" />
            <span className="role-lens-glint" aria-hidden="true" />
          </div>
        </ParallaxLayer>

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

      {/* 11. Foreground Billowing Framing Clouds (deepest parallax travel) */}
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
        <img src={`${ASSETS}cloud_02.webp`} alt="" aria-hidden="true" />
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
        <img src={`${ASSETS}cloud_01.webp`} alt="" aria-hidden="true" />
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
        <img src={`${ASSETS}cloud_06.webp`} alt="" aria-hidden="true" />
      </ParallaxLayer>

      {/* 12. Floating Glassmorphism Navigation Capsule */}
      <header className="navigation-wrap">
        <div className="navigation">
          <a href="#home" className="brand" aria-label="Prakash A Home">
            <BrandP className="brand-logo" />
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-name">{OWNER_NAME}</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="hero-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon className="menu-icon" /> : <MenuIcon className="menu-icon" />}
          </button>

          <nav id="hero-menu" className="nav-links" data-open={menuOpen} aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link}
                className={activeNav === link ? 'nav-item is-active' : 'nav-item'}
                aria-current={activeNav === link ? 'page' : undefined}
                onClick={() => handleNavAction(link)}
              >
                {link}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* 13. Configurable Bottom Hero Content */}
      <div className="hero-actions">
        {heroOptions.bottomContent === 'tagline' ? (
          <p className="hero-tagline">Video Editing &amp; Motion Graphics</p>
        ) : (
          <>
            <button
              type="button"
              className="cta-button cta-primary"
              onClick={() => handleNavAction('Work')}
            >
              <PlayTriangle className="cta-icon" />
              <span>View Work</span>
            </button>
            <button
              type="button"
              className="cta-button cta-secondary"
              onClick={() => handleNavAction('Contact')}
            >
              <MailOutline className="cta-icon-mail" />
              <span>Contact</span>
            </button>
          </>
        )}
      </div>

      {/* Keyboard-dismissible section preview modal */}
      {previewSection && (
        <dialog
          className="section-dialog"
          ref={(el) => {
            if (el && !el.open) el.showModal()
          }}
          onClose={() => setPreviewSection('')}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewSection('')
          }}
          aria-labelledby="preview-dialog-title"
        >
          <div className="dialog-card">
            <h2 id="preview-dialog-title">{previewSection}</h2>
            <p>
              This section is scheduled for the next milestone once the hero composition is approved
              and final reels/details are added.
            </p>
            <form method="dialog">
              <button className="dialog-close" autoFocus>
                Close
              </button>
            </form>
          </div>
        </dialog>
      )}
    </main>
  )
}
