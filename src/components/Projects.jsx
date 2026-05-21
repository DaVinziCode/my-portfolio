import { useEffect, useRef, useState } from 'react'

const PROJECTS = [
  {
    id: 1,
    title: 'Imeko Manila 2026',
    subtitle: 'Official Event Website',
    description: 'Official event website for Imeko Manila 2026, featuring event information, registration, and program details. Built with Next.js and Tailwind for a fast, modern experience.',
    tech: ['Next.js', 'JavaScript', 'Tailwind'],
    url: 'https://imekomanila2026.org/',
    icon: 'fa-globe',
    tag: 'Event',
    tagColor: 'rgba(99,102,241,0.15)',
    tagBorder: 'rgba(99,102,241,0.3)',
    tagText: 'var(--purple)',
  },
  {
    id: 2,
    title: 'Informatics Micro Courses',
    subtitle: 'IMC Platform',
    description: 'Web platform for Informatics Micro Courses showcasing programs, courses, and training online. Full-stack system with Laravel backend and React.js frontend.',
    tech: ['Laravel', 'MySQL', 'React.js', 'Tailwind', 'RESTful API'],
    url: 'https://imc.informatics.edu.ph/',
    icon: 'fa-chalkboard-teacher',
    tag: 'Education',
    tagColor: 'rgba(134,239,172,0.15)',
    tagBorder: 'rgba(134,239,172,0.3)',
    tagText: 'var(--green)',
  },
  {
    id: 3,
    title: 'Sales-IQ CRM',
    subtitle: 'Informatics CRM System',
    description: 'Customer Relationship Management system for Informatics, handling sales pipelines, lead tracking, and customer engagement with RESTful API integration.',
    tech: ['Laravel', 'MySQL', 'JavaScript', 'Tailwind', 'RESTful API'],
    url: 'https://sales-iq.informatics.edu.ph/app/login',
    icon: 'fa-chart-line',
    tag: 'CRM',
    tagColor: 'rgba(255,107,53,0.15)',
    tagBorder: 'rgba(255,107,53,0.3)',
    tagText: 'var(--primary)',
  },
  {
    id: 4,
    title: 'Customer Portal System',
    subtitle: 'FIC Philippines Portal',
    description: 'Full-featured B2B customer portal with comprehensive product catalog, specifications, pricing, and inquiry management system for FIC Philippines customers.',
    tech: ['Yii2 (PHP)', 'MVC Framework', 'HTML', 'CSS', 'JavaScript', 'Bootstrap 4'],
    url: 'https://portal.ficphil.com/',
    icon: 'fa-store',
    tag: 'E-Commerce',
    tagColor: 'rgba(251,191,36,0.15)',
    tagBorder: 'rgba(251,191,36,0.3)',
    tagText: 'var(--accent)',
  },
  {
    id: 5,
    title: 'Appointment System',
    subtitle: 'PUP Clinic Portal',
    description: 'Comprehensive clinic appointment management with patient registration, scheduling, and an integrated chatbot for real-time assistance. Built for PUP Clinic with modern Laravel architecture.',
    tech: ['Laravel 10', 'MySQL', 'JavaScript', 'jQuery', 'Bootstrap 5', 'RESTful API'],
    url: 'https://pupclinic.pupt-bsit.net/',
    icon: 'fa-hospital',
    tag: 'Healthcare',
    tagColor: 'rgba(0,214,143,0.15)',
    tagBorder: 'rgba(0,214,143,0.3)',
    tagText: 'var(--green)',
  },
  {
    id: 6,
    title: 'E-Learning Management System',
    subtitle: 'ITDI Training Portal',
    description: 'Web-based management application for Trainings and Seminars at DOST–ITDI. Features course management, participant tracking, and progress reporting.',
    tech: ['Yii2 (PHP)', 'MVC Framework', 'JavaScript', 'CSS', 'HTML'],
    url: 'https://itdi.com.ph/',
    icon: 'fa-graduation-cap',
    tag: 'Government',
    tagColor: 'rgba(134,239,172,0.15)',
    tagBorder: 'rgba(134,239,172,0.3)',
    tagText: 'var(--green)',
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="project-card"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${index * 0.1}s`,
      }}
    >
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-image" style={{ display: 'block', cursor: 'pointer', textDecoration: 'none' }}>
        <div className="project-overlay">
          <div className="project-links">
            <span className="project-link" title="View Project">
              <i className="fas fa-external-link-alt" />
            </span>
          </div>
        </div>
        <div className="project-placeholder">
          <i className={`fas ${project.icon}`} />
        </div>
      </a>

      <div className="project-content">
        <div
          className="project-tag-badge"
          style={{
            background: project.tagColor,
            borderColor: project.tagBorder,
            color: project.tagText,
          }}
        >
          {project.tag}
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>

        <div className="project-tags">
          {project.tech.map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <div className="project-actions">
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-action-link">
            <i className="fas fa-external-link-alt" /> Live Demo
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.05 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="section-container">
        <div className={`fade-in${inView ? ' visible' : ''}`}>
          <div className="section-header">
            <span className="section-number">04</span>
            <h2 className="section-title">
              <span className="title-bracket">&lt;</span>
              <span className="title-text">Projects</span>
              <span className="title-bracket">/&gt;</span>
            </h2>
            <div className="section-line" />
          </div>

          <div className="projects-grid">
            {PROJECTS.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
