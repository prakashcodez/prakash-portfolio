import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/hero.css'
import './styles/about.css'
import './styles/projects.css'
import './styles/cosmic-cutz.css'
import './styles/toolkit.css'
import './styles/contact.css'
import { Navbar } from './components/nav/Navbar'
import { Hero } from './components/hero/Hero'
import { About } from './components/about/About'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Navbar />
    <main>
      <Hero />
      <About />
    </main>
  </StrictMode>,
)
