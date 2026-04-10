import './Bsc.css'

const BSC_DATA = [
  {
    perspectiva: 'Financeira',
    codigo: 'F',
    cor: 'maroon',
    icone: '💰',
    objetivos: [
      {
        descricao: 'Aumentar o faturamento anual em 18% até dezembro de 2025',
        indicador: 'Receita líquida anual (R$ bi)',
        meta: 'R$ 4,85 bi',
        prazo: '12 meses',
      },
      {
        descricao: 'Reduzir custo de matéria-prima em 8% via diversificação de fornecedores',
        indicador: 'Custo do cacau / receita (%)',
        meta: '< 22%',
        prazo: '18 meses',
      },
    ],
  },
  {
    perspectiva: 'Clientes / Mercado',
    codigo: 'C',
    cor: 'gold',
    icone: '🎯',
    objetivos: [
      {
        descricao: 'Aumentar participação no canal digital de 12% para 25% das vendas',
        indicador: '% vendas e-commerce / total',
        meta: '25%',
        prazo: '12 meses',
      },
      {
        descricao: 'Lançar linha de chocolates funcionais (sem açúcar, alto cacau) até Q2',
        indicador: 'Nº de SKUs funcionais lançados',
        meta: '6 SKUs',
        prazo: '6 meses',
      },
    ],
  },
  {
    perspectiva: 'Processos Internos',
    codigo: 'P',
    cor: 'green',
    icone: '⚙',
    objetivos: [
      {
        descricao: 'Reduzir tempo médio de entrega e-commerce de 5 para 2 dias úteis',
        indicador: 'Lead time médio (dias úteis)',
        meta: '2 dias',
        prazo: '9 meses',
      },
      {
        descricao: 'Automatizar 60% dos processos de gestão de estoque das franquias',
        indicador: '% franquias com sistema integrado',
        meta: '60%',
        prazo: '15 meses',
      },
    ],
  },
  {
    perspectiva: 'Aprendizado e Inovação',
    codigo: 'A',
    cor: 'info',
    icone: '🚀',
    objetivos: [
      {
        descricao: 'Capacitar 100% dos franqueados em vendas digitais e CRM até Q3',
        indicador: '% franqueados treinados',
        meta: '100%',
        prazo: '9 meses',
      },
      {
        descricao: 'Implantar dashboard de BI em tempo real para acompanhar KPIs de rede',
        indicador: 'Módulos de BI ativos',
        meta: '5 módulos',
        prazo: '12 meses',
      },
    ],
  },
]

export default function BscPage() {
  return (
    <>
      <div className="bsc-intro card">
        <h2>Balanced Scorecard — Cacau Show</h2>
        <p>
          Os objetivos estratégicos foram desdobrados nas quatro perspectivas do BSC,
          derivados dos insights da Análise SWOT. Cada objetivo inclui indicador (KPI) e meta mensurável.
        </p>
      </div>

      <div className="bsc-grid">
        {BSC_DATA.map(persp => (
          <div key={persp.codigo} className={`bsc-card bsc-card--${persp.cor}`}>
            <div className="bsc-card-header">
              <span className="bsc-icone" aria-hidden="true">{persp.icone}</span>
              <div>
                <div className="bsc-perspectiva">{persp.perspectiva}</div>
                <div className="bsc-codigo">Perspectiva {persp.codigo}</div>
              </div>
            </div>

            <div className="bsc-objetivos">
              {persp.objetivos.map((obj, i) => (
                <div key={i} className="bsc-objetivo">
                  <div className="bsc-obj-num">{i + 1}</div>
                  <div className="bsc-obj-body">
                    <div className="bsc-obj-desc">{obj.descricao}</div>
                    <div className="bsc-obj-meta-row">
                      <div className="bsc-kpi">
                        <span className="bsc-kpi-label">KPI</span>
                        <span className="bsc-kpi-val">{obj.indicador}</span>
                      </div>
                      <div className="bsc-kpi">
                        <span className="bsc-kpi-label">Meta</span>
                        <span className="bsc-kpi-val bsc-kpi-meta">{obj.meta}</span>
                      </div>
                      <div className="bsc-kpi">
                        <span className="bsc-kpi-label">Prazo</span>
                        <span className="bsc-kpi-val">{obj.prazo}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Mapa estratégico simplificado */}
      <div className="card">
        <div className="card-title">Mapa Estratégico — Relações de Causa e Efeito</div>
        <div className="mapa-estrategico">
          {BSC_DATA.map((persp, i) => (
            <div key={persp.codigo} className="mapa-nivel">
              <div className={`mapa-badge mapa-badge--${persp.cor}`}>{persp.perspectiva}</div>
              {persp.objetivos.map((obj, j) => (
                <div key={j} className="mapa-item">{obj.descricao.slice(0, 60)}…</div>
              ))}
              {i < BSC_DATA.length - 1 && (
                <div className="mapa-seta" aria-hidden="true">▲</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
