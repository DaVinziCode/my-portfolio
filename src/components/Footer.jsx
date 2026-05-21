export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' })
  }

  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-top">
          {/* Brand */}
          <div>
            <div className="footer-brand-logo">
              <span className="logo-bracket">&lt;</span>
              <span className="logo-text">AM</span>
              <span className="logo-bracket">/&gt;</span>
            </div>
            <p className="footer-desc">
              Full Stack Developer specializing in Laravel, PHP, and modern web technologies.
              Building scalable solutions that make a difference.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="footer-heading">Navigation</h4>
            <div className="footer-links">
              {['about', 'skills', 'experience', 'projects', 'contact'].map(id => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="footer-link"
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-heading">Contact</h4>
            <div className="footer-contact-links">
              <a href="mailto:beingalvinmerano@gmail.com" className="footer-contact-link">
                <i className="fas fa-envelope" /> beingalvinmerano@gmail.com
              </a>
              <a href="tel:+639761235531" className="footer-contact-link">
                <i className="fas fa-phone" /> +63 976 123 5531
              </a>
              <span className="footer-contact-link">
                <i className="fas fa-map-marker-alt" /> Muntinlupa City, Philippines
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {year} Alvin L. Merano. All rights reserved.
          </p>
          <div className="footer-social">
            <a href="mailto:beingalvinmerano@gmail.com" className="footer-social-link" title="Email">
              <i className="fas fa-envelope" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" title="GitHub">
              <i className="fab fa-github" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" title="LinkedIn">
              <i className="fab fa-linkedin-in" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
