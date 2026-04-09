import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { dadosAPI, projetoAPI, setAuthToken } from '../services/api'
import ProgressBar from '../components/ProgressBar'
import MetricCard from '../components/MetricCard'
import './Dashboard.css'

type EtapaStatus = 'todo' | 'active' | 'done'

type Etapa = {
  id?: number
  numero: number
  nome: string
  semana: number
  status: EtapaStatus
  descricao?: string
}

type Membro = {
  id?: number
  iniciais: string
  nome: string
  papel: string
  email?: string
  ativo: boolean
}

const ETAPAS_DEFAULT: Etapa[] = [
  { numero: 1, nome: 'Formacao do grupo e empresa', semana: 1, status: 'done' },
  { numero: 2, nome: 'Selecao da empresa e escopo', semana: 2, status: 'done' },
  { numero: 3, nome: 'Infraestrutura (GitHub/Kanban)', semana: 3, status: 'done' },
  { numero: 4, nome: 'Pesquisa - Ambiente Interno', semana: 4, status: 'done' },
  { numero: 5, nome: 'Pesquisa - Ambiente Externo', semana: 5, status: 'done' },
  { numero: 6, nome: 'Cultura Organizacional', semana: 6, status: 'done' },
  { numero: 7, nome: 'Analise SWOT + Semiotica', semana: 7, status: 'active' },
  { numero: 8, nome: 'Objetivos SMART', semana: 8, status: 'todo' },
  { numero: 9, nome: 'Balanced Scorecard (BSC)', semana: 9, status: 'todo' },
  { numero: 10, nome: 'Plano de Acao 5W2H', semana: 10, status: 'todo' },
  { numero: 11, nome: 'Revisao geral + Pandas/NumPy', semana: 11, status: 'todo' },
  { numero: 12, nome: 'Entrega preliminar + feedback', semana: 12, status: 'todo' },
  { numero: 13, nome: 'Ajustes finais do relatorio', semana: 13, status: 'todo' },
  { numero: 14, nome: 'Apresentacao - Mostra', semana: 14, status: 'todo' },
  { numero: 15, nome: 'Autoavaliacao e encerramento', semana: 15, status: 'todo' },
]

const SWOT_PREVIEW = {
  F: ['Marca forte (bordo/dourado)', '+2.700 franquias', 'Produto premium acessivel'],
  W: ['Alta sazonalidade (Pascoa)', 'Dependencia de commodities'],
  O: ['Crescimento do e-commerce', 'Mercado de bem-estar', 'Expansao internacional'],
  T: ['Variacao cambial do cacau', 'Marcas globais premium'],
}

