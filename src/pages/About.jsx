const VALUES = [
  {
    number: '01',
    title: 'Kreatif',
    desc: 'Setiap karya lahir dari proses kreatif yang mendalam. Kami selalu mencari pendekatan segar dan orisinal dalam setiap proyek yang kami kerjakan.',
  },
  {
    number: '02',
    title: 'Profesional',
    desc: 'Tepat waktu, komunikatif, dan bertanggung jawab. Kami berkomitmen penuh untuk memberikan hasil terbaik di setiap pekerjaan.',
  },
  {
    number: '03',
    title: 'Terjangkau',
    desc: 'Kualitas premium tidak harus mahal. Kami menawarkan harga yang kompetitif agar semua kalangan dapat menikmati layanan kreatif terbaik.',
  },
]

export default function About() {
  return (
    <div className="page-wrapper">

      {/* ── PAGE HEADER ──────────────────────────────────── */}
      <header className="page-header">
        <div className="hero-grid-bg" />
        <div className="page-header__content">
          <p className="s-label s-label--center">Siapa Kami</p>
          <h1 className="s-title page-header__title">
            Tentang <em>Vrisco</em>
          </h1>
          <div className="divider divider--center" />
        </div>
      </header>

      {/* ── CONTENT ──────────────────────────────────────── */}
      <div className="about-content">

        <blockquote className="about-quote">
          "Kami tidak hanya membuat visual — kami menciptakan cerita yang diingat."
        </blockquote>

        <p className="about-text">
          Vrisco Media Agency adalah agency kreatif yang berdedikasi untuk memberikan
          solusi visual terbaik bagi bisnis dan individu. Berawal dari passion terhadap
          dunia kreatif, kami hadir dengan semangat untuk membantu setiap klien
          membangun identitas visual yang kuat dan berkesan.
        </p>
        <p className="about-text">
          Kami mempercayai bahwa setiap brand memiliki cerita unik yang layak untuk
          diceritakan melalui visual yang tepat. Dengan pendekatan yang personal,
          profesional, dan berorientasi pada hasil, Vrisco Media Agency siap menjadi
          mitra kreatif terpercaya Anda.
        </p>

        {/* Vision & Mission */}
        <div className="vm-grid">
          <div className="vm-card">
            <h3>Visi</h3>
            <p>
              Menjadi agency kreatif yang terpercaya dan terdepan dalam menghadirkan
              solusi visual inovatif yang membantu bisnis dan individu berkembang di
              era digital.
            </p>
          </div>
          <div className="vm-card">
            <h3>Misi</h3>
            <p>
              Menghadirkan karya visual berkualitas tinggi dengan harga yang terjangkau,
              membangun hubungan jangka panjang dengan klien melalui pelayanan yang
              profesional, ramah, dan dapat diandalkan.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <p className="s-label" style={{ marginTop: '3rem' }}>Nilai Utama Kami</p>
        <div className="values-row">
          {VALUES.map(({ number, title, desc }) => (
            <div key={number} className="value-card">
              <div className="value-card__number">{number}</div>
              <div className="value-card__title">{title}</div>
              <p className="value-card__desc">{desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}