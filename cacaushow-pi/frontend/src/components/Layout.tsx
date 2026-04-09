import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Sidebar from './Sidebar'
import './Layout.css'

const PAGE_TITLES: Record<string, string> = {
  '/':           'Dashboard — Conhecendo o Negócio',
  '/cronograma': 'Cronograma de Execução',
  '/swot':       'Análise SWOT',
  '/bsc':        'Balanced Scorecard (BSC)',
  '/acoes':      'Plano de Ação — 5W2H / PDCA',
  '/dados':      'Dados & Análises (Pandas / NumPy)',
  '/kanban':     'Kanban — Gestão de Tarefas',
  '/logomarca':  'Análise Semiótica da Logomarca',
  '/relatorio':  'Relatório Final',
}

// Semana atual do projeto — ajuste conforme o semestre real
const SEMANA_ATUAL = 7
const TOTAL_SEMANAS = 15

export default function Layout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const title = PAGE_TITLES[pathname] ?? 'Projeto Integrador I'

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      navigate('/login')
    }
  }, [navigate])

  return (
    <div className="app-shell">
      <Sidebar />

      <div className="app-body">
        <header className="topbar">
          <h1 className="topbar-title">{title}</h1>
          <div className="topbar-right">
            <span className="topbar-badge topbar-badge--maroon">
              PI I · CDN · Fatec Votorantim
            </span>
            <span className="topbar-badge topbar-badge--gold">
              Semana {SEMANA_ATUAL}/{TOTAL_SEMANAS}
            </span>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
