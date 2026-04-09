import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authAPI } from '../services/api'
import './Login.css'

function parseApiError(error: any): string {
  const responseData = error?.response?.data

  if (typeof responseData === 'string') {
    return responseData
  }

  if (responseData) {
    const messages: string[] = []

    const collect = (value: any) => {
      if (typeof value === 'string') {
        messages.push(value)
      } else if (Array.isArray(value)) {
        value.forEach(collect)
      } else if (typeof value === 'object' && value !== null) {
        Object.values(value).forEach(collect)
      }
    }

    collect(responseData)

    if (messages.length > 0) {
      // Traduzir mensagens comuns do Django
      return messages.map(msg => {
        if (msg.includes('already exists') || msg.includes('já existe')) {
          if (msg.includes('username')) {
            return 'Este nome de usuário já está em uso.'
          }
          if (msg.includes('email')) {
            return 'Este email já está cadastrado.'
          }
          return 'Este valor já está em uso.'
        }
        return msg
      }).join(' ')
    }
  }

  return error?.message || 'Não foi possível cadastrar o usuário.'
}

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '', password2: '' })
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setErro('')

    if (form.password.length < 3) {
      setErro('A senha deve ter pelo menos 3 caracteres.')
      return
    }

    if (form.password !== form.password2) {
      setErro('As senhas não coincidem.')
      return
    }

    setLoading(true)
    try {
      await authAPI.register(form.username, form.email, form.password, form.password2)
      navigate('/login')
    } catch (error: any) {
      console.error('Registration error:', error)
      const errorMessage = parseApiError(error)

      // Se for erro de username já existente, sugerir alternativas
      if (errorMessage.includes('nome de usuário já está em uso') || errorMessage.includes('username')) {
        const baseUsername = form.username.replace(/[^a-zA-Z0-9@.+\-_]/g, '').toLowerCase()
        const suggestions = [
          `${baseUsername}2`,
          `${baseUsername}_2`,
          `${baseUsername}2024`,
          `${baseUsername}_${Date.now().toString().slice(-4)}`
        ]
        setErro(`${errorMessage} Sugestões: ${suggestions.slice(0, 2).join(', ')}`)
      } else if (errorMessage.includes('email já está cadastrado') || errorMessage.includes('email')) {
        setErro(`${errorMessage} Use outro endereço de email.`)
      } else {
        setErro(errorMessage)
      }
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
          Cadastre<br />um novo usuário
        </h1>
        <p className="login-desc">
          Crie acesso para entrar na plataforma usando credenciais do Django admin.
        </p>
      </div>

      <div className="login-right">
        <form className="login-form" onSubmit={handleRegister}>
          <h2 className="login-form-title">Cadastro</h2>
          <p className="login-form-sub">Crie um usuário para acessar o painel</p>

          {erro && (
            <div className="login-erro">
              {erro}
              <button
                type="button"
                className="login-link"
                style={{ marginLeft: '1rem', textDecoration: 'underline' }}
                onClick={() => {
                  setErro('')
                  setForm({ username: '', email: '', password: '', password2: '' })
                }}
              >
                Limpar formulário
              </button>
            </div>
          )}

          <div className="login-field">
            <label htmlFor="username">Usuário</label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              placeholder="ex: Eduardo Vieira"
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
              autoComplete="new-password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password2">Confirmar senha</label>
            <input
              id="password2"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={form.password2}
              onChange={e => setForm(f => ({ ...f, password2: e.target.value }))}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary login-submit"
            disabled={loading}
          >
            {loading ? 'Cadastrando…' : 'Cadastrar usuário'}
          </button>

          <p className="login-hint">
            Já tem conta? <button type="button" className="login-link" onClick={() => navigate('/login')}>Entrar</button>
          </p>
        </form>
      </div>
    </div>
  )
}
