import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'

const navItems = [
  { label: 'Beranda',     path: '/' },
  { label: 'Pricelist',   path: '/pricelist' },
  { label: 'Portofolio',  path: '/portfolio' },
  { label: 'Tentang Kami',path: '/about' },
  { label: 'Kontak',      path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change (via clicking link)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <Link to="/" className="navbar__logo" onClick={closeMenu}>
          Vrisco <em>Media</em>
        </Link>

        <ul className="navbar__links">
          {navItems.map(({ label, path }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/contact" className="btn btn--primary navbar__cta" onClick={closeMenu}>
          Hubungi Kami
        </Link>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <button className="mobile-menu__close" onClick={closeMenu} aria-label="Close menu">
          ✕
        </button>
        {navItems.map(({ label, path }) => (
          <NavLink key={path} to={path} end={path === '/'} onClick={closeMenu}>
            {label}
          </NavLink>
        ))}
      </div>
    </>
  )
}