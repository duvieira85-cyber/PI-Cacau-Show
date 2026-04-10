import { useEffect, useMemo, useState } from 'react'
import { projetoAPI } from '../services/api'
import './Kanban.css'

type Status = 'backlog' | 'todo' | 'doing' | 'done'

type Etapa = {
  id: number
  numero: number
  nome: string
}

type Tarefa = {
  id: number
  titulo: string
  descricao?: string
  etapa: number
  status: Status
  prazo?: string
}

const COLUNAS: { status: Status; label: string; cor: string }[] = [
  { status: 'backlog', label: 'Backlog', cor: 'gray' },
  { status: 'todo', label: 'A Fazer', cor: 'gold' },
  { status: 'doing', label: 'Fazendo', cor: 'maroon' },
  { status: 'done', label: 'Concluido', cor: 'green' },
]

const ETAPAS_BOOTSTRAP = [
  { numero: 1, nome: 'Formacao do grupo e empresa', semana: 1, status: 'done' as const },
  { numero: 2, nome: 'Selecao da empresa e escopo', semana: 2, status: 'done' as const },
  { numero: 3, nome: 'Infraestrutura (GitHub/Kanban)', semana: 3, status: 'done' as const },
  { numero: 4, nome: 'Pesquisa - Ambiente Interno', semana: 4, status: 'done' as const },
  { numero: 5, nome: 'Pesquisa - Ambiente Externo', semana: 5, status: 'done' as const },
  { numero: 6, nome: 'Cultura Organizacional', semana: 6, status: 'done' as const },
  { numero: 7, nome: 'Analise SWOT + Semiotica', semana: 7, status: 'active' as const },
]

