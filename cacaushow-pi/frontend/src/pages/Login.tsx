import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authAPI, setAuthToken } from '../services/api'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm]       = useState({ username: '', password: '' })
  const [erro, setErro]       = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setErro('')
    setLoading(true)
    try {
      const { data } = await authAPI.login(form.username, form.password)
      localStorage.setItem('access_token', data.access)
      localStorage.setItem('refresh_token', data.refresh)
      localStorage.setItem('username', form.username)
      setAuthToken(data.access)
      navigate('/')
    } catch {
      setErro('Usuário ou senha incorretos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-shell">
      <div className="login-left">
        <div className="login-brand">
          <div className="login-logo">CS</div>
          <div>
            <div className="login-brand-name">CacauShow PI</div>
            <div className="login-brand-sub">Projeto Integrador I — CDN</div>
          </div>
        </div>
        <h1 className="login-headline">
          Conhecendo<br />o Negócio
        </h1>
        <p className="login-desc">
          Plataforma de gestão e análise do Projeto Integrador I do curso de
          Ciência de Dados para Negócios — Fatec Votorantim.
        </p>
        <div className="login-pills">
          {['SWOT', 'BSC', '5W2H', 'Pandas', 'GitHub', 'PDCA'].map(t => (
            <span key={t} className="login-pill">{t}</span>
          ))}
        </div>
      </div>

      <div className="login-right">
        <form className="login-form" onSubmit={handleLogin}>
          <h2 className="login-form-title">Entrar</h2>
          <p className="login-form-sub">Use suas credenciais do Django admin</p>

          {erro && <div className="login-erro">{erro}</div>}

          <div className="login-field">
            <label htmlFor="username">Usuário</label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              placeholder="ex: anderson"
              value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">Senha</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary login-submit"
            disabled={loading}
          >
            {loading ? 'Entrando…' : 'Entrar na plataforma'}
          </button>

          <p className="login-hint">
            Ainda não tem conta? <button type="button" className="login-link" onClick={() => navigate('/register')}>Cadastrar usuário</button>
          </p>
          <p className="login-hint">
            Ou crie uma conta via{' '}
            <code>python manage.py createsuperuser</code>
          </p>
        </form>
      </div>
    </div>
  )
}
