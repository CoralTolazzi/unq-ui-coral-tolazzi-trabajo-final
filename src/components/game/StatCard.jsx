export default function StatCard({ label, value, children, className = '' }) {
  return (
    <div className={`stat-card ${className}`}>
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__value">{value}</p>
      {children}
    </div>
  )
}
