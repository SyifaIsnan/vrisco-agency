/**
 * PortfolioCard — card item for the portfolio grid.
 *
 * Props:
 *   id       {string|number} — item index for monogram
 *   category {string}        — display category label
 *   name     {string}        — project title
 *   bg       {string}        — CSS gradient for placeholder background
 *   tall     {boolean}       — span 2 grid rows (desktop)
 *   svgContent {ReactNode}   — SVG shapes inside the card
 */
export default function PortfolioCard({ id, category, name, bg, tall = false, svgContent }) {
  return (
    <div className={`portfolio-card${tall ? ' portfolio-card--tall' : ''}`}>
      <div className="portfolio-card__visual" style={{ background: bg }}>
        {svgContent}
        <span className="portfolio-card__mono">{String(id).padStart(2, '0')}</span>
      </div>
      <div className="portfolio-card__overlay">
        <div className="portfolio-card__cat">{category}</div>
        <div className="portfolio-card__name">{name}</div>
      </div>
    </div>
  )
}