const STATUS_LABEL: Record<EtapaStatus, string> = {
  done: 'Concluido',
  active: 'Em andamento',
  todo: 'A fazer',
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [resumo, setResumo] = useState<any>(null)
  const [etapas, setEtapas] = useState<Etapa[]>(ETAPAS_DEFAULT)
  const [membros, setMembros] = useState<Membro[]>([])
  const [membrosCarregando, setMembrosCarregando] = useState(true)
  const [membrosErro, setMembrosErro] = useState<string | null>(null)

  const [novoMembro, setNovoMembro] = useState({ nome: '', papel: '', email: '' })
  const [salvandoMembro, setSalvandoMembro] = useState(false)
  const [formErro, setFormErro] = useState<string | null>(null)
  const [statusErro, setStatusErro] = useState<string | null>(null)

  function gerarIniciais(nome: string) {
    const partes = nome.trim().split(/\s+/).filter(Boolean).slice(0, 2)
    if (!partes.length) return 'NA'
    return partes.map((p) => p[0]).join('').toUpperCase()
  }

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (token) {
      setAuthToken(token)
    }

    dadosAPI.resumo().then((r) => setResumo(r.data)).catch(() => {})

    projetoAPI
      .etapas()
      .then((r) => {
        if (!r.data?.length) return

        const fromApi = r.data.map((e: any) => ({
          id: e.id,
          numero: e.numero,
          nome: e.nome,
          semana: e.semana,
          status: e.status as EtapaStatus,
          descricao: e.descricao,
        }))

        const merged = ETAPAS_DEFAULT.map((d) => {
          const found = fromApi.find((f: Etapa) => f.numero === d.numero)
          return found ? { ...d, ...found } : d
        })

        setEtapas(merged)
      })
      .catch(() => {})

    projetoAPI
      .membros()
      .then((r) => {
        setMembros(r.data)
        setMembrosErro(null)
      })
      .catch((err: any) => {
        const status = err?.response?.status
        if (status === 401) {
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          navigate('/login')
          return
        }
        setMembrosErro('Nao foi possivel carregar os membros da equipe. Verifique sua autenticacao.')
      })
      .finally(() => setMembrosCarregando(false))
  }, [navigate])

  async function alterarStatusEtapa(etapa: Etapa, status: EtapaStatus) {
    const previous = etapa.status
    setStatusErro(null)
    setEtapas((prev) => prev.map((e) => (e.numero === etapa.numero ? { ...e, status } : e)))

    try {
      if (etapa.id) {
        await projetoAPI.updateEtapa(etapa.id, { status })
        return
      }

      const { data } = await projetoAPI.createEtapa({
        numero: etapa.numero,
        nome: etapa.nome,
        semana: etapa.semana,
        status,
        descricao: etapa.descricao ?? '',
      })

      setEtapas((prev) => prev.map((e) => (e.numero === etapa.numero ? { ...e, id: data.id, status: data.status } : e)))
    } catch {
      setEtapas((prev) => prev.map((e) => (e.numero === etapa.numero ? { ...e, status: previous } : e)))
      setStatusErro('Nao foi possivel atualizar o status da etapa agora.')
    }
  }

  function adicionarMembro(e: React.FormEvent) {
    e.preventDefault()
    setFormErro(null)

    const nome = novoMembro.nome.trim()
    const papel = novoMembro.papel.trim()
    const email = novoMembro.email.trim()

    if (!nome || !papel) {
      setFormErro('Preencha nome e papel para adicionar integrante.')
      return
    }

    setSalvandoMembro(true)
    projetoAPI
      .createMembro({ nome, papel, email, ativo: true, iniciais: gerarIniciais(nome) })
      .then((r) => {
        setMembros((prev) => [...prev, r.data])
        setNovoMembro({ nome: '', papel: '', email: '' })
        setMembrosErro(null)
      })
      .catch((err: any) => {
        const status = err?.response?.status
        if (status === 401) {
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          navigate('/login')
          return
        }
        setFormErro('Nao foi possivel salvar o integrante. Confira os dados e tente novamente.')
      })
      .finally(() => setSalvandoMembro(false))
  }

  function removerMembro(id: number, nome: string) {
    if (!window.confirm(`Tem certeza que deseja remover ${nome} da equipe?`)) return

    projetoAPI
      .deleteMembro(id)
      .then(() => setMembros((prev) => prev.filter((m) => m.id !== id)))
      .catch((err: any) => {
        const status = err?.response?.status
        if (status === 401) {
          window.alert('Sessao expirada ou nao autenticada. Faca login novamente.')
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          navigate('/login')
          return
        }
        window.alert(`Nao foi possivel remover ${nome}. Verifique se voce esta autenticado e tente novamente.`)
      })
  }

  const done = etapas.filter((e) => e.status === 'done').length
  const pct = Math.round((done / etapas.length) * 100)

  return (
    <>
      <ProgressBar label="Progresso Geral do Projeto" value={pct} etapas={etapas} />

      <div className="grid-4">
        <MetricCard icon="?" value={done} label="Etapas concluidas" delta={`de ${etapas.length} semanas`} deltaType="ok" />
        <MetricCard icon="??" value={12} label="Commits GitHub" delta="3 esta semana" deltaType="ok" />
        <MetricCard icon="??" value={membros.length} label="Integrantes" delta="todos ativos" deltaType="ok" />
        <MetricCard icon="?" value={resumo?.tarefas_pendentes ?? 3} label="Tarefas pendentes" delta="prazo: 5 dias" deltaType="warn" />
      </div>

      <div className="dash-row">
        <div className="card">
          <div className="card-title">Etapas do PI I</div>
          {statusErro && <div className="membros-error">{statusErro}</div>}
          <div className="etapas-list">
            {etapas.map((e) => (
              <div key={e.numero} className={`etapa-item etapa-item--${e.status}`}>
                <div className={`etapa-num etapa-num--${e.status}`}>{e.status === 'done' ? '?' : e.numero}</div>
                <span className="etapa-nome">{e.nome}</span>
                <div className="etapa-actions">
                  <span className={`badge badge-${e.status}`}>{STATUS_LABEL[e.status]}</span>
                  <select
                    className="etapa-select"
                    value={e.status}
                    onChange={(ev) => alterarStatusEtapa(e, ev.target.value as EtapaStatus)}
                  >
                    <option value="todo">A fazer</option>
                    <option value="active">Em andamento</option>
                    <option value="done">Concluido</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-right">
          <div className="card">
            <div className="card-title">SWOT - Previa</div>
            <div className="swot-grid">
              {(['F', 'W', 'O', 'T'] as const).map((cat) => (
                <div key={cat} className={`swot-cell swot-cell--${cat}`}>
                  <div className="swot-label">{{ F: 'Forcas', W: 'Fraquezas', O: 'Oportunidades', T: 'Ameacas' }[cat]}</div>
                  {SWOT_PREVIEW[cat].map((item, i) => (
                    <div key={i} className="swot-item">- {item}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title">Equipe</div>
            <div className="membros-hint">Cadastre integrantes aqui e use o botao x para remover quando necessario.</div>

            <form className="membro-form" onSubmit={adicionarMembro}>
              <input
                className="membro-input"
                type="text"
                placeholder="Nome completo"
                value={novoMembro.nome}
                onChange={(e) => setNovoMembro((prev) => ({ ...prev, nome: e.target.value }))}
                required
              />
              <input
                className="membro-input"
                type="text"
                placeholder="Papel (ex: Dados / Python)"
                value={novoMembro.papel}
                onChange={(e) => setNovoMembro((prev) => ({ ...prev, papel: e.target.value }))}
                required
              />
              <input
                className="membro-input"
                type="email"
                placeholder="Email (opcional)"
                value={novoMembro.email}
                onChange={(e) => setNovoMembro((prev) => ({ ...prev, email: e.target.value }))}
              />
              <button type="submit" className="membro-add" disabled={salvandoMembro}>
                {salvandoMembro ? 'Salvando...' : 'Adicionar membro'}
              </button>
            </form>

            {formErro && <div className="membros-error">{formErro}</div>}
            {membrosErro && <div className="membros-error">{membrosErro}</div>}

            <div className="membros-list">
              {!membrosCarregando && membros.length === 0 && !membrosErro && (
                <div className="membros-empty">Nenhum integrante cadastrado ainda.</div>
              )}

              {membros.map((m) => (
                <div key={m.id ?? m.iniciais} className="membro-row">
                  <div className="membro-avatar">{m.iniciais}</div>
                  <div className="membro-info">
                    <span className="membro-nome">{m.nome}</span>
                    <span className="membro-papel">{m.papel}</span>
                  </div>
                  <div className={`membro-status ${m.ativo ? 'membro-status--on' : 'membro-status--off'}`} />
                  {m.id && (
                    <button
                      type="button"
                      className="membro-remove"
                      onClick={() => removerMembro(m.id as number, m.nome)}
                      title="Remover integrante"
                    >
                      x
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
