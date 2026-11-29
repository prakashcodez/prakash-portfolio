import React, { useEffect, useState } from 'react'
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

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )

    const updateOnScroll = () => {
      const hero = document.getElementById('home')
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0
      setOverLightSurface(heroBottom < 260)

      const probeY = window.innerHeight * 0.36
      let matched: NavId = 'home'
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom > 80) {
          matched = sec.id as NavId
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        const last = sections[sections.length - 1]
        if (last) matched = last.id as NavId
      }
      setActiveId(matched)
    }

    updateOnScroll()
    window.addEventListener('scroll', updateOnScroll, { passive: true })
    window.addEventListener('resize', updateOnScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateOnScroll)
      window.removeEventListener('resize', updateOnScroll)
    }
  }, [])

  function scrollToSection(id: NavId) {
    setMenuOpen(false)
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
