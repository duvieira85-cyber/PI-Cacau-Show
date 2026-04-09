import { useEffect, useMemo, useState } from 'react'
import { projetoAPI } from '../services/api'
import './Cronograma.css'

type EtapaStatus = 'done' | 'active' | 'todo'

type SemanaItem = {
  n: number
  titulo: string
  status: EtapaStatus
  entrega: string
}

const SEMANAS_BASE: SemanaItem[] = [
  { n: 1, titulo: 'Introducao e Formacao do Grupo', status: 'done', entrega: 'Grupos formados + segmento definido' },
  { n: 2, titulo: 'Selecao da Empresa e Escopo', status: 'done', entrega: 'Empresa aprovada + escopo do projeto' },
  { n: 3, titulo: 'Kick-off e Infraestrutura', status: 'done', entrega: 'GitHub + Kanban configurados' },
  { n: 4, titulo: 'Pesquisa - Ambiente Interno', status: 'done', entrega: 'Perfil da empresa documentado' },
  { n: 5, titulo: 'Pesquisa - Ambiente Externo', status: 'done', entrega: 'Analise de concorrentes e mercado' },
  { n: 6, titulo: 'Cultura Organizacional', status: 'done', entrega: 'Analise de cultura documentada' },
  { n: 7, titulo: 'SWOT + Semiotica da Logomarca', status: 'active', entrega: 'Matriz SWOT + analise semiotica (S7 *)' },
  { n: 8, titulo: 'Estrategias e Objetivos SMART', status: 'todo', entrega: 'Objetivos SMART definidos' },
  { n: 9, titulo: 'Balanced Scorecard (BSC)', status: 'todo', entrega: 'Quadro BSC com KPIs (entrega SWOT S9 *)' },
  { n: 10, titulo: 'Plano de Acao 5W2H', status: 'todo', entrega: 'Tabelas 5W2H elaboradas' },
  { n: 11, titulo: 'Revisao geral + Pandas/NumPy', status: 'todo', entrega: 'Analises quantitativas integradas (S11 *)' },
  { n: 12, titulo: 'Entrega Preliminar + Feedback', status: 'todo', entrega: 'Relatorio preliminar + slides enviados' },
  { n: 13, titulo: 'Ajustes Finais do Relatorio', status: 'todo', entrega: 'Versao final entregue (S13 *)' },
  { n: 14, titulo: 'Apresentacao - Mostra', status: 'todo', entrega: 'Apresentacao no formato Mostra' },
  { n: 15, titulo: 'Autoavaliacao e Encerramento', status: 'todo', entrega: 'Formulario + repositorio final' },
]

const DISCIPLINAS = [
  { nome: 'Projeto Integrador I', cor: '#6B1A2B', semanas: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] },
  { nome: 'Negocios e Organizacoes', cor: '#C9A84C', semanas: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
  { nome: 'Comportamento Organizacional', cor: '#3B6D11', semanas: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
  { nome: 'Producao de Texto e Metodologia', cor: '#185FA5', semanas: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] },
  { nome: 'Algoritmos e Estrutura de Dados I', cor: '#854F0B', semanas: [3, 4, 5, 6, 7, 8, 9, 10, 11] },
  { nome: 'Matematica Aplicada', cor: '#693565', semanas: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
]

export default function CronogramaPage() {
  const [semanas, setSemanas] = useState<SemanaItem[]>(SEMANAS_BASE)

  useEffect(() => {
    projetoAPI
      .etapas()
      .then((r) => {
        if (!r.data?.length) return

        const byNumero = new Map<number, EtapaStatus>()
        for (const etapa of r.data) {
          if (typeof etapa.numero === 'number' && (etapa.status === 'done' || etapa.status === 'active' || etapa.status === 'todo')) {
            byNumero.set(etapa.numero, etapa.status)
          }
        }

        setSemanas(SEMANAS_BASE.map((s) => (byNumero.has(s.n) ? { ...s, status: byNumero.get(s.n)! } : s)))
      })
      .catch(() => {})
  }, [])

  const semanaAtual = useMemo(() => {
    const active = semanas.find((s) => s.status === 'active')
    return active?.n ?? 7
  }, [semanas])

  return (
    <>
      <div className="cron-header card">
        <div>
          <h2>Cronograma de Execucao - 15 Semanas</h2>
          <p>
            Baseado no manual do PI I. Semana atual: <strong>S{semanaAtual}</strong>. Entregas marcadas com *.
          </p>
        </div>
        <div className="cron-legenda">
          <div className="cron-leg-item"><div className="cron-leg-dot cron-leg-dot--done" />Concluido</div>
          <div className="cron-leg-item"><div className="cron-leg-dot cron-leg-dot--active" />Em andamento</div>
          <div className="cron-leg-item"><div className="cron-leg-dot cron-leg-dot--todo" />Pendente</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Linha do Tempo</div>
        <div className="timeline">
          {semanas.map((s, i) => (
            <div key={s.n} className={`tl-item tl-item--${s.status}`}>
              <div className="tl-left">
                <div className={`tl-circle tl-circle--${s.status}`}>{s.status === 'done' ? '?' : s.n}</div>
                {i < semanas.length - 1 && <div className={`tl-line tl-line--${s.status}`} />}
              </div>
              <div className="tl-body">
                <div className="tl-semana-badge">Semana {s.n}</div>
                <div className="tl-titulo">{s.titulo}</div>
                <div className="tl-entrega">{s.entrega}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Disciplinas Integradoras - Cobertura por Semana</div>
        <div className="gantt">
          <div className="gantt-header">
            <div className="gantt-nome-col" />
            {semanas.map((s) => (
              <div key={s.n} className={`gantt-week-label ${s.n === semanaAtual ? 'gantt-week-label--current' : ''}`}>
                S{s.n}
              </div>
            ))}
          </div>
          {DISCIPLINAS.map((disc) => (
            <div key={disc.nome} className="gantt-row">
              <div className="gantt-nome" title={disc.nome}>{disc.nome.split(' ').slice(0, 3).join(' ')}</div>
              {semanas.map((s) => {
                const ativa = disc.semanas.includes(s.n)
                return (
                  <div
                    key={s.n}
                    className={`gantt-cell ${ativa ? 'gantt-cell--active' : ''} ${s.n === semanaAtual ? 'gantt-cell--current' : ''}`}
                    style={ativa ? { background: disc.cor + '30', borderColor: disc.cor + '60' } : {}}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
