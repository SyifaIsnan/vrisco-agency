import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Beranda',      path: '/' },
  { label: 'Pricelist',    path: '/pricelist' },
  { label: 'Portofolio',   path: '/portfolio' },
  { label: 'Tentang Kami', path: '/about' },
  { label: 'Kontak',       path: '/contact' },
]

const serviceLinks = [
  { label: 'Desain Grafis',   path: '/pricelist' },
  { label: 'Fotografi Produk',path: '/pricelist' },
  { label: 'Wedding Photo',   path: '/pricelist' },
  { label: 'Prewedding',      path: '/pricelist' },
  { label: 'Videografi',      path: '/pricelist' },
]

const socialLinks = [
  { label: 'IG', title: 'Instagram',  href: '#' },
  { label: 'TK', title: 'TikTok',     href: '#' },
  { label: 'FB', title: 'Facebook',   href: '#' },
  { label: 'LI', title: 'LinkedIn',   href: '#' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          {/* Brand */}
          <div>
            <div className="footer__brand">
              Vrisco <em>Media</em> Agency
            </div>
            <p className="footer__desc">
              Agency kreatif yang menyediakan solusi visual terbaik — desain grafis,
              fotografi, dan videografi profesional dengan harga terjangkau.
            </p>
            <div className="social-row" style={{ marginTop: '1.5rem' }}>
              {socialLinks.map(({ label, title, href }) => (
                <a
                  key={label}
                  href={href}
                  className="social-btn"
                  title={title}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div className="footer__col-title">Navigasi</div>
            <ul className="footer__links">
              {navLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link to={path}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="footer__col-title">Layanan</div>
            <ul className="footer__links">
              {serviceLinks.map(({ label, path }) => (
                <li key={label}>
                  <Link to={path}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} Vrisco Media Agency. All rights reserved.
          </p>
          <div className="footer__legal">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}