/**
 * PriceTable — renders a price category with heading and rows.
 *
 * Props:
 *   icon  {string}   — decorative icon/symbol
 *   title {string}   — category title
 *   rows  {Array}    — [{ label, note?, price, isCustom? }]
 *   footer {string}  — optional footnote below the table
 */
export default function PriceTable({ icon, title, rows = [], footer }) {
  return (
    <div className="price-category">
      <h2 className="price-category__heading">
        <span aria-hidden="true">{icon}</span>
        {title}
      </h2>
      <table className="price-table">
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <td>
                {row.label}
                {row.note && <span className="note"> {row.note}</span>}
              </td>
              <td className={row.isCustom ? 'price--regular' : ''}>
                {row.price}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {footer && (
        <p style={{ fontSize: '0.82rem', color: 'var(--t3)', padding: '0.8rem 0.75rem 0' }}>
          {footer}
        </p>
      )}
    </div>
  )
}