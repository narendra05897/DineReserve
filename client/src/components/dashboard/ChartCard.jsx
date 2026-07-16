export default function ChartCard({ title, subtitle, action, children, className = "" }) {
  return (
    <div className={`card-surface p-5 ${className}`}>
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-ink-900">{title}</h3>
          {subtitle && <p className="text-xs text-ink-400">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
