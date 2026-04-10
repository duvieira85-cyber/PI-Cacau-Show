import './MetricCard.css'

interface Props {
  icon: string
  value: number | string
  label: string
  delta?: string
  deltaType?: 'ok' | 'warn' | 'neutral'
}

export default function MetricCard({ icon, value, label, delta, deltaType = 'neutral' }: Props) {
  return (
    <div className="metric-card card">
      <span className="metric-icon" aria-hidden="true">{icon}</span>
      <span className="metric-value">{value}</span>
      <span className="metric-label">{label}</span>
      {delta && (
        <span className={`metric-delta metric-delta--${deltaType}`}>{delta}</span>
      )}
    </div>
  )
}
