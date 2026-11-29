import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  CompositingLayerIcon,
  CreativeTechIcon,
  CreatorSparkIcon,
  FilmCutIcon,
  MailOutline,
  MotionKeyframeIcon,
  PlayTriangle,
} from '../shared/Icons'

const ASSETS = `${import.meta.env.BASE_URL}assets/`

interface DisciplineCard {
  id: string
  number: string
  title: string
  tag: string
  description: string
  accent: string
  bgTint: string
  Icon: React.ComponentType<{ className?: string }>
}

const DISCIPLINES: readonly DisciplineCard[] = [
  {
    id: 'editing',
    number: '01',
    title: 'Video Editing',
    tag: 'Story & Pacing',
    description:
      'Sharp narrative cuts, sonic rhythm, retention-driven structure, and expressive storytelling crafted frame by frame.',
    accent: '#e11d48',
    bgTint: 'rgba(225, 29, 72, 0.08)',
    Icon: FilmCutIcon,
  },
  {
    id: 'motion',
    number: '02',
    title: 'Motion Graphics',
    tag: '2D & 3D Kinetic',
    description:
      'Kinetic typography, title sequences, dimensional UI overlays, and cohesive visual motion languages built for impact.',
    accent: '#d97706',
    bgTint: 'rgba(217, 119, 6, 0.09)',
    Icon: MotionKeyframeIcon,
  },
  {
    id: 'visual-design',
    number: '03',
    title: 'Visual Design & VFX',
    tag: 'Look & Compositing',
    description:
      'Atmospheric compositing, multiplane lighting integration, balanced color grading, and polished key visuals.',
    accent: '#0d9488',
    bgTint: 'rgba(13, 148, 136, 0.08)',
    Icon: CompositingLayerIcon,
  },
  {
    id: 'creative-tech',
    number: '04',
    title: 'Creative Technology',
    tag: 'Interactive Pipelines',
    description:
      'Bridging Blender, After Effects, and interactive web engineering to turn static frames into living digital experiences.',
    accent: '#3b5bdb',
    bgTint: 'rgba(59, 91, 219, 0.08)',
    Icon: CreativeTechIcon,
  },
]

const PROCESS_STEPS = [
  { step: '01', label: 'Concept & Script', color: '#e11d48' },
  { step: '02', label: 'Assembly & Rhythm', color: '#d97706' },
  { step: '03', label: 'Motion & Compositing', color: '#0d9488' },
  { step: '04', label: 'Color & Final Mix', color: '#3b5bdb' },
] as const

const TOOLKIT = [
  { name: 'After Effects', role: 'Compositing & Motion', color: '#3b5bdb' },
  { name: 'Premiere Pro', role: 'Editorial Cutting', color: '#e11d48' },
  { name: 'DaVinci Resolve', role: 'Color & Finishing', color: '#0d9488' },
  { name: 'Blender', role: '3D Assets & Lighting', color: '#d97706' },
  { name: 'Photoshop', role: 'Key Art & Matting', color: '#0284c7' },
  { name: 'Figma', role: 'UI & Layout Systems', color: '#ec4899' },
] as const

