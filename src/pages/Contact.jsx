import { useState } from 'react'

const CONTACT_INFO = [
  {
    icon: '📲',
    label: 'WhatsApp',
    value: '+62 812-3456-7890',
    note: 'Pemesanan & konsultasi',
    href: 'https://wa.me/6281234567890',
  },
  {
    icon: '✉',
    label: 'Email',
    value: 'hello@vriscomedia.com',
    href: 'mailto:hello@vriscomedia.com',
  },
  {
    icon: '◎',
    label: 'Instagram',
    value: '@vriscomedia',
    href: 'https://instagram.com/vriscomedia',
  },
  {
    icon: '⏱',
    label: 'Jam Operasional',
    value: 'Senin – Sabtu, 08.00–20.00',
    note: 'Minggu & hari libur bisa via WA',
  },
]

const SOCIAL_LINKS = [
  { label: 'IG', title: 'Instagram', href: '#' },
  { label: 'TK', title: 'TikTok',    href: '#' },
  { label: 'FB', title: 'Facebook',  href: '#' },
  { label: 'LI', title: 'LinkedIn',  href: '#' },
]

const SERVICES_OPTIONS = [
  'Desain Grafis — Logo',
  'Desain Grafis — Poster / Flyer',
  'Desain Grafis — Konten Sosial Media',
  'Desain Grafis — Kemasan Produk',
  'Desain Grafis — PPT / Company Profile',
  'Fotografi — Foto Produk',
  'Fotografi — Event / Dokumentasi',
  'Fotografi — Semi Formal',
  'Wedding Photography',
  'Prewedding',
  'Videografi',
  'Lainnya',
]

const INITIAL_FORM = { name: '', email: '', service: '', phone: '', message: '' }

export default function Contact() {
  const [form, setForm]       = useState(INITIAL_FORM)
  const [errors, setErrors]   = useState({})
  const [success, setSuccess] = useState(false)

  const handle = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim())    errs.name    = 'Nama wajib diisi.'
    if (!form.email.trim())   errs.email   = 'Email wajib diisi.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                              errs.email   = 'Format email tidak valid.'
    if (!form.message.trim()) errs.message = 'Pesan wajib diisi.'
    return errs
  }

  const submit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    // Here you would send to a backend / EmailJS / etc.
    setSuccess(true)
    setForm(INITIAL_FORM)
    setTimeout(() => setSuccess(false), 6000)
  }

  return (
    <div className="page-wrapper">

      {/* ── PAGE HEADER ──────────────────────────────────── */}
      <header className="page-header">
        <div className="hero-grid-bg" />
        <div className="page-header__content">
          <p className="s-label s-label--center">Hubungi Kami</p>
          <h1 className="s-title page-header__title">
            Mari <em>Berkolaborasi</em>
          </h1>
          <div className="divider divider--center" />
          <p className="s-sub page-header__sub">
            Ada proyek menarik? Konsultasi awal gratis. Kami siap mendengarkan
            dan mewujudkan ide Anda.
          </p>
        </div>
      </header>

      {/* ── LAYOUT ───────────────────────────────────────── */}
      <div className="contact-layout">

        {/* ── FORM ── */}
        <div>
          <p className="s-label">Kirim Pesan</p>
          <h2 className="s-title" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>
            Ceritakan Kebutuhan <em>Anda</em>
          </h2>

          <form onSubmit={submit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Nama Lengkap *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Masukkan nama Anda"
                value={form.name}
                onChange={handle}
              />
              {errors.name && <p style={errStyle}>{errors.name}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Alamat Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="email@contoh.com"
                value={form.email}
                onChange={handle}
              />
              {errors.email && <p style={errStyle}>{errors.email}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Nomor WhatsApp</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="08xx-xxxx-xxxx (opsional)"
                value={form.phone}
                onChange={handle}
              />
            </div>

            <div className="form-group">
              <label htmlFor="service">Layanan yang Diminati</label>
              <select id="service" name="service" value={form.service} onChange={handle}>
                <option value="">— Pilih layanan —</option>
                {SERVICES_OPTIONS.map(o => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Pesan *</label>
              <textarea
                id="message"
                name="message"
                placeholder="Ceritakan detail kebutuhan Anda di sini..."
                value={form.message}
                onChange={handle}
              />
              {errors.message && <p style={errStyle}>{errors.message}</p>}
            </div>

            <button type="submit" className="btn btn--primary btn--full">
              Kirim Pesan →
            </button>
          </form>

          {success && (
            <div className="success-message show">
              ✦ Pesan berhasil dikirim! Kami akan menghubungi Anda dalam 1×24 jam.
            </div>
          )}
        </div>

        {/* ── CONTACT INFO ── */}
        <div>
          <p className="s-label">Informasi Kontak</p>
          <h2 className="s-title" style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>
            Cara <em>Menghubungi</em> Kami
          </h2>

          {CONTACT_INFO.map(({ icon, label, value, note, href }) => (
            <div key={label} className="contact-info__item">
              <div className="contact-info__icon" aria-hidden="true">{icon}</div>
              <div>
                <div className="contact-info__label">{label}</div>
                {href
                  ? <a href={href} className="contact-info__value" style={{ color: 'var(--t1)', textDecoration: 'none' }}
                       target="_blank" rel="noopener noreferrer">{value}</a>
                  : <div className="contact-info__value">{value}</div>
                }
                {note && <div className="contact-info__note">{note}</div>}
              </div>
            </div>
          ))}

          <div style={{ marginTop: '2rem' }}>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--t3)', marginBottom: '1rem' }}>
              Ikuti Kami
            </div>
            <div className="social-row">
              {SOCIAL_LINKS.map(({ label, title, href }) => (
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
        </div>

      </div>
    </div>
  )
}

const errStyle = {
  fontSize: '0.78rem',
  color: '#e07070',
  marginTop: '0.3rem',
  marginBottom: '0.25rem',
}