import { useEffect, useRef, useState, useCallback } from 'react'

function GitHubActivity() {
  const containerRef = useRef(null)
  const [cols, setCols] = useState(52)
  const ROWS = 7

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        const w = containerRef.current.offsetWidth
        setCols(Math.floor((w + 3) / 14))
      }
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const total = cols * ROWS
  const [cells, setCells] = useState(() => Array.from({ length: 400 }, () => Math.random()))

  useEffect(() => {
    setCells(Array.from({ length: total }, () => Math.random()))
  }, [total])

  useEffect(() => {
    const interval = setInterval(() => {
      setCells(prev => {
        const next = [...prev]
        const count = Math.floor(total * 0.04)
        for (let k = 0; k < count; k++) {
          next[Math.floor(Math.random() * next.length)] = Math.random()
        }
        return next
      })
    }, 400)
    return () => clearInterval(interval)
  }, [total])

  const getColor = (v) => {
    if (v < 0.2) return 'rgba(255,255,255,0.05)'
    if (v < 0.45) return 'rgba(255,107,53,0.25)'
    if (v < 0.7) return 'rgba(255,107,53,0.55)'
    return '#ff6b35'
  }

  return (
    <div ref={containerRef} style={{ width: '100%', marginTop: '2.5rem' }}>
      <a
        href="https://github.com/DaVinziCode"
        target="_blank"
        rel="noopener noreferrer"
        style={{ textDecoration: 'none', display: 'block' }}
      >
      <div style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '14px',
        padding: '1.5rem',
        cursor: 'pointer',
        transition: 'border-color 0.3s ease, background 0.3s ease',
      }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,107,53,0.4)'; e.currentTarget.style.background = 'rgba(255,107,53,0.04)' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
          <i className="fab fa-github" style={{ color: 'var(--text-muted)', fontSize: '1rem' }} />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>GitHub Activity</span>
          <span style={{
            width: 7, height: 7, borderRadius: '50%',
            background: '#4ade80',
            boxShadow: '0 0 8px #4ade80',
            animation: 'blink 1.2s infinite',
            marginLeft: 'auto',
          }} />
          <span style={{ fontSize: '0.75rem', color: '#4ade80' }}>Active</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {Array.from({ length: ROWS }, (_, r) => (
            <div key={r} style={{ display: 'flex', gap: 3 }}>
              {Array.from({ length: cols }, (_, c) => {
                const idx = r * cols + c
                const v = cells[idx] ?? Math.random()
                return (
                  <div
                    key={c}
                    style={{
                      flex: 1,
                      height: 11,
                      borderRadius: 3,
                      background: getColor(v),
                      transition: 'background 0.8s ease',
                      boxShadow: v > 0.7 ? '0 0 5px rgba(255,107,53,0.6)' : 'none',
                    }}
                  />
                )
              })}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem', alignItems: 'center', marginTop: '0.75rem' }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Less</span>
          {[0.1, 0.35, 0.6, 0.85].map((v, i) => (
            <div key={i} style={{ width: 10, height: 10, borderRadius: 2, background: getColor(v) }} />
          ))}
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>More</span>
          <span style={{ fontSize: '0.7rem', color: 'rgba(255,107,53,0.6)', marginLeft: '0.5rem' }}>
            <i className="fab fa-github" style={{ marginRight: '0.3rem' }} />DaVinziCode ↗
          </span>
        </div>
      </div>
      </a>
    </div>
  )
}

const SKILL_GROUPS = [
  {
    category: 'Backend',
    skills: [
      { name: 'PHP', level: 95 },
      { name: 'Laravel', level: 92 },
      { name: 'Yii2', level: 90 },
      { name: 'MySQL', level: 90 },
      { name: 'RESTful API', level: 88 },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'JavaScript', level: 88 },
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'React.js', level: 85 },
      { name: 'Next.js', level: 82 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'jQuery', level: 88 },
    ],
  },
  {
    category: 'Tools & Platforms',
    skills: [
      { name: 'Git', level: 88 },
      { name: 'Bootstrap', level: 90 },
      { name: 'WordPress', level: 82 },
      { name: 'XAMPP', level: 90 },
      { name: 'Vite', level: 78 },
    ],
  },
]

const ALSO_FAMILIAR = [
  'MVC Architecture', 'SCSS/SASS', 'OOP PHP', 'Git Flow',
  'REST APIs', 'MySQL', 'Node.js', 'WordPress', 'Bootstrap 4/5', 'SEO', 'Visual Basic',
]

function SkillBar({ name, level }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref}>
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{inView ? `${level}%` : '0%'}</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-progress"
          style={{ width: inView ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.05 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="skills" className="section" ref={ref}>
      <div className="section-container">
        <div className={`fade-in${inView ? ' visible' : ''}`}>
          <div className="section-header">
            <span className="section-number">02</span>
            <h2 className="section-title">
              <span className="title-bracket">&lt;</span>
              <span className="title-text">Skills</span>
              <span className="title-bracket">/&gt;</span>
            </h2>
            <div className="section-line" />
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map(group => (
              <div key={group.category} className="skill-category">
                <h3 className="category-title">{group.category}</h3>
                <div className="skill-items">
                  {group.skills.map(skill => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="also-familiar">
            <p className="also-familiar-label">— Also familiar with —</p>
            <div className="tech-pills">
              {ALSO_FAMILIAR.map(tech => (
                <span key={tech} className="tech-pill">{tech}</span>
              ))}
            </div>
          </div>

          <GitHubActivity />
        </div>
      </div>
    </section>
  )
}
