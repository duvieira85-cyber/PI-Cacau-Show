import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Sidebar from './Sidebar'
import './Layout.css'

const PAGE_TITLES: Record<string, string> = {
  '/': 'Dashboard - Conhecendo o Negocio',
  '/cronograma': 'Cronograma de Execucao',
  '/swot': 'Analise SWOT',
  '/bsc': 'Balanced Scorecard (BSC)',
  '/acoes': 'Plano de Acao - 5W2H / PDCA',
  '/dados': 'Dados e Analises (Pandas / NumPy)',
  '/kanban': 'Kanban - Gestao de Tarefas',
  '/logomarca': 'Analise Semiotica da Logomarca',
  '/relatorio': 'Relatorio Final',
  '/admin': 'Painel Administrativo',
}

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
            <span className="topbar-badge topbar-badge--maroon">PI I · CDN · Fatec Votorantim</span>
            <span className="topbar-badge topbar-badge--gold">Semana {SEMANA_ATUAL}/{TOTAL_SEMANAS}</span>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
