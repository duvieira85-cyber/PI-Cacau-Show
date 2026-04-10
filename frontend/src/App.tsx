import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import LoginPage from './pages/Login'
import RegisterPage from './pages/Register'
import UsersPage from './pages/Users'
import SwotPage from './pages/Swot'
import BscPage from './pages/Bsc'
import AcoesPage from './pages/Acoes'
import DadosPage from './pages/Dados'
import CronogramaPage from './pages/Cronograma'
import KanbanPage from './pages/Kanban'
import LogomarcaPage from './pages/Logomarca'
import RelatorioPage from './pages/Relatorio'
import AdminPage from './pages/Admin'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="cronograma" element={<CronogramaPage />} />
          <Route path="swot" element={<SwotPage />} />
          <Route path="bsc" element={<BscPage />} />
          <Route path="acoes" element={<AcoesPage />} />
          <Route path="logomarca" element={<LogomarcaPage />} />
          <Route path="dados" element={<DadosPage />} />
          <Route path="kanban" element={<KanbanPage />} />
          <Route path="relatorio" element={<RelatorioPage />} />
          <Route
            path="admin"
            element={(
              <ProtectedRoute>
                <AdminPage />
              </ProtectedRoute>
            )}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
