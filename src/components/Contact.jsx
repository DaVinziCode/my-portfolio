import { useState, useEffect, useRef } from 'react'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const CONTACT_INFO = [
  { icon: 'fa-envelope', label: 'Email', value: 'beingalvinmerano@gmail.com', href: 'mailto:beingalvinmerano@gmail.com' },
  { icon: 'fa-phone', label: 'Phone', value: '+63 976 123 5531', href: 'tel:+639761235531' },
  { icon: 'fa-map-marker-alt', label: 'Location', value: 'Sucat, Muntinlupa City, Philippines', href: null },
]

export default function Contact() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || `Portfolio Contact from ${form.name}`,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="section-container">
        <div className={`fade-in${inView ? ' visible' : ''}`}>
          <div className="section-header">
            <span className="section-number">05</span>
            <h2 className="section-title">
              <span className="title-bracket">&lt;</span>
              <span className="title-text">Contact</span>
              <span className="title-bracket">/&gt;</span>
            </h2>
            <div className="section-line" />
          </div>

          <div className="contact-content">
            {/* Left: info */}
            <div className="contact-info">
              {CONTACT_INFO.map(({ icon, label, value, href }) => {
                const inner = (
                  <div className="contact-item">
                    <div className="contact-icon">
                      <i className={`fas ${icon}`} />
                    </div>
                    <div className="contact-details">
                      <h4 className="contact-label">{label}</h4>
                      <span className="contact-value">{value}</span>
                    </div>
                  </div>
                )
                return href ? (
                  <a key={label} href={href} style={{ textDecoration: 'none', display: 'block' }}>{inner}</a>
                ) : (
                  <div key={label}>{inner}</div>
                )
              })}

              <div className="availability-card">
                <div className="availability-indicator">
                  <div className="status-dot-wrapper">
                    <div className="status-dot-ping" />
                    <div className="status-dot-solid" />
                  </div>
                  <span className="availability-text">Open to Work</span>
                </div>
                <p className="availability-desc">
                  Available for full-time roles, freelance projects, and consulting. Response time: within 24 hours.
                </p>
              </div>
            </div>

            {/* Right: form */}
            <div className="contact-form-wrapper">
              <h3 className="form-title">
                <span className="form-title-prefix">//</span> Send a Message
              </h3>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-input"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    className="form-input"
                    placeholder="Project Inquiry / Job Opportunity"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    className="form-input form-textarea"
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn-submit" disabled={status === 'sending'}>
                  {status === 'sending' && <><i className="fas fa-spinner fa-spin" /> Sending...</>}
                  {status === 'sent' && <><i className="fas fa-check-circle" /> Message Sent!</>}
                  {status === 'error' && <><i className="fas fa-exclamation-circle" /> Failed — Try Again</>}
                  {status === 'idle' && <><i className="fas fa-paper-plane" /> Send Message</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
