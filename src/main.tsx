import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const assets = import.meta.env.BASE_URL + 'assets/'
const name = 'PRAKASH A'
const links = ['Work', 'About', 'Projects', 'Contact']
const heroOptions: { bottomContent: 'buttons' | 'tagline' } = {
  bottomContent: 'buttons',
}

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [preview, setPreview] = useState('')

  function openPreview(section: string) {
    setMenuOpen(false)
    setPreview(section)
  }

  return (
    <main className="hero" id="home">
      <picture className="sky">
        <source media="(max-width: 600px)" srcSet={assets + 'Sky_Cinematic_Mobile.webp'} />
        <img src={assets + 'Sky_Cinematic_Desktop.webp'} alt="" fetchPriority="high" />
      </picture>
      <div className="composition">
        <img className="terrain" src={assets + 'Floating_Islands_and_Mountains_RGBA.webp'} alt="" />
        <img className="mid-clouds" src={assets + 'Cloud_Bank_B_RGBA.webp'} alt="" />
        <h1 className="title" aria-label={name}>
          {'PRAKASHA'.split('').map((letter, index) => (
            <span key={index} aria-hidden="true">{letter}</span>
          ))}
        </h1>
        <div className="orbit orbit-back" aria-hidden="true" />
        <img className="astronaut" src={assets + 'astronaut.png'} alt="Smiling astronaut floating in a white and lavender spacesuit" />
        <div className="orbit orbit-front" aria-hidden="true" />
        <div className="clapper" aria-hidden="true"><i className="play" /></div>
        <div className="film" aria-hidden="true"><span><i className="play" /></span></div>
        <img className="front-clouds" src={assets + 'Cloud_Bank_A_RGBA.webp'} alt="" />
        <p className="role"><span><i className="play" /></span>Video Editor</p>
      </div>
      <header className="navigation">
        <a href="#home" className="brand"><span aria-hidden="true">P</span> PRAKASH A</a>
        <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="hero-menu" onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
        <nav id="hero-menu" data-open={menuOpen} aria-label="Portfolio">
          {links.map((link) => <button type="button" key={link} onClick={() => openPreview(link)}>{link}</button>)}
        </nav>
      </header>
      <div className="actions">
        {heroOptions.bottomContent === 'tagline' ? <p>Video editing & motion design</p> : <>
          <button type="button" className="primary" onClick={() => openPreview('Work')}><i className="play" aria-hidden="true" />View Work</button>
          <button type="button" onClick={() => openPreview('Contact')}><span aria-hidden="true">✉</span>Contact</button>
        </>}
      </div>
      {preview && <dialog ref={(element) => { if (element && !element.open) element.showModal() }} onClose={() => setPreview('')} aria-labelledby="preview-title">
        <h2 id="preview-title">{preview}</h2>
        <p>This section is coming soon.</p>
        <form method="dialog"><button autoFocus>Close</button></form>
      </dialog>}
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<Hero />)
