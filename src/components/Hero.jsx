import { useEffect, useRef, useState } from 'react'

const CODE_SYMBOLS = ['{','}','[',']','(',')','/','*','=','+','-',';',':','<','>']
const TITLES = ['Full Stack Developer', 'Laravel Engineer', 'React & Next.js Dev']

function useTyping(texts) {
  const [display, setDisplay] = useState('')
  const [idx, setIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = texts[idx]
    const timeout = deleting
      ? setTimeout(() => {
          setDisplay(prev => prev.slice(0, -1))
          if (display.length === 1) {
            setDeleting(false)
            setIdx(i => (i + 1) % texts.length)
            setCharIdx(0)
          }
        }, 60)
      : setTimeout(() => {
          setDisplay(current.slice(0, charIdx + 1))
          if (charIdx + 1 === current.length) {
            setTimeout(() => setDeleting(true), 1800)
          } else {
            setCharIdx(c => c + 1)
          }
        }, 100)
    return () => clearTimeout(timeout)
  }, [display, idx, charIdx, deleting, texts])

  return display
}

export default function Hero() {
  const particlesRef = useRef(null)
  const typedTitle = useTyping(TITLES)

  useEffect(() => {
    const container = particlesRef.current
    if (!container) return
    CODE_SYMBOLS.forEach((sym, i) => {
      const el = document.createElement('div')
      el.className = 'particle'
      el.textContent = CODE_SYMBOLS[Math.floor(Math.random() * CODE_SYMBOLS.length)]
      el.style.left = Math.random() * 100 + '%'
      el.style.animationDelay = (Math.random() * 15) + 's'
      el.style.animationDuration = (10 + Math.random() * 10) + 's'
      container.appendChild(el)
    })
    return () => { if (container) container.innerHTML = '' }
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <div className="code-grid-bg" />
        <div className="floating-particles" ref={particlesRef} />
      </div>

      <div className="hero-container">
        {/* Left: Content */}
        <div className="hero-content">
          <div className="hero-greeting">
            <span>Hello, I'm</span>
            <span className="greeting-cursor">|</span>
          </div>

          <h1 className="hero-name">
            <span className="name-prefix">const</span>
            <span className="name-operator">=</span>
            <span className="name-value">AlvinMerano</span>
            <span className="name-suffix">;</span>
          </h1>

          <div className="hero-title">
            <span className="title-prefix">//</span>
            <span>{typedTitle}</span>
            <span className="greeting-cursor">|</span>
          </div>

          <p className="hero-description">
            6+ years building scalable web applications for government and enterprise. ICT Head at Informatics, freelance developer, and expert in <strong style={{ color: 'var(--cyan)' }}>Laravel</strong>, <strong style={{ color: 'var(--cyan)' }}>Next.js</strong>, and <strong style={{ color: 'var(--cyan)' }}>React.js</strong>.
          </p>

          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollTo('contact')}>
              Get In Touch <i className="fas fa-arrow-right" />
            </button>
            <button className="btn btn-secondary" onClick={() => scrollTo('projects')}>
              View Projects <i className="fas fa-code" />
            </button>
          </div>

          <div className="hero-social">
            <a href="mailto:beingalvinmerano@gmail.com" className="social-icon" title="Email">
              <i className="fas fa-envelope" />
            </a>
            <a href="tel:+639761235531" className="social-icon" title="Phone">
              <i className="fas fa-phone" />
            </a>
            <a href="https://m.me/beingalvinmerano" target="_blank" rel="noopener noreferrer" className="social-icon" title="Messenger">
              <i className="fab fa-facebook-messenger" />
            </a>
            <a href="https://www.linkedin.com/in/alvin-merano-60ba5920a/" target="_blank" rel="noopener noreferrer" className="social-icon" title="LinkedIn">
              <i className="fab fa-linkedin-in" />
            </a>
          </div>


        </div>

        {/* Right: Profile image */}
        <div className="hero-image-wrapper">
          <div className="hero-image-container">
            <div className="profile-image-glow" />
            <div className="profile-image-frame">
              <img
                src="/images/profile.png"
                alt="Alvin Merano"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', transform: 'scale(1.5)', transformOrigin: 'top center', borderRadius: 'inherit' }}
              />
            </div>

            <div className="floating-badge badge-1">
              <i className="fab fa-laravel" />
              <div className="badge-content">
                <span className="badge-title">Laravel</span>
                <span className="badge-libs">PHP, MySQL, REST API</span>
              </div>
            </div>

            <div className="floating-badge badge-2">
              <i className="fab fa-php" style={{ color: 'var(--purple)' }} />
              <div className="badge-content">
                <span className="badge-title">PHP</span>
                <span className="badge-libs">Yii2, MVC, OOP</span>
              </div>
            </div>

            <div className="floating-badge badge-3">
              <i className="fab fa-js" style={{ color: 'var(--accent)' }} />
              <div className="badge-content">
                <span className="badge-title">JavaScript</span>
                <span className="badge-libs">jQuery, React, Vue.js</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator" onClick={() => scrollTo('about')}>
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Scroll Down</span>
      </div>
    </section>
  )
}