export default function KanbanPage() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [etapas, setEtapas] = useState<Etapa[]>([])
  const [dragId, setDragId] = useState<number | null>(null)
  const [novoTitulo, setNovoTitulo] = useState('')
  const [novaEtapa, setNovaEtapa] = useState<number | null>(null)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    async function loadData() {
      setErro(null)
      try {
        const [etapasRes, tarefasRes] = await Promise.all([projetoAPI.etapas(), projetoAPI.tarefas()])

        let etapasApi = (etapasRes.data || []).map((e: any) => ({ id: e.id, numero: e.numero, nome: e.nome }))

        if (!etapasApi.length) {
          const createdEtapas = await Promise.all(ETAPAS_BOOTSTRAP.map((etapa) => projetoAPI.createEtapa(etapa)))
          etapasApi = createdEtapas.map((r: any) => ({ id: r.data.id, numero: r.data.numero, nome: r.data.nome }))
        }

        setEtapas(etapasApi)
        setNovaEtapa(etapasApi[0]?.id ?? null)

        let tarefasApi = (tarefasRes.data || []).map((t: any) => ({
          id: t.id,
          titulo: t.titulo,
          descricao: t.descricao,
          etapa: t.etapa,
          status: t.status as Status,
          prazo: t.prazo,
        }))

        if (!tarefasApi.length && etapasApi.length) {
          const etapa7 = etapasApi.find((e: Etapa) => e.numero === 7) ?? etapasApi[0]
          const createdTasks = await Promise.all([
            projetoAPI.createTarefa({ titulo: 'Finalizar analise SWOT', etapa: etapa7.id, status: 'doing', descricao: '', prazo: null, responsavel: null }),
            projetoAPI.createTarefa({ titulo: 'Ajustar itens de semiotica', etapa: etapa7.id, status: 'todo', descricao: '', prazo: null, responsavel: null }),
            projetoAPI.createTarefa({ titulo: 'Revisar backlog do PI', etapa: etapa7.id, status: 'backlog', descricao: '', prazo: null, responsavel: null }),
          ])

          tarefasApi = createdTasks.map((r: any) => ({
            id: r.data.id,
            titulo: r.data.titulo,
            descricao: r.data.descricao,
            etapa: r.data.etapa,
            status: r.data.status as Status,
            prazo: r.data.prazo,
          }))
        }

        setTarefas(tarefasApi)
      } catch {
        setErro('Nao foi possivel carregar o Kanban. Verifique login e dados de etapas/tarefas.')
      }
    }

    loadData()
  }, [])

  const etapaById = useMemo(() => {
    const map = new Map<number, Etapa>()
    etapas.forEach((e) => map.set(e.id, e))
    return map
  }, [etapas])

  async function mover(id: number, destino: Status) {
    const original = tarefas.find((t) => t.id === id)
    if (!original || original.status === destino) return

    setTarefas((prev) => prev.map((t) => (t.id === id ? { ...t, status: destino } : t)))

    try {
      await projetoAPI.updateTarefa(id, { status: destino })
    } catch {
      setTarefas((prev) => prev.map((t) => (t.id === id ? { ...t, status: original.status } : t)))
      setErro('Nao foi possivel mover a tarefa.')
    }
  }

  async function adicionar() {
    const titulo = novoTitulo.trim()
    if (!titulo || !novaEtapa) return

    try {
      const { data } = await projetoAPI.createTarefa({
        titulo,
        etapa: novaEtapa,
        status: 'todo',
        descricao: '',
        prazo: null,
        responsavel: null,
      })

      setTarefas((prev) => [
        ...prev,
        {
          id: data.id,
          titulo: data.titulo,
          descricao: data.descricao,
          etapa: data.etapa,
          status: data.status as Status,
          prazo: data.prazo,
        },
      ])
      setNovoTitulo('')
    } catch {
      setErro('Nao foi possivel adicionar tarefa. Confirme se existem etapas cadastradas.')
    }
  }

  async function remover(id: number) {
    const previous = tarefas
    setTarefas((prev) => prev.filter((t) => t.id !== id))
    try {
      await projetoAPI.deleteTarefa(id)
    } catch {
      setTarefas(previous)
      setErro('Nao foi possivel remover a tarefa.')
    }
  }

  return (
    <>
      <div className="kanban-add card">
        <input
          placeholder="Nova tarefa..."
          value={novoTitulo}
          onChange={(e) => setNovoTitulo(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && adicionar()}
          style={{ flex: 1 }}
        />
        <select value={novaEtapa ?? ''} onChange={(e) => setNovaEtapa(Number(e.target.value))}>
          {etapas.map((e) => (
            <option key={e.id} value={e.id}>{`S${e.numero} - ${e.nome}`}</option>
          ))}
        </select>
        <button className="btn btn-primary" onClick={adicionar}>
          + Adicionar
        </button>
      </div>

      {erro && <div className="membros-error">{erro}</div>}

      <div className="kanban-board">
        {COLUNAS.map((col) => {
          const cards = tarefas.filter((t) => t.status === col.status)
          return (
            <div
              key={col.status}
              className="kanban-col"
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => dragId !== null && mover(dragId, col.status)}
            >
              <div className={`kanban-col-header kanban-col-header--${col.cor}`}>
                <span className="kanban-col-label">{col.label}</span>
                <span className="kanban-col-count">{cards.length}</span>
              </div>

              <div className="kanban-cards">
                {cards.map((t) => (
                  <div
                    key={t.id}
                    className="kanban-card"
                    draggable
                    onDragStart={() => setDragId(t.id)}
                    onDragEnd={() => setDragId(null)}
                  >
                    <div className="kanban-card-top">
                      <span className="kanban-etapa-badge">
                        {(() => {
                          const etapa = etapaById.get(t.etapa)
                          return etapa ? `S${etapa.numero}` : 'S?'
                        })()}
                      </span>
                      <button className="kanban-remove" onClick={() => remover(t.id)} title="Remover">
                        ×
                      </button>
                    </div>

                    <div className="kanban-card-titulo">{t.titulo}</div>

                    {t.prazo && (
                      <div className="kanban-card-bottom">
                        <span className="kanban-prazo">
                          {new Date(t.prazo).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                        </span>
                      </div>
                    )}
                  </div>
                ))}

                {cards.length === 0 && <div className="kanban-empty">Arraste cards aqui</div>}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
