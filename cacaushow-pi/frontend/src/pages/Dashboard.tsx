import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { dadosAPI, projetoAPI, setAuthToken } from '../services/api'
import ProgressBar from '../components/ProgressBar'
import MetricCard from '../components/MetricCard'
import './Dashboard.css'

const ETAPAS_DEFAULT = [
  { numero: 1,  nome: 'Formação do grupo e empresa',    semana: 1,  status: 'done' },
  { numero: 2,  nome: 'Seleção da empresa e escopo',    semana: 2,  status: 'done' },
  { numero: 3,  nome: 'Infraestrutura (GitHub/Kanban)', semana: 3,  status: 'done' },
  { numero: 4,  nome: 'Pesquisa — Ambiente Interno',    semana: 4,  status: 'done' },
  { numero: 5,  nome: 'Pesquisa — Ambiente Externo',    semana: 5,  status: 'done' },
  { numero: 6,  nome: 'Cultura Organizacional',         semana: 6,  status: 'done' },
  { numero: 7,  nome: 'Análise SWOT + Semiótica',       semana: 7,  status: 'active' },
  { numero: 8,  nome: 'Objetivos SMART',                semana: 8,  status: 'todo' },
  { numero: 9,  nome: 'Balanced Scorecard (BSC)',       semana: 9,  status: 'todo' },
  { numero: 10, nome: 'Plano de Ação 5W2H',             semana: 10, status: 'todo' },
  { numero: 11, nome: 'Revisão geral + Pandas/NumPy',   semana: 11, status: 'todo' },
  { numero: 12, nome: 'Entrega preliminar + feedback',  semana: 12, status: 'todo' },
  { numero: 13, nome: 'Ajustes finais do relatório',    semana: 13, status: 'todo' },
  { numero: 14, nome: 'Apresentação — Mostra',          semana: 14, status: 'todo' },
  { numero: 15, nome: 'Autoavaliação e encerramento',   semana: 15, status: 'todo' },
]

const MEMBROS_DEFAULT = [
  { id: 1, iniciais: 'AM', nome: 'Anderson Marques',  papel: 'Líder / SWOT',      ativo: true },
  { id: 2, iniciais: 'DL', nome: 'Danilo Leandro',    papel: 'Dados / Python',    ativo: true },
  { id: 3, iniciais: 'EV', nome: 'Eduardo Vieira',    papel: 'GitHub / Infra',    ativo: false },
  { id: 4, iniciais: 'LS', nome: 'Laura Segantin',    papel: 'Relatório / ABNT',  ativo: true },
  { id: 5, iniciais: 'LL', nome: 'Lilian Sampaio',    papel: 'Slides / Design',   ativo: true },
]

const SWOT_PREVIEW = {
  F: ['Marca forte (bordô/dourado)', '+2.700 franquias', 'Produto premium acessível'],
  W: ['Alta sazonalidade (Páscoa)', 'Dependência de commodities'],
  O: ['Crescimento do e-commerce', 'Mercado de bem-estar', 'Expansão internacional'],
  T: ['Variação cambial do cacau', 'Marcas globais premium'],
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [resumo, setResumo] = useState<any>(null)
  const [etapas, setEtapas] = useState(ETAPAS_DEFAULT)
  const [membros, setMembros] = useState<any[]>([])
  const [membrosCarregando, setMembrosCarregando] = useState(true)
  const [membrosErro, setMembrosErro] = useState<string | null>(null)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (token) {
      setAuthToken(token)
    }

    dadosAPI.resumo()
      .then(r => setResumo(r.data))
      .catch(() => {/* usa valores default abaixo */})

    projetoAPI.etapas()
      .then(r => r.data.length && setEtapas(r.data))
      .catch(() => {})

    projetoAPI.membros()
      .then(r => {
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
        setMembrosErro('Não foi possível carregar os membros da equipe. Verifique sua autenticação.')
      })
      .finally(() => setMembrosCarregando(false))
  }, [navigate])

  function removerMembro(id: number, nome: string) {
    if (!window.confirm(`Tem certeza que deseja remover ${nome} da equipe?`)) {
      return
    }

    projetoAPI.deleteMembro(id)
      .then(() => setMembros(prev => prev.filter(m => m.id !== id)))
      .catch((err: any) => {
        const status = err?.response?.status
        if (status === 401) {
          window.alert('Sessão expirada ou não autenticada. Faça login novamente.')
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          navigate('/login')
          return
        }
        window.alert(`Não foi possível remover ${nome}. Verifique se você está autenticado e tente novamente.`)
      })
  }

  const done   = etapas.filter(e => e.status === 'done').length
  const active = etapas.filter(e => e.status === 'active')
  const pct    = Math.round((done / etapas.length) * 100)

  return (
    <>
      {/* Barra de progresso geral */}
      <ProgressBar
        label="Progresso Geral do Projeto"
        value={pct}
        etapas={etapas}
      />

      {/* Métricas rápidas */}
      <div className="grid-4">
        <MetricCard icon="✔" value={done}    label="Etapas concluídas"   delta={`de ${etapas.length} semanas`}    deltaType="ok" />
        <MetricCard icon="📄" value={12}      label="Commits GitHub"      delta="3 esta semana"                     deltaType="ok" />
        <MetricCard icon="👥" value={membros.length} label="Integrantes"         delta="todos ativos"                      deltaType="ok" />
        <MetricCard icon="⚠" value={resumo?.tarefas_pendentes ?? 3} label="Tarefas pendentes" delta="prazo: 5 dias" deltaType="warn" />
      </div>

      {/* Linha central: etapas + lateral */}
      <div className="dash-row">

        {/* Etapas */}
        <div className="card">
          <div className="card-title">Etapas do PI I</div>
          <div className="etapas-list">
            {etapas.map((e) => (
              <div key={e.numero} className={`etapa-item etapa-item--${e.status}`}>
                <div className={`etapa-num etapa-num--${e.status}`}>
                  {e.status === 'done' ? '✓' : e.numero}
                </div>
                <span className="etapa-nome">{e.nome}</span>
                <span className={`badge badge-${e.status}`}>
                  {e.status === 'done' ? 'Concluído' : e.status === 'active' ? 'Em andamento' : `S${e.semana}`}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Coluna direita */}
        <div className="dash-right">

          {/* SWOT preview */}
          <div className="card">
            <div className="card-title">SWOT — Prévia</div>
            <div className="swot-grid">
              {(['F','W','O','T'] as const).map(cat => (
                <div key={cat} className={`swot-cell swot-cell--${cat}`}>
                  <div className="swot-label">
                    {{ F:'Forças', W:'Fraquezas', O:'Oportunidades', T:'Ameaças' }[cat]}
                  </div>
                  {SWOT_PREVIEW[cat].map((item, i) => (
                    <div key={i} className="swot-item">• {item}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Membros */}
          <div className="card">
            <div className="card-title">Equipe</div>
            <div className="membros-hint">Clique no botão × para remover qualquer membro; ainda não há formulário de cadastro nesta tela.</div>
            {membrosErro && <div className="membros-error">{membrosErro}</div>}
            <div className="membros-list">
              {membros.map(m => (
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
                      onClick={() => removerMembro(m.id, m.nome)}
                      title="Remover integrante"
                    >
                      ×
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
