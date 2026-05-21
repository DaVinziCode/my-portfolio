import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Home', href: '#home', icon: 'fa-home', section: 'home' },
  { label: 'About', href: '#about', icon: 'fa-user', section: 'about' },
  { label: 'Skills', href: '#skills', icon: 'fa-code', section: 'skills' },
  { label: 'Experience', href: '#experience', icon: 'fa-briefcase', section: 'experience' },
  { label: 'Projects', href: '#projects', icon: 'fa-rocket', section: 'projects' },
  { label: 'Contact', href: '#contact', icon: 'fa-envelope', section: 'contact' },
]

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = NAV_LINKS.map(l => l.section)
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      const offset = el.offsetTop - 80
      window.scrollTo({ top: offset, behavior: 'smooth' })
    }
  }

  return (
    <header className={`main-header${scrolled ? ' scrolled' : ''}`}>
      <nav className="nav-container">
        <div
          className="brand-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="logo-bracket">&lt;</span>
          <span className="logo-text">AM</span>
          <span className="logo-bracket">/&gt;</span>
        </div>

        <div className={`nav-menu${mobileOpen ? ' active' : ''}`}>
          {NAV_LINKS.map(link => (
            <button
              key={link.label}
              onClick={() => handleLink(link.href)}
              className={`nav-link${active === link.section ? ' active' : ''}`}
            >
              <i className={`fas ${link.icon}`} />
              {link.label}
            </button>
          ))}
        </div>

        <div className="nav-controls">
          <a
            href="/cv/Alvin_Merano_CV.pdf"
            download="Alvin_Merano_CV.pdf"
            className="btn btn-primary"
            style={{ fontSize: '0.8rem', padding: '0.45rem 1rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <i className="fas fa-download" />Download CV
          </a>
          <button className="theme-toggle" onClick={onToggleTheme} title="Toggle Theme">
            <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
          </button>
          <button
            className={`menu-toggle${mobileOpen ? ' active' : ''}`}
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  )
}
