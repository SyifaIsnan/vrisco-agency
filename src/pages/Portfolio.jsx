import { useState, useMemo } from 'react'
import PortfolioCard from '../components/PortfolioCard'

/* ── Portfolio data ────────────────────────────────────────────── */
const ITEMS = [
  {
    id: 1,
    category: 'desain',
    catLabel: 'Desain Grafis',
    name: 'Brand Identity — Kopi Nusantara',
    bg: 'linear-gradient(135deg,#1a1218,#2a1e14)',
    tall: true,
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
        <rect x="80" y="80" width="240" height="340" fill="none" stroke="rgba(201,168,76,.2)" strokeWidth="1"/>
        <rect x="110" y="110" width="180" height="120" fill="rgba(201,168,76,.08)" rx="2"/>
        <circle cx="200" cy="170" r="30" fill="rgba(201,168,76,.12)" stroke="rgba(201,168,76,.3)" strokeWidth="1"/>
        <text x="200" y="177" textAnchor="middle" fill="rgba(201,168,76,.5)" fontFamily="serif" fontSize="20">VM</text>
        <rect x="110" y="250" width="120" height="8" fill="rgba(201,168,76,.25)" rx="2"/>
        <rect x="110" y="270" width="80" height="6" fill="rgba(255,255,255,.1)" rx="2"/>
        <rect x="110" y="290" width="100" height="6" fill="rgba(255,255,255,.08)" rx="2"/>
      </svg>
    ),
  },
  {
    id: 2,
    category: 'foto-produk',
    catLabel: 'Foto Produk',
    name: 'Parfum Series — Studio Shot',
    bg: 'linear-gradient(135deg,#12181a,#0e1e22)',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 300">
        <rect x="120" y="60" width="160" height="180" rx="8" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.1)" strokeWidth="1"/>
        <ellipse cx="200" cy="150" rx="45" ry="70" fill="rgba(201,168,76,.1)" stroke="rgba(201,168,76,.25)" strokeWidth="1.5"/>
        <circle cx="200" cy="150" r="20" fill="rgba(201,168,76,.08)"/>
        <rect x="150" y="255" width="100" height="3" fill="rgba(201,168,76,.15)" rx="1"/>
      </svg>
    ),
  },
  {
    id: 3,
    category: 'wedding',
    catLabel: 'Wedding',
    name: 'The Andika — Full Day',
    bg: 'linear-gradient(135deg,#1a1416,#221820)',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 300">
        <ellipse cx="155" cy="140" rx="50" ry="70" fill="rgba(201,168,76,.07)" stroke="rgba(201,168,76,.2)" strokeWidth="1"/>
        <ellipse cx="245" cy="140" rx="50" ry="70" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.12)" strokeWidth="1"/>
        <path d="M155,80 Q200,60 245,80" stroke="rgba(201,168,76,.3)" fill="none" strokeWidth="1"/>
        <circle cx="200" cy="115" r="8" fill="rgba(201,168,76,.25)"/>
      </svg>
    ),
  },
  {
    id: 4,
    category: 'desain',
    catLabel: 'Desain Grafis',
    name: 'Company Profile — Maju Jaya',
    bg: 'linear-gradient(135deg,#0e1420,#162030)',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 300">
        <rect x="60" y="50" width="280" height="200" fill="none" stroke="rgba(201,168,76,.12)" strokeWidth="1"/>
        <rect x="75" y="65" width="255" height="170" fill="rgba(201,168,76,.04)"/>
        <rect x="90" y="90" width="80" height="80" fill="rgba(201,168,76,.1)" rx="40"/>
        <text x="130" y="137" textAnchor="middle" fill="rgba(201,168,76,.4)" fontFamily="serif" fontSize="16">VM</text>
        <rect x="190" y="90" width="130" height="10" fill="rgba(255,255,255,.15)" rx="2"/>
        <rect x="190" y="110" width="90" height="8" fill="rgba(255,255,255,.08)" rx="2"/>
        <rect x="190" y="125" width="110" height="8" fill="rgba(255,255,255,.06)" rx="2"/>
        <rect x="90" y="200" width="220" height="1" fill="rgba(201,168,76,.2)"/>
        <rect x="90" y="215" width="60" height="12" fill="rgba(201,168,76,.2)" rx="2"/>
      </svg>
    ),
  },
  {
    id: 5,
    category: 'event',
    catLabel: 'Event',
    name: 'Gala Night — Corporate Event',
    bg: 'linear-gradient(135deg,#141a14,#0e1e10)',
    tall: true,
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 500">
        <circle cx="200" cy="200" r="100" fill="rgba(201,168,76,.05)" stroke="rgba(201,168,76,.15)" strokeWidth="1"/>
        <circle cx="200" cy="200" r="70" fill="rgba(201,168,76,.07)"/>
        <path d="M200,130 L215,170 L260,170 L225,195 L238,235 L200,210 L162,235 L175,195 L140,170 L185,170 Z"
          fill="rgba(201,168,76,.2)" stroke="rgba(201,168,76,.4)" strokeWidth="1"/>
        <rect x="100" y="320" width="200" height="2" fill="rgba(201,168,76,.2)"/>
        <rect x="130" y="335" width="140" height="8" fill="rgba(255,255,255,.08)" rx="2"/>
        <rect x="150" y="355" width="100" height="6" fill="rgba(255,255,255,.05)" rx="2"/>
      </svg>
    ),
  },
  {
    id: 6,
    category: 'desain',
    catLabel: 'Desain Grafis',
    name: 'Logo Design — Aurelia Boutique',
    bg: 'linear-gradient(135deg,#1a1208,#22180a)',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 300">
        <rect x="80" y="40" width="240" height="220" rx="3" fill="rgba(201,168,76,.06)" stroke="rgba(201,168,76,.2)" strokeWidth="1"/>
        <rect x="100" y="60" width="200" height="100" fill="rgba(201,168,76,.08)"/>
        <circle cx="200" cy="110" r="28" fill="rgba(201,168,76,.15)" stroke="rgba(201,168,76,.35)" strokeWidth="1.5"/>
        <text x="200" y="117" textAnchor="middle" fill="rgba(201,168,76,.6)" fontFamily="serif" fontSize="18">◆</text>
        <rect x="130" y="180" width="140" height="8" fill="rgba(255,255,255,.15)" rx="2"/>
        <rect x="150" y="198" width="100" height="6" fill="rgba(255,255,255,.08)" rx="2"/>
        <rect x="160" y="218" width="80" height="14" fill="rgba(201,168,76,.25)" rx="7"/>
      </svg>
    ),
  },
  {
    id: 7,
    category: 'foto-produk',
    catLabel: 'Foto Produk',
    name: 'Skincare Line — Beauty Brand',
    bg: 'linear-gradient(135deg,#0e1620,#0a1828)',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 300">
        <rect x="100" y="50" width="200" height="200" rx="100" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.1)" strokeWidth="1"/>
        <rect x="160" y="90" width="80" height="120" rx="40" fill="rgba(201,168,76,.08)" stroke="rgba(201,168,76,.2)" strokeWidth="1"/>
        <ellipse cx="200" cy="260" rx="80" ry="8" fill="rgba(255,255,255,.05)"/>
      </svg>
    ),
  },
  {
    id: 8,
    category: 'video',
    catLabel: 'Video',
    name: 'Reels Campaign — F&B Brand',
    bg: 'linear-gradient(135deg,#180e14,#220e1a)',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 300">
        <rect x="50" y="60" width="300" height="180" rx="8" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.08)" strokeWidth="1"/>
        <polygon points="185,110 185,190 255,150" fill="rgba(201,168,76,.25)" stroke="rgba(201,168,76,.5)" strokeWidth="1.5"/>
        <rect x="70" y="255" width="80" height="5" fill="rgba(201,168,76,.3)" rx="2"/>
        <rect x="160" y="255" width="170" height="5" fill="rgba(255,255,255,.08)" rx="2"/>
      </svg>
    ),
  },
  {
    id: 9,
    category: 'wedding',
    catLabel: 'Prewedding',
    name: 'Prewedding Outdoor — Raka & Sari',
    bg: 'linear-gradient(135deg,#1a1418,#20181e)',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 300">
        <path d="M200,80 C220,60 260,70 260,100 C260,130 200,170 200,170 C200,170 140,130 140,100 C140,70 180,60 200,80Z"
          fill="rgba(201,168,76,.12)" stroke="rgba(201,168,76,.35)" strokeWidth="1.5"/>
        <rect x="140" y="190" width="120" height="1" fill="rgba(201,168,76,.25)"/>
        <rect x="160" y="205" width="80" height="7" fill="rgba(255,255,255,.1)" rx="2"/>
        <rect x="175" y="220" width="50" height="6" fill="rgba(255,255,255,.06)" rx="2"/>
      </svg>
    ),
  },
  {
    id: 10,
    category: 'event',
    catLabel: 'Event',
    name: 'Wisuda Akbar — Universitas',
    bg: 'linear-gradient(135deg,#141020,#1a1428)',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 300">
        <polygon points="200,60 280,110 280,190 200,240 120,190 120,110" fill="rgba(201,168,76,.06)" stroke="rgba(201,168,76,.2)" strokeWidth="1"/>
        <polygon points="200,90 255,120 255,180 200,210 145,180 145,120" fill="rgba(201,168,76,.04)" stroke="rgba(201,168,76,.15)" strokeWidth="1"/>
        <circle cx="200" cy="150" r="25" fill="rgba(201,168,76,.15)" stroke="rgba(201,168,76,.4)" strokeWidth="1"/>
      </svg>
    ),
  },
  {
    id: 11,
    category: 'desain',
    catLabel: 'Desain Grafis',
    name: 'Social Media Kit — Startup Lokal',
    bg: 'linear-gradient(135deg,#0a1418,#101e20)',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 300">
        <rect x="60" y="40" width="120" height="120" rx="12" fill="rgba(201,168,76,.08)" stroke="rgba(201,168,76,.2)" strokeWidth="1"/>
        <rect x="200" y="40" width="140" height="55" rx="6" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.1)" strokeWidth="1"/>
        <rect x="200" y="105" width="140" height="55" rx="6" fill="rgba(201,168,76,.06)" stroke="rgba(201,168,76,.15)" strokeWidth="1"/>
        <rect x="60" y="180" width="280" height="80" rx="8" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.07)" strokeWidth="1"/>
        <rect x="80" y="200" width="160" height="8" fill="rgba(255,255,255,.12)" rx="2"/>
        <rect x="80" y="218" width="100" height="6" fill="rgba(201,168,76,.2)" rx="2"/>
      </svg>
    ),
  },
  {
    id: 12,
    category: 'foto-produk',
    catLabel: 'Foto Produk',
    name: 'Food Photography — Resto',
    bg: 'linear-gradient(135deg,#1a1208,#201808)',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 400 300">
        <circle cx="200" cy="140" r="90" fill="rgba(201,168,76,.06)" stroke="rgba(201,168,76,.15)" strokeWidth="1"/>
        <circle cx="200" cy="140" r="65" fill="rgba(201,168,76,.08)" stroke="rgba(201,168,76,.2)" strokeWidth="1"/>
        <circle cx="200" cy="140" r="40" fill="rgba(201,168,76,.12)"/>
        <ellipse cx="200" cy="260" rx="70" ry="6" fill="rgba(0,0,0,.3)"/>
      </svg>
    ),
  },
]

