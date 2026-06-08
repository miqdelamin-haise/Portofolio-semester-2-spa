// Navbar.jsx — Responsive navigation with React Router active links
import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import '../styles/Navbar.css'

// Nav items definition
const navLinks = [
  { to: '/',        icon: '🏠', label: 'Home'    },
  { to: '/about',   icon: '👤', label: 'About'   },
  { to: '/project', icon: '💻', label: 'Project' },
  { to: '/contact', icon: '✉️', label: 'Contact' },
]

const Navbar = () => {
  // State for mobile menu open/close
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen((prev) => !prev)
  const closeMenu  = () => setMenuOpen(false)

  return (
    <nav className="navbar">
      <div className="navbar__inner">

        {/* Brand logo */}
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <div className="navbar__brand-icon">M</div>
          <span>Mike Dev</span>
        </Link>

        {/* Desktop nav links */}
        <div className="navbar__links">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              <span className="navbar__link-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile hamburger button */}
        <button
          className="navbar__toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        {navLinks.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
            }
            onClick={closeMenu}
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default Navbar
