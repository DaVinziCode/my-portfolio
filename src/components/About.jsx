import { useEffect, useRef, useState } from 'react'

const STATS = [
  { value: 6, suffix: '+', label: 'Years Experience' },
  { value: 6, suffix: '+', label: 'Live Projects' },
  { value: 15, suffix: '+', label: 'Technologies' },
]

function useCountUp(target, inView) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / 40
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 40)
    return () => clearInterval(timer)
  }, [inView, target])
  return count
}

function StatItem({ value, suffix, label }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const count = useCountUp(value, inView)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-number">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" className="section" ref={ref}>
      <div className="section-container">
        <div className="section-header">
          <span className="section-number">01</span>
          <h2 className="section-title">
            <span className="title-bracket">&lt;</span>
            <span className="title-text">About Me</span>
            <span className="title-bracket">/&gt;</span>
          </h2>
          <div className="section-line" />
        </div>

        <div className={`about-content fade-in${inView ? ' visible' : ''}`}>
          {/* Left: text + stats */}
          <div>
            <p className="about-text">
              I'm <strong style={{ color: 'var(--text-primary)' }}>Alvin L. Merano</strong>, a passionate Full Stack Web Developer based in Muntinlupa City, Philippines. I hold a Bachelor of Science in Information Technology and have been building web applications professionally since 2020.
            </p>
            <p className="about-text">
              Currently serving as <strong style={{ color: 'var(--cyan)' }}>ICT Head at Informatics</strong> and working as a freelance Full-stack developer. Previously at <strong style={{ color: 'var(--cyan)' }}>DOST–ITDI</strong> as Computer Programmer 3, designing and deploying government-grade web systems.
            </p>
            <p className="about-text" style={{ marginBottom: '3rem' }}>
              I specialize in <strong style={{ color: 'var(--primary)' }}>Laravel</strong>, <strong style={{ color: 'var(--primary)' }}>Next.js</strong>, and <strong style={{ color: 'var(--primary)' }}>React.js</strong>, with deep expertise in PHP MVC architecture, Tailwind CSS, and RESTful APIs.
            </p>

            <div className="about-stats">
              {STATS.map(s => <StatItem key={s.label} {...s} />)}
            </div>
          </div>

          {/* Right: code block */}
          <div>
            <div className="code-block">
              <div className="code-block-line">
                <span className="code-keyword">const</span>{' '}
                <span className="code-variable">developer</span>{' '}
                <span className="code-operator">=</span>{' '}
                <span className="code-brace">{'{'}</span>
              </div>
              <div className="code-block-line indent">
                <span className="code-property">name</span>
                <span className="code-operator">:</span>{' '}
                <span className="code-string">'Alvin Merano'</span>
                <span className="code-comma">,</span>
              </div>
              <div className="code-block-line indent">
                <span className="code-property">location</span>
                <span className="code-operator">:</span>{' '}
                <span className="code-string">'Muntinlupa, PH'</span>
                <span className="code-comma">,</span>
              </div>
              <div className="code-block-line indent">
                <span className="code-property">skills</span>
                <span className="code-operator">:</span>{' '}
                <span className="code-bracket">[</span>
                <span className="code-string">'Laravel'</span>
                <span className="code-comma">, </span>
                <span className="code-string">'Next.js'</span>
                <span className="code-comma">, </span>
                <span className="code-string">'React.js'</span>
                <span className="code-comma">, </span>
                <span className="code-string">'Yii2'</span>
                <span className="code-comma">, </span>
                <span className="code-string">'Node.js'</span>
                <span className="code-bracket">]</span>
                <span className="code-comma">,</span>
              </div>
              <div className="code-block-line indent">
                <span className="code-property">experience</span>
                <span className="code-operator">:</span>{' '}
                <span className="code-string">'6+ years'</span>
                <span className="code-comma">,</span>
              </div>
              <div className="code-block-line indent">
                <span className="code-property">available</span>
                <span className="code-operator">:</span>{' '}
                <span style={{ color: 'var(--green)' }}>true</span>
                <span className="code-comma">,</span>
              </div>
              <div className="code-block-line indent">
                <span className="code-property">passion</span>
                <span className="code-operator">:</span>{' '}
                <span className="code-string">'Clean Code'</span>
              </div>
              <div className="code-block-line">
                <span className="code-brace">{'}'}</span>
                <span className="code-semicolon">;</span>
                <span style={{ color: '#ff6b00', animation: 'blink 1s infinite', marginLeft: '2px' }}>|</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
