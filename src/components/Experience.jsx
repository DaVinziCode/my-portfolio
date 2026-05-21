import { useEffect, useRef, useState } from 'react'

const EXPERIENCES = [
  {
    company: 'Informatics',
    role: 'ICT Head',
    type: 'Full-time',
    period: 'Aug 2024 – Present',
    location: 'Philippines',
    isCurrent: true,
    highlights: [
      'Lead and manage the ICT department, overseeing infrastructure, systems, and technical operations.',
      'Oversee development and maintenance of internal web systems and digital platforms.',
      'Provide strategic direction on ICT initiatives, system integrations, and process automation.',
      'Collaborate with cross-functional teams to deliver technology solutions aligned with organizational goals.',
    ],
    tech: ['Laravel', 'React.js', 'Next.js', 'MySQL', 'Tailwind', 'RESTful API'],
  },
  {
    company: 'Freelance',
    role: 'Full-stack Web Developer',
    type: 'Remote',
    period: 'Aug 2024 – Present',
    location: 'Remote',
    isCurrent: true,
    highlights: [
      'Design, develop, and deploy full-stack web applications for various clients.',
      'Build responsive front-end interfaces and robust back-end systems using modern frameworks.',
      'Manage end-to-end project lifecycle including requirements gathering, development, testing, and deployment.',
    ],
    tech: ['Laravel', 'Next.js', 'React.js', 'Tailwind', 'MySQL', 'JavaScript'],
  },
  {
    company: 'DOST – ITDI',
    role: 'Computer Programmer 3',
    type: 'Full-time',
    period: 'Jan 2020 – Jun 2024',
    location: 'Bicutan, Taguig, Metro Manila',
    isCurrent: false,
    highlights: [
      'Worked as Full-stack Web Developer building enterprise government systems.',
      'Provided ICT technical support across multiple agency projects.',
      'Developed and maintained web applications using PHP, Yii2, and MySQL.',
      'Designed RESTful APIs and implemented MVC architecture patterns.',
    ],
    tech: ['PHP', 'Yii2', 'Laravel', 'MySQL', 'JavaScript', 'jQuery', 'Bootstrap'],
  },
  {
    company: 'Micro Precision Calibration Inc.',
    role: 'Automation Support',
    type: 'Full-time',
    period: 'Aug 2017 – Jan 2020',
    location: 'Alabang, Muntinlupa',
    isCurrent: false,
    highlights: [
      'Support technician responsible for automating industrial machines.',
      'Calibrated equipment using specialized test automation tools.',
      'Developed Visual Basic scripts to streamline calibration workflows.',
    ],
    tech: ['Visual Basic', 'Test Automation', 'Calibration Tools'],
  },
  {
    company: 'Micro Precision Calibration Inc.',
    role: 'On-the-Job Trainee',
    type: 'OJT',
    period: 'Jun 2016 – Dec 2016',
    location: 'Alabang, Muntinlupa',
    isCurrent: false,
    highlights: [
      'Completed OJT in software development and SEO.',
      'Assisted development team with web-based projects.',
      'Gained foundational experience in PHP, HTML/CSS, and JavaScript.',
    ],
    tech: ['PHP', 'HTML', 'CSS', 'JavaScript', 'SEO'],
  },
]

const EDUCATION = [
  { school: 'Pamantasan ng Lungsod ng Muntinlupa', degree: 'BS Information Technology', period: '2013 – 2017' },
  { school: 'Pedro E. Diaz High School', degree: 'Secondary Education', period: '2005 – 2009' },
  { school: 'Sucat Elementary School', degree: 'Primary Education', period: '1999 – 2005' },
]

function TimelineItem({ exp, index }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="timeline-item"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateX(0)' : 'translateX(-40px)',
        transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
      }}
    >
      <div className="timeline-marker" />
      <div className="timeline-content">
        <div className="timeline-header">
          <div className="timeline-year">{exp.period}</div>
          {exp.isCurrent && <div className="timeline-badge">Current</div>}
        </div>
        <h3 className="timeline-title">{exp.role}</h3>
        <div className="timeline-company">
          <i className="fas fa-building" />
          {exp.company}
          <span style={{ marginLeft: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            · {exp.type}
          </span>
        </div>
        <div className="timeline-achievements">
          {exp.highlights.map((h, i) => (
            <div key={i} className="achievement-item">
              <i className="fas fa-check-circle" />
              <span>{h}</span>
            </div>
          ))}
        </div>
        <div className="timeline-tags">
          {exp.tech.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.05 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="experience" className="section" ref={ref}>
      <div className="section-container">
        <div className={`fade-in${inView ? ' visible' : ''}`}>
          <div className="section-header">
            <span className="section-number">03</span>
            <h2 className="section-title">
              <span className="title-bracket">&lt;</span>
              <span className="title-text">Experience</span>
              <span className="title-bracket">/&gt;</span>
            </h2>
            <div className="section-line" />
          </div>

          <div className="timeline">
            {EXPERIENCES.map((exp, i) => (
              <TimelineItem key={exp.company + exp.role} exp={exp} index={i} />
            ))}
          </div>

          <div className="education-grid">
            <p className="education-label">Education</p>
            <div className="education-items">
              {EDUCATION.map(ed => (
                <div key={ed.school} className="education-item">
                  <p className="education-school">{ed.school}</p>
                  <p className="education-degree">{ed.degree}</p>
                  <p className="education-period">{ed.period}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