const FILTERS = [
  { key: 'all',        label: 'Semua' },
  { key: 'desain',     label: 'Desain' },
  { key: 'foto-produk',label: 'Foto Produk' },
  { key: 'event',      label: 'Event' },
  { key: 'wedding',    label: 'Wedding' },
  { key: 'video',      label: 'Video' },
]

export default function Portfolio() {
  const [active, setActive] = useState('all')

  const visible = useMemo(
    () => (active === 'all' ? ITEMS : ITEMS.filter(i => i.category === active)),
    [active]
  )

  return (
    <div className="page-wrapper">

      {/* ── PAGE HEADER ──────────────────────────────────── */}
      <header className="page-header">
        <div className="hero-grid-bg" />
        <div className="page-header__content">
          <p className="s-label s-label--center">Hasil Karya</p>
          <h1 className="s-title page-header__title">
            Portofolio <em>Kami</em>
          </h1>
          <div className="divider divider--center" />
          <p className="s-sub page-header__sub">
            Koleksi hasil kerja terbaik kami dari berbagai kategori layanan.
          </p>
        </div>
      </header>

      {/* ── PORTFOLIO GRID ───────────────────────────────── */}
      <div className="portfolio-content">
        {/* Filter tabs */}
        <div className="filter-bar">
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              className={`filter-tab${active === key ? ' active' : ''}`}
              onClick={() => setActive(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="portfolio-grid">
          {visible.map(item => (
            <PortfolioCard
              key={item.id}
              id={item.id}
              category={item.catLabel}
              name={item.name}
              bg={item.bg}
              tall={item.tall && active === 'all'}
              svgContent={item.svg}
            />
          ))}
        </div>
      </div>

    </div>
  )
}