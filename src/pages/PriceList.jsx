import { Link } from 'react-router-dom'
import PriceTable from '../components/PriceTable'

const PRICE_CATEGORIES = [
  {
    icon: '✦',
    title: 'Desain Grafis',
    rows: [
      { label: 'Logo', note: '(1 konsep, maks. 3 revisi termasuk revisi minor)', price: 'Rp 50.000 – 80.000' },
      { label: 'Poster / Flyer Event', note: '(maks. 3 revisi)', price: 'Rp 30.000 – 75.000' },
      { label: 'Banner / Spanduk', note: '(maks. 2 revisi)', price: 'Rp 35.000 – 90.000' },
      { label: 'Konten Sosial Media', note: '(per post)', price: 'Rp 25.000 – 75.000' },
      { label: 'Kartu Nama', note: '(maks. 3 revisi)', price: 'Rp 35.000 – 50.000' },
      { label: 'Desain Kemasan', note: '(maks. 2 revisi)', price: 'Rp 85.000 – 125.000' },
      { label: 'PPT / Company Profile', price: 'Rp 35.000 – 75.000' },
    ],
  },
  {
    icon: '◎',
    title: 'Fotografi',
    rows: [
      { label: 'Foto Produk', note: '(per item)', price: 'Rp 20.000 – 35.000' },
      { label: 'Paket Produk', note: '(20–30 item)', price: 'Rp 375.000 – 420.000' },
      { label: 'Foto Event / Dokumentasi', note: '(durasi 3 jam)', price: 'Rp 150.000' },
      { label: 'Foto Semi Formal', note: '(full day)', price: 'Rp 400.000' },
      { label: 'Foto Portrait / Pas Foto', note: '(per sesi)', price: 'Rp 175.000' },
    ],
  },
  {
    icon: '♡',
    title: 'Wedding Photography',
    rows: [
      { label: 'Paket Akad', price: 'Rp 650.000' },
      { label: 'Paket Half Day', price: 'Rp 1.000.000' },
      { label: 'Paket Full Day', price: 'Rp 2.000.000' },
    ],
  },
  {
    icon: '◇',
    title: 'Prewedding',
    rows: [
      { label: 'Paket Basic', price: 'Rp 400.000' },
      { label: 'Paket Outdoor', price: 'Rp 600.000' },
    ],
  },
  {
    icon: '▷',
    title: 'Videografi',
    rows: [
      {
        label: 'Video Reels / TikTok',
        note: '(Shoot + Edit)',
        price: 'Sesuai Kebutuhan',
        isCustom: true,
      },
    ],
    footer:
      '*Harga videografi menyesuaikan durasi, lokasi, dan kompleksitas produksi. Hubungi kami untuk penawaran khusus.',
  },
]

const NOTES = [
  'Harga dapat menyesuaikan tingkat kesulitan dan permintaan khusus dari klien.',
  'Revisi tambahan di luar paket dikenakan biaya tambahan sesuai kesepakatan.',
  'File final dikirim sesuai kebutuhan klien (JPG, PNG, PDF, AI, dan format lainnya).',
  'Konsultasi awal gratis — hubungi kami sebelum melakukan pemesanan.',
]

export default function PriceList() {
  return (
    <div className="page-wrapper">

      {/* ── PAGE HEADER ──────────────────────────────────── */}
      <header className="page-header">
        <div className="hero-grid-bg" />
        <div className="page-header__content">
          <p className="s-label s-label--center page-header__label">Harga Transparan</p>
          <h1 className="s-title page-header__title">
            Daftar <em>Harga</em> Layanan
          </h1>
          <div className="divider divider--center" />
          <p className="s-sub page-header__sub">
            Harga kompetitif tanpa mengorbankan kualitas. Setiap proyek dikerjakan
            dengan dedikasi penuh.
          </p>
        </div>
      </header>

      {/* ── PRICE TABLES ─────────────────────────────────── */}
      <div className="price-content">
        {PRICE_CATEGORIES.map(cat => (
          <PriceTable key={cat.title} {...cat} />
        ))}

        {/* Notes */}
        <div className="price-notes">
          <h3 className="price-notes__title">Catatan Penting</h3>
          <ul className="price-notes__list">
            {NOTES.map((note, i) => (
              <li key={i}>{note}</li>
            ))}
          </ul>
        </div>

        <div className="price-cta">
          <Link to="/contact" className="btn btn--primary">
            Pesan Sekarang
          </Link>
        </div>
      </div>

    </div>
  )
}