import React, { useEffect, useRef, useState } from 'react'
import { BrandP, CloseIcon, MenuIcon } from '../shared/Icons'

const OWNER_NAME = 'PRAKASH A'

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export type NavId = (typeof NAV_ITEMS)[number]['id']

export function Navbar() {
  const [activeId, setActiveId] = useState<NavId>('home')
  const [overLightSurface, setOverLightSurface] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pinnedTargetRef = useRef<NavId | null>(null)
  const lastScrollYRef = useRef(0)

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )

    const updateOnScroll = () => {
      const currentY = window.scrollY
      const scrolledUp = currentY < lastScrollYRef.current - 12
      lastScrollYRef.current = currentY

      const hero = document.getElementById('home')
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0
      setOverLightSurface(heroBottom < 260)

      if (pinnedTargetRef.current === 'contact') {
        if (scrolledUp) {
          pinnedTargetRef.current = null
        } else {
          setActiveId('contact')
          return
        }
      }

      const probeY = window.innerHeight * 0.36
      let matched: NavId = 'home'
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom > 80) {
          matched = sec.id as NavId
        }
      }

      // Only promote the final section at scroll bottom once the previous section has cleared the header
      if (window.innerHeight + currentY >= document.documentElement.scrollHeight - 24) {
        const last = sections[sections.length - 1]
        const prev = sections[sections.length - 2]
        const prevCleared = !prev || prev.getBoundingClientRect().top < 110
        if (last && prevCleared) {
          matched = last.id as NavId
        }
      }
      setActiveId(matched)
    }

    const clearPinnedOnUserInput = () => {
      if (pinnedTargetRef.current) {
        pinnedTargetRef.current = null
        updateOnScroll()
      }
    }

    const handleNavTarget = (e: Event) => {
      const targetId = (e as CustomEvent<NavId>).detail
      if (!targetId) return
      pinnedTargetRef.current = targetId === 'contact' ? 'contact' : null
      setActiveId(targetId)
    }

    lastScrollYRef.current = window.scrollY
    updateOnScroll()
    window.addEventListener('scroll', updateOnScroll, { passive: true })
    window.addEventListener('resize', updateOnScroll, { passive: true })
    window.addEventListener('wheel', clearPinnedOnUserInput, { passive: true })
    window.addEventListener('touchstart', clearPinnedOnUserInput, { passive: true })
    window.addEventListener('portfolio:nav-target', handleNavTarget)
    return () => {
      window.removeEventListener('scroll', updateOnScroll)
      window.removeEventListener('resize', updateOnScroll)
      window.removeEventListener('wheel', clearPinnedOnUserInput)
      window.removeEventListener('touchstart', clearPinnedOnUserInput)
      window.removeEventListener('portfolio:nav-target', handleNavTarget)
    }
  }, [])

  function scrollToSection(id: NavId) {
    setMenuOpen(false)
    pinnedTargetRef.current = id === 'contact' ? 'contact' : null
    setActiveId(id)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className={`navigation-wrap${overLightSurface ? ' is-light-surface' : ''}`}>
      <div className="navigation">
        <a
          href="#home"
          className="brand"
          aria-label="Prakash A Home"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('home')
          }}
        >
          <BrandP className="brand-logo" />
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-name">{OWNER_NAME}</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon className="menu-icon" /> : <MenuIcon className="menu-icon" />}
        </button>

        <nav
          id="primary-nav-menu"
          className="nav-links"
          data-open={menuOpen}
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <button
              type="button"
              key={item.id}
              className={activeId === item.id ? 'nav-item is-active' : 'nav-item'}
              aria-current={activeId === item.id ? 'page' : undefined}
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
