import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import './Sidebar.css'

const NAV = [
  {
    section: 'Visão Geral',
    items: [
      { to: '/',          label: 'Dashboard',    icon: '⊞' },
      { to: '/relatorio', label: 'Relatório',     icon: '📄' },
    ],
  },
  {
    section: 'Análises',
    items: [
      { to: '/cronograma', label: 'Cronograma',  icon: '🗓' },
      { to: '/swot',       label: 'SWOT',         icon: '📊' },
      { to: '/bsc',        label: 'BSC',           icon: '⊠' },
      { to: '/acoes',      label: '5W2H / PDCA',  icon: '✅' },
      { to: '/logomarca',  label: 'Semiótica',    icon: '🎨' },
    ],
  },
  {
    section: 'Ferramentas',
    items: [
      { to: '/dados',  label: 'Dados (Pandas)',  icon: '📈' },
      { to: '/kanban', label: 'Kanban',           icon: '🗂' },
    ],
  },
  {
    section: 'Administração',
    items: [
      { to: '/users', label: 'Usuários', icon: '👥' },
      { to: '/register', label: 'Cadastrar Usuário', icon: '👤' },
    ],
  },
]

function getLoggedUser() {
  const token = localStorage.getItem('access_token')
  const savedName = localStorage.getItem('username')
  if (!token && !savedName) return null

  try {
    const payload = token ? JSON.parse(atob(token.split('.')[1])) : {}
    const username = payload.username || payload.user_name || savedName || null

    return {
      username,
      initials: username
        ? username
            .split(/[^A-Za-z0-9]+/)
            .filter(Boolean)
            .map((part: string) => part[0].toUpperCase())
            .join('')
        : null,
    }
  } catch {
    if (!savedName) return null
    return {
      username: savedName,
      initials: savedName
        .split(/[^A-Za-z0-9]+/)
        .filter(Boolean)
        .map((part: string) => part[0].toUpperCase())
        .join(''),
    }
  }
}

export default function Sidebar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const loggedUser = getLoggedUser()

  function handleLogout() {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('username')
    navigate('/login')
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-circle">CS</div>
        <div className="logo-text">
          <span className="logo-name">CacauShow PI</span>
          <span className="logo-sub">Projeto Integrador I</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV.map((group) => (
          <div key={group.section} className="nav-group">
            <span className="nav-section">{group.section}</span>
            {group.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'nav-item--active' : ''}`
                }
              >
                <span className="nav-icon" aria-hidden="true">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-avatar">{loggedUser?.initials ?? 'US'}</div>
        <div className="user-info">
          <span className="user-name">{loggedUser?.username ?? 'Usuário'}</span>
          <span className="user-role">Grupo Cacau Show</span>
        </div>
        <button type="button" className="logout-button" onClick={handleLogout}>
          Sair
        </button>
      </div>
    </aside>
  )
}
