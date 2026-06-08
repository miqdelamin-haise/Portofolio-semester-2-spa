// Hero.jsx — Landing hero section
import { Link } from 'react-router-dom'
import { profileData } from '../data/profileData.js'

const Hero = () => (
  <section className="hero">
    <div className="hero__inner">

      {/* Left: text content */}
      <div className="hero__content">
        <div className="hero__badge">
          <span>🎓</span>
          <span>{profileData.status}</span>
        </div>

        <h1 className="hero__name">
          Hi, I&apos;m <span className="gradient-text">{profileData.nickname}</span>
        </h1>

        <p className="hero__role">
          <span className="gradient-text">Front-End Developer</span> &amp; Web Enthusiast
        </p>

        <p className="hero__intro">{profileData.intro}</p>

        <div className="hero__actions">
          <Link to="/project" className="btn btn--primary">
            <span>💻</span> View Projects
          </Link>
          <Link to="/contact" className="btn btn--outline">
            <span>✉️</span> Contact Me
          </Link>
        </div>
      </div>

      {/* Right: profile photo placeholder */}
      <div className="hero__visual">
        <div className="hero__photo-wrap">
          <div className="hero__photo-ring">
            <img
              src={profileData.profilePhoto}
              alt={`Foto profil ${profileData.nickname}`}
              className="hero__photo-img"
            />
          </div>

          {/* Floating badges */}
          <div className="hero__float hero__float--1">
            <span className="hero__float-icon">⚛️</span>
            <div>
              <span className="hero__float-val">ReactJS</span>
              <span className="hero__float-text">Main Stack</span>
            </div>
          </div>

          <div className="hero__float hero__float--2">
            <span className="hero__float-icon">🚀</span>
            <div>
              <span className="hero__float-val">10 Projects</span>
              <span className="hero__float-text">Completed</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
)

export default Hero
