import { useState } from 'react'
import './Acoes.css'

const ACOES = [
  {
    id: 1,
    objetivo: 'Expandir canal digital — 12% → 25% das vendas',
    what:      'Lançar plataforma de e-commerce própria com entrega expressa',
    why:       'Capturar crescimento do mercado online de presentes e chocolates premium',
    who:       'Equipe de Marketing Digital + TI',
    where:     'Nacional — todas as regiões atendidas pelo estoque central',
    when:      'Início: Jan/2025 → Conclusão: Jun/2025',
    how:       'Contratação de agência UX, integração com marketplace (Mercado Livre, Shopee), campanhas Meta Ads',
    how_much:  'R$ 2,4 milhões',
    concluido: false,
  },
  {
    id: 2,
    objetivo: 'Reduzir custo de matéria-prima em 8%',
    what:      'Diversificar fornecedores de cacau com parceiros nacionais (BA, PA)',
    why:       'Reduzir vulnerabilidade cambial e garantir continuidade do fornecimento',
    who:       'Diretoria de Suprimentos + Gerência de Qualidade',
    where:     'Bahia e Pará — principais produtores nacionais de cacau fino',
    when:      'Início: Fev/2025 → Conclusão: Ago/2025',
    how:       'Visitas técnicas às cooperativas, certificação de qualidade, contratos de fornecimento de 12 meses',
    how_much:  'R$ 480 mil (logística + certificação)',
    concluido: false,
  },
  {
    id: 3,
    objetivo: 'Capacitar 100% dos franqueados em vendas digitais',
    what:      'Programa de treinamento online "Franchising Digital Cacau Show"',
    why:       'Aumentar vendas locais via canais digitais e reduzir ruptura de estoque',
    who:       'Academia Corporativa Cacau Show + equipe de franquias',
    where:     'Plataforma EAD — acesso remoto para todas as 2.700+ unidades',
    when:      'Início: Mar/2025 → Conclusão: Set/2025',
    how:       'Módulos EAD, mentorias mensais ao vivo, certificado de conclusão, trilha gamificada',
    how_much:  'R$ 750 mil',
    concluido: true,
  },
]

const PDCA = [
  {
    fase: 'Plan',
    titulo: 'Planejar',
    cor: 'maroon',
    descricao: 'Definição das ações via 5W2H, alinhadas aos objetivos SMART e perspectivas do BSC.',
    itens: ['Definir responsáveis e prazos', 'Alocar orçamento por iniciativa', 'Mapear riscos e planos de contingência'],
  },
  {
    fase: 'Do',
    titulo: 'Executar',
    cor: 'gold',
    descricao: 'Implementação das ações conforme o cronograma, com reuniões semanais de equipe.',
    itens: ['Executar ações por prioridade', 'Registrar ocorrências no sistema', 'Manter comunicação entre áreas'],
  },
  {
    fase: 'Check',
    titulo: 'Verificar',
    cor: 'info',
    descricao: 'Monitoramento mensal dos KPIs definidos no BSC via dashboard de Business Intelligence.',
    itens: ['Dashboard de KPIs em tempo real', 'Relatórios mensais às diretorias', 'Revisão trimestral dos indicadores'],
  },
  {
    fase: 'Act',
    titulo: 'Agir',
    cor: 'green',
    descricao: 'Ajustes no plano estratégico a cada trimestre com base nos resultados apurados.',
    itens: ['Corrigir desvios de metas', 'Realocar recursos se necessário', 'Documentar aprendizados para próximo ciclo'],
  },
]

const CABECALHOS = ['O quê? (What)', 'Por quê? (Why)', 'Quem? (Who)', 'Onde? (Where)', 'Quando? (When)', 'Como? (How)', 'Quanto? (How Much)']

export default function AcoesPage() {
  const [acoes, setAcoes] = useState(ACOES)
  const [expandido, setExpandido] = useState<number | null>(1)

  function toggleConcluido(id: number) {
    setAcoes(as => as.map(a => a.id === id ? { ...a, concluido: !a.concluido } : a))
  }

  return (
    <>
      {/* PDCA */}
      <div className="card">
        <div className="card-title">Ciclo PDCA — Implementação e Controle</div>
        <div className="pdca-grid">
          {PDCA.map((fase, i) => (
            <div key={fase.fase} className={`pdca-card pdca-card--${fase.cor}`}>
              <div className="pdca-fase-num">{i + 1}</div>
              <div className="pdca-fase-label">{fase.fase}</div>
              <div className="pdca-fase-titulo">{fase.titulo}</div>
              <p className="pdca-desc">{fase.descricao}</p>
              <ul className="pdca-itens">
                {fase.itens.map(item => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 5W2H accordion */}
      <div className="card">
        <div className="card-title">Plano de Ação — 5W2H</div>
        <div className="acoes-list">
          {acoes.map(acao => (
            <div
              key={acao.id}
              className={`acao-item ${acao.concluido ? 'acao-item--done' : ''}`}
            >
              <div
                className="acao-header"
                onClick={() => setExpandido(expandido === acao.id ? null : acao.id)}
              >
                <div className="acao-header-left">
                  <button
                    className={`acao-check ${acao.concluido ? 'acao-check--done' : ''}`}
                    onClick={e => { e.stopPropagation(); toggleConcluido(acao.id) }}
                    title={acao.concluido ? 'Marcar como pendente' : 'Marcar como concluído'}
                  >
                    {acao.concluido ? '✓' : ''}
                  </button>
                  <div>
                    <div className="acao-objetivo">{acao.objetivo}</div>
                    <div className="acao-what-preview">{acao.what}</div>
                  </div>
                </div>
                <div className="acao-header-right">
                  <span className="acao-custo">{acao.how_much}</span>
                  <span className={`badge ${acao.concluido ? 'badge-done' : 'badge-active'}`}>
                    {acao.concluido ? 'Concluído' : 'Em andamento'}
                  </span>
                  <span className="acao-chevron">{expandido === acao.id ? '▲' : '▼'}</span>
                </div>
              </div>

              {expandido === acao.id && (
                <div className="acao-body">
                  <table className="w5h2-table">
                    <tbody>
                      {[
                        ['O quê?',  acao.what],
                        ['Por quê?',acao.why],
                        ['Quem?',   acao.who],
                        ['Onde?',   acao.where],
                        ['Quando?', acao.when],
                        ['Como?',   acao.how],
                        ['Quanto?', acao.how_much],
                      ].map(([q, r]) => (
                        <tr key={q}>
                          <td className="w5h2-q">{q}</td>
                          <td className="w5h2-r">{r}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
