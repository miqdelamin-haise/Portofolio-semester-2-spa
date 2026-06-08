// Footer.jsx — Site footer with student info and copyright
import { Link } from 'react-router-dom'
import { profileData } from '../data/profileData.js'
import '../styles/Footer.css'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">

        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__brand-icon">H</div>
          <span className="footer__brand-name">{profileData.name}</span>
        </div>

        {/* Nav links */}
        <div className="footer__links">
          <Link to="/"        className="footer__link">Home</Link>
          <Link to="/about"   className="footer__link">About</Link>
          <Link to="/project" className="footer__link">Project</Link>
          <Link to="/contact" className="footer__link">Contact</Link>
        </div>

        <div className="footer__divider" />

        {/* Bottom info */}
        <div className="footer__bottom">
          <p className="footer__school">{profileData.school}</p>
          <p className="footer__copy">
            &copy; {year} {profileData.name} — Dibuat dengan <span>&#9829;</span> menggunakan ReactJS
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
