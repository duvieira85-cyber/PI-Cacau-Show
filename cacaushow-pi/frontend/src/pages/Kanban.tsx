import { useState } from 'react'
import './Kanban.css'

type Status = 'backlog' | 'todo' | 'doing' | 'done'

interface Tarefa {
  id: number
  titulo: string
  etapa: string
  responsavel: string
  status: Status
  prazo: string
}

const INICIAL: Tarefa[] = [
  { id: 1,  titulo: 'Finalizar análise SWOT',            etapa: 'S7',  responsavel: 'AM', status: 'doing',   prazo: '2025-06-14' },
  { id: 2,  titulo: 'Análise semiótica logomarca',       etapa: 'S7',  responsavel: 'LL', status: 'doing',   prazo: '2025-06-14' },
  { id: 3,  titulo: 'Commit versão 3 no GitHub',        etapa: 'S7',  responsavel: 'EV', status: 'todo',    prazo: '2025-06-15' },
  { id: 4,  titulo: 'Definir objetivos SMART',           etapa: 'S8',  responsavel: 'AM', status: 'todo',    prazo: '2025-06-21' },
  { id: 5,  titulo: 'Criar gráficos com Pandas',         etapa: 'S8',  responsavel: 'DL', status: 'todo',    prazo: '2025-06-21' },
  { id: 6,  titulo: 'Montar BSC — perspectivas',         etapa: 'S9',  responsavel: 'LS', status: 'backlog', prazo: '2025-06-28' },
  { id: 7,  titulo: 'Elaborar tabela 5W2H',              etapa: 'S10', responsavel: 'AM', status: 'backlog', prazo: '2025-07-05' },
  { id: 8,  titulo: 'Pesquisa ambiente externo',         etapa: 'S5',  responsavel: 'DL', status: 'done',    prazo: '2025-05-31' },
  { id: 9,  titulo: 'Organograma Cacau Show',            etapa: 'S4',  responsavel: 'LL', status: 'done',    prazo: '2025-05-24' },
  { id: 10, titulo: 'Configurar repositório GitHub',     etapa: 'S3',  responsavel: 'EV', status: 'done',    prazo: '2025-05-17' },
]

const COLUNAS: { status: Status; label: string; cor: string }[] = [
  { status: 'backlog', label: 'Backlog',     cor: 'gray'   },
  { status: 'todo',    label: 'A Fazer',     cor: 'gold'   },
  { status: 'doing',   label: 'Fazendo',     cor: 'maroon' },
  { status: 'done',    label: 'Concluído',   cor: 'green'  },
]

const AVATARES: Record<string, string> = {
  AM: '#6B1A2B', DL: '#854F0B', EV: '#185FA5', LS: '#3B6D11', LL: '#693565',
}

export default function KanbanPage() {
  const [tarefas, setTarefas] = useState(INICIAL)
  const [dragId,  setDragId]  = useState<number | null>(null)
  const [novoTitulo, setNovoTitulo] = useState('')
  const [novoResp,   setNovoResp]   = useState('AM')

  function mover(id: number, destino: Status) {
    setTarefas(ts => ts.map(t => t.id === id ? { ...t, status: destino } : t))
  }

  function adicionar() {
    if (!novoTitulo.trim()) return
    const nova: Tarefa = {
      id:          Date.now(),
      titulo:      novoTitulo.trim(),
      etapa:       'S7',
      responsavel: novoResp,
      status:      'todo',
      prazo:       '',
    }
    setTarefas(ts => [...ts, nova])
    setNovoTitulo('')
  }

  function remover(id: number) {
    setTarefas(ts => ts.filter(t => t.id !== id))
  }

  return (
    <>
      {/* Barra de nova tarefa */}
      <div className="kanban-add card">
        <input
          placeholder="Nova tarefa…"
          value={novoTitulo}
          onChange={e => setNovoTitulo(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && adicionar()}
          style={{ flex: 1 }}
        />
        <select value={novoResp} onChange={e => setNovoResp(e.target.value)}>
          {Object.keys(AVATARES).map(k => <option key={k}>{k}</option>)}
        </select>
        <button className="btn btn-primary" onClick={adicionar}>+ Adicionar</button>
      </div>

      {/* Board */}
      <div className="kanban-board">
        {COLUNAS.map(col => {
          const cards = tarefas.filter(t => t.status === col.status)
          return (
            <div
              key={col.status}
              className="kanban-col"
              onDragOver={e => e.preventDefault()}
              onDrop={() => dragId !== null && mover(dragId, col.status)}
            >
              <div className={`kanban-col-header kanban-col-header--${col.cor}`}>
                <span className="kanban-col-label">{col.label}</span>
                <span className="kanban-col-count">{cards.length}</span>
              </div>

              <div className="kanban-cards">
                {cards.map(t => (
                  <div
                    key={t.id}
                    className="kanban-card"
                    draggable
                    onDragStart={() => setDragId(t.id)}
                    onDragEnd={() => setDragId(null)}
                  >
                    <div className="kanban-card-top">
                      <span className="kanban-etapa-badge">{t.etapa}</span>
                      <button
                        className="kanban-remove"
                        onClick={() => remover(t.id)}
                        title="Remover"
                      >×</button>
                    </div>
                    <div className="kanban-card-titulo">{t.titulo}</div>
                    <div className="kanban-card-bottom">
                      <div
                        className="kanban-avatar"
                        style={{ background: AVATARES[t.responsavel] ?? '#888' }}
                        title={t.responsavel}
                      >{t.responsavel}</div>
                      {t.prazo && (
                        <span className="kanban-prazo">
                          {new Date(t.prazo).toLocaleDateString('pt-BR', { day:'2-digit', month:'short' })}
                        </span>
                      )}
                    </div>
                  </div>
                ))}

                {cards.length === 0 && (
                  <div className="kanban-empty">Arraste cards aqui</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
