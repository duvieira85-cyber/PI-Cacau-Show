import './ProgressBar.css'

interface Etapa {
  status: string
}

interface Props {
  label: string
  value: number
  etapas: Etapa[]
}

export default function ProgressBar({ label, value, etapas }: Props) {
  return (
    <div className="progress-card card">
      <div className="progress-header">
        <span className="progress-label">{label}</span>
        <span className="progress-pct">{value}%</span>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${value}%` }} />
      </div>

      <div className="progress-steps">
        {etapas.map((e, i) => (
          <div
            key={i}
            className={`progress-dot progress-dot--${e.status}`}
            title={`Semana ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
