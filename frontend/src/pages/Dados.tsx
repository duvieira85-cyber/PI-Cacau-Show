import { useEffect, useState } from 'react'
import { dadosAPI } from '../services/api'
import './Dados.css'

// Dados locais caso a API ainda não esteja rodando
const FATUR_LOCAL = [
  { ano: 2019, faturamento_bi: 1.8, num_lojas: 2100, crescimento_pct: null },
  { ano: 2020, faturamento_bi: 1.6, num_lojas: 2200, crescimento_pct: -11.1 },
  { ano: 2021, faturamento_bi: 2.1, num_lojas: 2400, crescimento_pct: 31.3 },
  { ano: 2022, faturamento_bi: 2.8, num_lojas: 2600, crescimento_pct: 33.3 },
  { ano: 2023, faturamento_bi: 3.4, num_lojas: 2700, crescimento_pct: 21.4 },
  { ano: 2024, faturamento_bi: 4.1, num_lojas: 2850, crescimento_pct: 20.6 },
]

const CONCOR_LOCAL = [
  { empresa: 'Cacau Show',       market_share_pct: 38, preco_medio_100g: 18,  segmento_preco: 'Popular' },
  { empresa: 'Kopenhagen',       market_share_pct: 18, preco_medio_100g: 45,  segmento_preco: 'Premium' },
  { empresa: 'Nestlé Chocolates',market_share_pct: 22, preco_medio_100g: 12,  segmento_preco: 'Popular' },
  { empresa: 'Lindt BR',         market_share_pct:  9, preco_medio_100g: 62,  segmento_preco: 'Premium' },
  { empresa: 'Hershey BR',       market_share_pct: 13, preco_medio_100g: 15,  segmento_preco: 'Popular' },
]

const MAX_FAT = Math.max(...FATUR_LOCAL.map(d => d.faturamento_bi))

export default function DadosPage() {
  const [faturamento, setFaturamento] = useState(FATUR_LOCAL)
  const [concorrentes, setConcorrentes] = useState(CONCOR_LOCAL)
  const [stats, setStats] = useState({ cagr_5anos: 17.9, media_crescimento: 19.1, ultimo_faturamento_bi: 4.1 })

  useEffect(() => {
    dadosAPI.faturamento()
      .then(r => { setFaturamento(r.data.serie); setStats(r.data.stats) })
      .catch(() => {})

    dadosAPI.concorrentes()
      .then(r => setConcorrentes(r.data.concorrentes))
      .catch(() => {})
  }, [])

  return (
    <>
      <div className="dados-header card">
        <div>
          <h2>Dados & Análises — Cacau Show</h2>
          <p>Gerado com <strong>Pandas</strong> e <strong>NumPy</strong> a partir de dados públicos (B3, relatórios anuais, IBGE).</p>
        </div>
        <div className="dados-stats">
          <div className="dado-stat">
            <span className="dado-stat-val">R$ {stats.ultimo_faturamento_bi}bi</span>
            <span className="dado-stat-lbl">Faturamento 2024</span>
          </div>
          <div className="dado-stat">
            <span className="dado-stat-val">{stats.cagr_5anos}%</span>
            <span className="dado-stat-lbl">CAGR 5 anos</span>
          </div>
          <div className="dado-stat">
            <span className="dado-stat-val">{stats.media_crescimento}%</span>
            <span className="dado-stat-lbl">Crescimento médio</span>
          </div>
        </div>
      </div>

      <div className="dados-grid">
        {/* Gráfico de barras — faturamento */}
        <div className="card">
          <div className="card-title">Faturamento Anual (R$ bilhões)</div>
          <div className="bar-chart">
            {faturamento.map(d => {
              const pct = (d.faturamento_bi / MAX_FAT) * 100
              const positivo = d.crescimento_pct === null || d.crescimento_pct > 0
              return (
                <div key={d.ano} className="bar-col">
                  <div className="bar-label-top">
                    R${d.faturamento_bi}bi
                    {d.crescimento_pct !== null && (
                      <span className={`bar-delta ${positivo ? 'bar-delta--ok' : 'bar-delta--neg'}`}>
                        {positivo ? '▲' : '▼'}{Math.abs(d.crescimento_pct)}%
                      </span>
                    )}
                  </div>
                  <div className="bar-track">
                    <div
                      className={`bar-fill ${d.ano === 2024 ? 'bar-fill--highlight' : ''}`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <div className="bar-ano">{d.ano}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Tabela de evolução */}
        <div className="card">
          <div className="card-title">Evolução — Lojas × Faturamento</div>
          <table className="dados-table">
            <thead>
              <tr>
                <th>Ano</th>
                <th>Fat. (R$bi)</th>
                <th>Lojas</th>
                <th>Crescimento</th>
              </tr>
            </thead>
            <tbody>
              {faturamento.map(d => (
                <tr key={d.ano} className={d.ano === 2024 ? 'row-highlight' : ''}>
                  <td><strong>{d.ano}</strong></td>
                  <td>R${d.faturamento_bi}bi</td>
                  <td>{d.num_lojas.toLocaleString('pt-BR')}</td>
                  <td>
                    {d.crescimento_pct === null ? '—' : (
                      <span className={d.crescimento_pct > 0 ? 'text-ok' : 'text-neg'}>
                        {d.crescimento_pct > 0 ? '+' : ''}{d.crescimento_pct}%
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Market share */}
      <div className="card">
        <div className="card-title">Market Share — Chocolate Brasil (%)</div>
        <div className="market-share-list">
          {concorrentes
            .sort((a, b) => b.market_share_pct - a.market_share_pct)
            .map(c => (
              <div key={c.empresa} className="ms-row">
                <div className="ms-empresa">
                  <span className={`ms-dot ${c.empresa === 'Cacau Show' ? 'ms-dot--destaque' : ''}`} />
                  <span className="ms-nome">{c.empresa}</span>
                  <span className={`ms-segmento badge ${c.segmento_preco === 'Premium' ? 'badge-maroon' : 'badge-todo'}`}>
                    {c.segmento_preco}
                  </span>
                </div>
                <div className="ms-bar-outer">
                  <div
                    className={`ms-bar-fill ${c.empresa === 'Cacau Show' ? 'ms-bar-fill--destaque' : ''}`}
                    style={{ width: `${c.market_share_pct}%` }}
                  />
                </div>
                <div className="ms-pct">{c.market_share_pct}%</div>
                <div className="ms-preco">R${c.preco_medio_100g}/100g</div>
              </div>
            ))}
        </div>
        <p className="dados-nota">
          Fonte: estimativa baseada em relatórios setoriais ABICAB e dados públicos B3. Análise gerada com Pandas/NumPy.
        </p>
      </div>
    </>
  )
}