export function About() {
  const prefersReducedMotion = useReducedMotion()

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.16 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
      }

  return (
    <div className="light-portfolio-flow">
      {/* Tactile light-mode paper noise + subtle woven grid textures */}
      <div className="textured-web-canvas" aria-hidden="true" />
      <div className="textured-paper-grain" aria-hidden="true" />
      <div className="ambient-pastel-wash ambient-pastel-wash--warm" aria-hidden="true" />
      <div className="ambient-pastel-wash ambient-pastel-wash--cool" aria-hidden="true" />

      {/* Smooth feathering cloud mist dissolve bridge between Hero and About */}
      <div className="about-cloud-bridge" aria-hidden="true" />

      {/* =======================================================
          ABOUT SECTION (Light Theme Textured Editorial Canvas)
         ======================================================= */}
      <section className="about-section" id="about" aria-labelledby="about-heading">
        <div className="section-container">
          <motion.div className="about-hero-split" {...revealProps}>
            {/* Left column: Narrative & Craft Focus */}
            <div className="about-story-col">
              <div className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                <span>About Prakash A · Creative Studio</span>
              </div>

              <h2 id="about-heading" className="about-headline">
                Turning raw frames into{' '}
                <span className="about-headline-accent">expressive visual stories.</span>
              </h2>

              <p className="about-lead">
                I’m <strong>Prakash A</strong> — a Video Editor, Motion Designer, and Creative
                Technologist crafting high-retention edits, kinetic typography, and atmospheric visual
                worlds. Every cut, camera easing curve, and sound hit is shaped to keep viewers
                immersed from the opening frame.
              </p>

              <p className="about-body">
                Blending post-production discipline with modern creative technology, I work across
                editorial storytelling, 2D/3D motion graphics, clean compositing, and interactive web
                experiences — giving creators and brands a distinct, tactile visual signature rather
                than off-the-shelf templates.
              </p>

              <div className="about-focus-tags" aria-label="Core focus areas">
                <span className="focus-tag focus-tag--ruby">Short &amp; Long-Form Edits</span>
                <span className="focus-tag focus-tag--amber">Kinetic Motion Design</span>
                <span className="focus-tag focus-tag--teal">Compositing &amp; Color</span>
                <span className="focus-tag focus-tag--indigo">Creative Web Tech</span>
              </div>
            </div>

            {/* Right column: Supplied Celebration GIF inside refractive frosted glass stage */}
            <motion.div
              className="about-visual-col"
              whileHover={prefersReducedMotion ? undefined : { y: -5 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <div className="celebration-glass-card">
                <div className="celebration-sun-halo" aria-hidden="true" />
                <div className="celebration-frame">
                  <picture className="celebration-picture">
                    <source
                      media="(prefers-reduced-motion: reduce)"
                      srcSet={`${ASSETS}astronaut/astronaut-celebration-static.webp`}
                    />
                    <img
                      src={`${ASSETS}astronaut/astronaut-celebration.gif`}
                      alt="Prakash A's astronaut working on a laptop atop a cloud with a bright idea lightbulb"
                      className="celebration-gif"
                      loading="lazy"
                    />
                  </picture>
                </div>

                <div className="celebration-card-footer">
                  <div className="celebration-status">
                    <span className="celebration-spark-badge" aria-hidden="true">
                      <CreatorSparkIcon className="celebration-spark-svg" />
                    </span>
                    <div>
                      <span className="celebration-title">Idea to Final Render</span>
                      <span className="celebration-sub">Story-driven post-production</span>
                    </div>
                  </div>
                  <span className="celebration-fps-chip">24 / 60 FPS</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* 4 Studio Disciplines Bento */}
          <div className="about-disciplines-block">
            <div className="block-header">
              <span className="block-kicker">Core Craft</span>
              <h3 className="block-title">What goes into every timeline</h3>
            </div>

            <div className="disciplines-grid">
              {DISCIPLINES.map((item, idx) => {
                const Icon = item.Icon
                return (
                  <motion.article
                    key={item.id}
                    className="discipline-card"
                    style={
                      {
                        '--card-accent': item.accent,
                        '--card-tint': item.bgTint,
                      } as React.CSSProperties
                    }
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                    whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="discipline-card-top">
                      <div className="discipline-icon-box" aria-hidden="true">
                        <Icon className="discipline-svg" />
                      </div>
                      <span className="discipline-num">{item.number}</span>
                    </div>
                    <span className="discipline-tag">{item.tag}</span>
                    <h4 className="discipline-title">{item.title}</h4>
                    <p className="discipline-desc">{item.description}</p>
                  </motion.article>
                )
              })}
            </div>
          </div>

          {/* Workflow Strip + Creative Toolkit */}
          <motion.div className="about-pipeline-grid" {...revealProps}>
            <div className="pipeline-panel">
              <span className="block-kicker">Creative Pipeline</span>
              <h3 className="pipeline-heading">From spark to frame-accurate master</h3>
              <ol className="pipeline-steps">
                {PROCESS_STEPS.map((s) => (
                  <li key={s.step} className="pipeline-step">
                    <span
                      className="pipeline-dot"
                      style={{ backgroundColor: s.color }}
                      aria-hidden="true"
                    />
                    <span className="pipeline-step-num">{s.step}</span>
                    <span className="pipeline-step-label">{s.label}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="toolkit-panel">
              <span className="block-kicker">Software &amp; Stack</span>
              <h3 className="pipeline-heading">Production toolset</h3>
              <div className="toolkit-chips">
                {TOOLKIT.map((tool) => (
                  <div key={tool.name} className="tool-glass-chip">
                    <span
                      className="tool-color-dot"
                      style={{ backgroundColor: tool.color }}
                      aria-hidden="true"
                    />
                    <div className="tool-chip-text">
                      <span className="tool-chip-name">{tool.name}</span>
                      <span className="tool-chip-role">{tool.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =======================================================
          PROJECTS PREVIEW ANCHOR (#projects) — Next Milestone Slot
         ======================================================= */}
      <section className="projects-preview-section" id="projects" aria-labelledby="projects-heading">
        <div className="section-container">
          <motion.div className="projects-teaser-card" {...revealProps}>
            <div className="projects-teaser-copy">
              <span className="block-kicker">Projects &amp; Reels</span>
              <h2 id="projects-heading" className="projects-teaser-title">
                Selected Edits &amp; Motion Breakdowns
              </h2>
              <p className="projects-teaser-desc">
                The interactive showreel theater, layered timeline breakdowns, and featured project
                case studies are lined up as the next milestone once final reels and project credits
                are added.
              </p>
              <div className="projects-teaser-action">
                <a
                  href="#contact"
                  className="glass-action-pill"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  <span className="glass-action-dot" aria-hidden="true">
                    <PlayTriangle className="glass-action-play" />
                  </span>
                  <span>Request Private Reel</span>
                </a>
              </div>
            </div>
            <div className="projects-teaser-visual">
              <picture className="coding-picture">
                <source
                  media="(prefers-reduced-motion: reduce)"
                  srcSet={`${ASSETS}astronaut/astronaut-coding-static.webp`}
                />
                <img
                  src={`${ASSETS}astronaut/astronaut-coding.gif`}
                  alt="Astronaut working on a laptop atop a lush floating waterfall island"
                  className="coding-gif"
                  loading="lazy"
                />
              </picture>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =======================================================
          CONTACT ANCHOR (#contact) — Light Glass Studio Footer
         ======================================================= */}
      <footer className="contact-footer-section" id="contact" aria-labelledby="contact-heading">
        <div className="section-container">
          <motion.div className="contact-glass-banner" {...revealProps}>
            <div className="contact-copy">
              <span className="block-kicker">Collaborate</span>
              <h2 id="contact-heading" className="contact-title">
                Let’s build your next visual story.
              </h2>
              <p className="contact-desc">
                Open for video editing, motion graphics, brand visual design, and creative
                post-production collaborations. Direct email and social handles will connect right
                here once finalized.
              </p>
            </div>

            <div className="contact-actions">
              <span className="contact-status-pill">
                <MailOutline className="contact-mail-svg" />
                <span>Direct Contact Channels · Coming Soon</span>
              </span>
              <a
                href="#home"
                className="back-to-sky-link"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Back to Top
              </a>
            </div>
          </motion.div>

          <div className="site-colophon">
            <span>PRAKASH A · Video Editor &amp; Motion Designer</span>
            <span>Cosmic Creative Portfolio</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
