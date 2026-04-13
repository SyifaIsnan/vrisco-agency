import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'

const SERVICES = [
  {
    icon: '✦',
    name: 'Desain Grafis',
    desc: 'Solusi desain visual yang komprehensif untuk kebutuhan branding dan pemasaran bisnis Anda.',
    features: [
      'Logo & Brand Identity',
      'Poster / Flyer Event',
      'Konten Sosial Media',
      'Kemasan Produk',
      'PPT / Company Profile',
    ],
  },
  {
    icon: '◎',
    name: 'Fotografi',
    desc: 'Mengabadikan setiap momen dan produk Anda dengan kualitas gambar profesional yang memukau.',
    features: [
      'Foto Produk',
      'Dokumentasi Event',
      'Foto Semi Formal',
      'Portrait & Pas Foto',
      'Wedding Photography',
    ],
  },
  {
    icon: '▷',
    name: 'Videografi',
    desc: 'Konten video kreatif yang engaging untuk platform digital — dari konsep hingga hasil akhir siap publish.',
    features: [
      'Video Reels Instagram',
      'Konten TikTok',
      'Shoot & Edit Profesional',
      'Harga Sesuai Kebutuhan',
    ],
  },
]

export default function Home() {
  return (
    <div className="page-wrapper">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="hero__glow" />

        <p className="hero__eyebrow">Creative Agency · Est. 2024</p>

        <h1 className="hero__title">
          Vrisco<br /><em>Media</em> Agency
        </h1>

        <p className="hero__sub">
          Agency kreatif yang menyediakan layanan desain grafis, fotografi, dan
          videografi profesional — hasil berkualitas, harga terjangkau.
        </p>

        <div className="hero__cta">
          <Link to="/portfolio" className="btn btn--primary">Lihat Portofolio</Link>
          <Link to="/pricelist" className="btn btn--outline">Lihat Pricelist</Link>
        </div>

        <div className="hero__stats">
          {[
            { n: '50+',  l: 'Klien Puas' },
            { n: '3',    l: 'Layanan Utama' },
            { n: '100+', l: 'Proyek Selesai' },
          ].map(({ n, l }) => (
            <div key={l}>
              <div className="stat__number">{n}</div>
              <div className="stat__label">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT HOME ───────────────────────────────────── */}
      <section className="section section--alt">
        <div className="s-inner">
          <div className="about-home__inner">
            {/* Decorative image placeholder */}
            <div className="about-home__image">
              <div className="about-home__image-inner">
                <div className="about-home__monogram">VM</div>
                <div className="about-home__mono-sub">Vrisco Media Agency</div>
                <div className="about-home__dots">
                  <div className="about-home__dot" style={{ background: 'var(--gold-b)' }} />
                  <div className="about-home__dot" style={{ background: 'var(--gold-a)' }} />
                  <div className="about-home__dot" style={{ background: 'var(--bdr)' }} />
                </div>
              </div>
            </div>

            {/* Text content */}
            <div>
              <p className="s-label">Tentang Kami</p>
              <h2 className="s-title">
                Kreativitas yang<br /><em>Berbicara</em>
              </h2>
              <div className="divider" />
              <p className="s-sub" style={{ marginBottom: '1.25rem' }}>
                Vrisco Media Agency hadir sebagai mitra kreatif Anda — dari branding
                visual hingga dokumentasi momen berharga. Kami percaya bahwa identitas
                visual yang kuat adalah fondasi kesuksesan setiap bisnis.
              </p>
              <p className="s-sub" style={{ marginBottom: '2rem' }}>
                Dengan tim yang berdedikasi dan pengalaman di berbagai industri, kami
                siap mewujudkan visi Anda menjadi karya visual yang memukau.
              </p>
              <div>
                {['Desain Grafis', 'Fotografi', 'Videografi', 'Branding'].map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <Link to="/about" className="btn btn--primary" style={{ marginTop: '2rem' }}>
                Selengkapnya
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="s-inner">
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <p className="s-label s-label--center">Layanan Kami</p>
            <h2 className="s-title" style={{ textAlign: 'center' }}>
              Apa yang Kami <em>Tawarkan</em>
            </h2>
            <div className="divider divider--center" />
          </div>
          <div className="services__grid">
            {SERVICES.map(svc => (
              <ServiceCard key={svc.name} {...svc} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/pricelist" className="btn btn--outline">
              Lihat Semua Pricelist →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────── */}
      <section className="cta-banner">
        <div className="cta-banner__inner">
          <p className="s-label s-label--center" style={{ justifyContent: 'center' }}>
            Mulai Sekarang
          </p>
          <h2 className="cta-banner__title">
            Siap Wujudkan <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Visi Kreatif</em> Anda?
          </h2>
          <p className="cta-banner__sub">
            Hubungi kami sekarang dan konsultasikan kebutuhan Anda secara gratis.
            Kami siap membantu Anda membangun identitas visual yang berkesan.
          </p>
          <div className="cta-banner__cta">
            <Link to="/contact" className="btn btn--primary">
              Konsultasi Gratis
            </Link>
            <a
              href="https://wa.me/6281234567890"
              className="btn btn--outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>📲</span> WhatsApp Kami
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}   