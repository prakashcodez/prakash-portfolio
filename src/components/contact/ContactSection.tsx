import React, { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { DEFAULT_COSMIC_AE_CHANNEL_URL } from '../../data/selectedWork'
import { TextRepel } from '../about/TextRepel'
import {
  ArrowUpIcon,
  CheckIcon,
  CopyIcon,
  LinkedInIcon,
  MailOutline,
  YouTubeIcon,
} from '../shared/Icons'
import { MohairButton } from '../hero/MohairButton'
import { MoodSpire } from '../footer/MoodSpire'
import { CosmicLanyardBadge } from './CosmicLanyardBadge'

const BASE_ASSETS = `${import.meta.env.BASE_URL}assets/`
const EMAIL_ADDRESS = 'prakashcodez@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/prakash-cz'
const YOUTUBE_URL =
  import.meta.env.VITE_COSMIC_AE_CHANNEL_URL?.trim() || DEFAULT_COSMIC_AE_CHANNEL_URL
const RESUME_URL =
  import.meta.env.VITE_RESUME_URL?.trim() || `${BASE_ASSETS}resume/Prakash-A-Resume.pdf`

export function ContactSection({
  onBackToTop,
}: {
  onBackToTop: (e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
    } catch {
      // Fallback copy path when clipboard permission is unavailable
      const input = document.createElement('input')
      input.value = EMAIL_ADDRESS
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      try {
        document.execCommand('copy')
        setCopied(true)
      } catch {
        // Ignore gracefully
      }
      input.remove()
    }
  }

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.14 },
        transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] as const },
      }

  const isExternalResume = /^https?:\/\//i.test(RESUME_URL)

  return (
    <>
      <section
        id="contact"
        className="contact-section"
        aria-labelledby="contact-heading"
      >
        <div className="section-container contact-container">
          <div className="contact-layout">
            {/* Left Column: Editorial Headline + Direct Email + Social/Resume CTAs */}
            <motion.div className="contact-copy-col" {...revealProps}>
              <span className="contact-kicker-bar" aria-hidden="true" />
              <TextRepel
                id="contact-heading"
                className="contact-headline"
                text="Let's connect."
                highlightWord="connect"
                stiffness={260}
                damping={22}
                mass={0.45}
                strength={15}
                demo={false}
              />
              <p className="contact-subtitle">
                I’m looking for creative internship opportunities in video editing and motion
                graphics.
              </p>

              {/* Email box with mailto link + one-click Copy button */}
              <div className="contact-email-box">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="contact-email-link"
                  aria-label={`Email ${EMAIL_ADDRESS}`}
                >
                  <MailOutline className="contact-email-icon" />
                  <span className="contact-email-text">{EMAIL_ADDRESS}</span>
                </a>
                <span className="contact-email-divider" aria-hidden="true" />
                <button
                  type="button"
                  className={`contact-copy-btn${copied ? ' is-copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                  title={copied ? 'Copied!' : 'Copy email address'}
                >
                  {copied ? (
                    <>
                      <CheckIcon className="contact-copy-svg" />
                      <span className="contact-copy-label">Copied</span>
                    </>
                  ) : (
                    <CopyIcon className="contact-copy-svg" />
                  )}
                </button>
              </div>

              {/* Social + Primary Resume CTA row */}
              <div className="contact-actions-row">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-pill"
                >
                  <LinkedInIcon className="contact-social-icon" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-pill"
                >
                  <YouTubeIcon className="contact-social-icon contact-social-icon--yt" />
                  <span>YouTube</span>
                </a>

                <MohairButton
                  label="Download Resume"
                  icon="download"
                  variant="primary"
                  href={RESUME_URL}
                  download="Prakash-A-Resume.pdf"
                  target={isExternalResume ? '_blank' : undefined}
                  rel={isExternalResume ? 'noopener noreferrer' : undefined}
                  className="contact-resume-mohair"
                  furColor="#3B78F2"
                  tipColor="#DCEBFF"
                  shadow={22}
                  glow={14}
                  ambient={0.48}
                />
              </div>
            </motion.div>

            {/* Right Column: Merged Verlet Lanyard Physics + 3D Holo Flip Creator Pass with GIF */}
            <motion.div className="contact-badge-col" {...revealProps}>
              <div className="contact-badge-clouds" aria-hidden="true">
                <img
                  src={`${BASE_ASSETS}clouds/cloud-05.webp`}
                  alt=""
                  className="contact-badge-cloud contact-badge-cloud--top"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={`${BASE_ASSETS}clouds/cloud-ribbon.webp`}
                  alt=""
                  className="contact-badge-cloud contact-badge-cloud--bottom"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <CosmicLanyardBadge />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom Colophon & Back to top Bar sitting above the Thank You 3D Keycaps */}
      <footer className="site-footer-capstone" aria-label="Footer and closing tribute">
        <div className="section-container contact-container">
          <div className="site-colophon">
            <span className="colophon-name">Prakash A</span>
            <span className="colophon-role">Video editing · Motion graphics</span>
            <a
              href="#home"
              className="studio-back-link"
              onClick={onBackToTop}
            >
              <span>Back to top</span>
              <ArrowUpIcon className="studio-back-arrow" />
            </a>
          </div>

          <div
            className="footer-thankyou-stage"
            aria-label="Interactive 3D Thank You keycaps"
          >
            <MoodSpire
              keys={[
                { legend: 'T', finish: 'solid' },
                { legend: 'h', finish: 'solid', color: '#3B78F2', ink: '#FAFCFF' },
                { legend: 'a', finish: 'solid' },
                { legend: 'n', finish: 'solid', color: '#57B9F8', ink: '#FAFCFF' },
                { legend: 'k', finish: 'solid', color: '#757BF4', ink: '#FAFCFF' },
                { legend: 'Y', finish: 'solid' },
                { legend: 'O', finish: 'solid' },
                { legend: ':)', finish: 'solid', color: '#A480FA', ink: '#FAFCFF' },
              ]}
              layout="row"
              background="#ffffff"
              transparent
              shadows={false}
              spacing={0.5}
              scale={106}
              glow={0.35}
              view={{ rotate: 1, tilt: 14, turn: -2 }}
              colors={{
                solid: '#F1F5FC',
                glass: '#3B78F2',
                ink: '#141C33',
                glassInk: '#FFFFFF',
              }}
              advanced={{
                scatter: 85,
                vignette: 0,
                grain: 0,
                bloom: 0,
                exposure: 105,
              }}
            />
          </div>
        </div>
      </footer>
    </>
  )
}
