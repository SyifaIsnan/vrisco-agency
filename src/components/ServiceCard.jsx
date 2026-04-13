/**
 * ServiceCard — reusable card for displaying a service category.
 *
 * Props:
 *   icon     {string}   — decorative symbol / emoji
 *   name     {string}   — service name
 *   desc     {string}   — short description
 *   features {string[]} — bullet-point list of features
 */
export default function ServiceCard({ icon, name, desc, features = [] }) {
  return (
    <div className="service-card">
      <div className="service-card__icon" aria-hidden="true">
        {icon}
      </div>
      <h3 className="service-card__name">{name}</h3>
      <p className="service-card__desc">{desc}</p>
      {features.length > 0 && (
        <ul className="service-card__list">
          {features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      )}
    </div>
  )
}