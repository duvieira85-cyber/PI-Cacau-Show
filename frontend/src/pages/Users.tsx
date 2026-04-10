import { FormEvent, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authAPI, setAuthToken } from '../services/api'
import './Users.css'

interface User {
  id: number
  username: string
  email: string
  is_staff: boolean
  is_active: boolean
  date_joined: string
}

function getCurrentUserId(): number | null {
  const token = localStorage.getItem('access_token')
  if (!token) return null

  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.user_id ?? payload.id ?? null
  } catch {
    return null
  }
}

export default function Users() {
  const navigate = useNavigate()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({ username: '', email: '', password: '', password2: '' })
  const [formError, setFormError] = useState<string | null>(null)
  const [editError, setEditError] = useState<string | null>(null)
  const [editingUserId, setEditingUserId] = useState<number | null>(null)
  const [editForm, setEditForm] = useState({ username: '', email: '', is_staff: false, is_active: true, password: '', password2: '' })
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [toastVisible, setToastVisible] = useState(false)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const currentUserId = getCurrentUserId()

  function showToast(message: string, type: 'success' | 'error') {
    if (toastTimer.current) clearTimeout(toastTimer.current)
    setToast({ message, type })
    setToastVisible(true)
    toastTimer.current = setTimeout(() => {
      setToastVisible(false)
      setTimeout(() => setToast(null), 400)
    }, 5000)
  }

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      navigate('/login')
      return
    }

    setAuthToken(token)
    loadUsers()
  }, [navigate])

  async function loadUsers() {
    setLoading(true)
    setError(null)

    try {
      const { data } = await authAPI.users()
      setUsers(data)
    } catch (err: any) {
      const responseData = err?.response?.data
      let message = 'Erro ao carregar usuários.'

      if (err?.response?.status === 401) {
        message = 'Sessão expirada ou não autenticada. Faça login novamente.'
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        navigate('/login')
      } else if (responseData) {
        if (typeof responseData === 'string') {
          message = responseData
        } else if (responseData.detail) {
          message = responseData.detail
        } else if (responseData.error) {
          message = responseData.error
        } else {
          const values = Object.values(responseData)
          const textValues = values.flatMap((value: any) =>
            Array.isArray(value) ? value : typeof value === 'string' ? [value] : []
          )
          if (textValues.length > 0) message = textValues.join(' ')
        }
      }

      setError(message)
    } finally {
      setLoading(false)
    }
  }

  async function handleCreateUser(e: FormEvent) {
    e.preventDefault()
    setFormError(null)

    if (form.username.trim().length === 0) {
      setFormError('O nome do usuário é obrigatório.')
      return
    }

    if (form.password !== form.password2) {
      setFormError('As senhas não coincidem.')
      return
    }

    try {
      await authAPI.createUser(form.username, form.email, form.password, form.password2)
      showToast('Usuário cadastrado com sucesso.', 'success')
      setForm({ username: '', email: '', password: '', password2: '' })
      loadUsers()
    } catch (err: any) {
      const responseData = err?.response?.data
      let message = 'Erro ao cadastrar usuário.'
      if (typeof responseData === 'string') {
        message = responseData
      } else if (responseData?.detail) {
        message = responseData.detail
      } else if (responseData?.username) {
        message = responseData.username.join(' ')
      } else if (responseData?.email) {
        message = responseData.email.join(' ')
      } else if (responseData?.password) {
        message = responseData.password.join(' ')
      }
      setFormError(message)
    }
  }

  async function handleDeleteUser(id: number) {
    if (!window.confirm('Tem certeza que deseja excluir este usuário?')) {
      return
    }
    setLoading(true)
    try {
      await authAPI.deleteUser(id)
      showToast('Usuário excluído com sucesso.', 'error')
      loadUsers()
    } catch (err: any) {
      setError('Não foi possível excluir o usuário.')
    } finally {
      setLoading(false)
    }
  }

  function handleEditUser(user: User) {
    setEditingUserId(user.id)
    setEditForm({
      username: user.username,
      email: user.email,
      is_staff: user.is_staff,
      is_active: user.is_active,
      password: '',
      password2: '',
    })
    setEditError(null)
  }

  function cancelEdit() {
    setEditingUserId(null)
    setEditError(null)
    setEditSuccess(null)
  }

  async function handleSaveEdit(id: number) {
    setEditError(null)

    if (editForm.password || editForm.password2) {
      if (editForm.password !== editForm.password2) {
        setEditError('As senhas não coincidem.')
        return
      }
    }

    const payload: any = {
      username: editForm.username,
      email: editForm.email,
      is_staff: editForm.is_staff,
      is_active: editForm.is_active,
    }
    if (editForm.password) {
      payload.password = editForm.password
      payload.password2 = editForm.password2
    }

    try {
      await authAPI.updateUser(id, payload)
      showToast('Usuário atualizado com sucesso.', 'success')
      setEditingUserId(null)
      loadUsers()
    } catch (err: any) {
      const responseData = err?.response?.data
      let message = 'Erro ao atualizar usuário.'
      if (typeof responseData === 'string') {
        message = responseData
      } else if (responseData?.detail) {
        message = responseData.detail
      } else if (responseData?.username) {
        message = responseData.username.join(' ')
      } else if (responseData?.email) {
        message = responseData.email.join(' ')
      } else if (responseData?.password) {
        message = responseData.password.join(' ')
      }
      setEditError(message)
    }
  }

  if (loading) return <div className="users-loading">Carregando usuários...</div>

  return (
    <div className="users">
      {toast && (
        <div className={`users-toast users-toast--${toast.type} ${toastVisible ? 'users-toast--in' : 'users-toast--out'}`}>
          {toast.message}
        </div>
      )}

      <section className="users-panel">
        <div className="users-form-card">
          <h2>Cadastrar novo usuário</h2>
          <p className="users-form-sub">Crie um novo login diretamente na página de usuários.</p>

          {formError && <div className="users-error">{formError}</div>}

          <form className="users-form" onSubmit={handleCreateUser}>
            <label>
              Usuário
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                required
              />
            </label>
            <label>
              Senha
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                required
              />
            </label>
            <label>
              Confirmar senha
              <input
                type="password"
                value={form.password2}
                onChange={(e) => setForm((f) => ({ ...f, password2: e.target.value }))}
                required
              />
            </label>
            <button type="submit" className="users-refresh">
              Criar usuário
            </button>
          </form>
        </div>
      </section>

      {error ? (
        <div className="users-error-block">
          <div className="users-error">Erro: {error}</div>
          <div className="users-buttons">
            {!localStorage.getItem('access_token') ? (
              <button type="button" className="users-refresh" onClick={() => navigate('/login')}>
                Fazer login
              </button>
            ) : (
              <button type="button" className="users-refresh" onClick={() => loadUsers()}>
                Tentar novamente
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="users-table-wrap">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Perfil</th>
                  <th>Status</th>
                  <th>Cadastrado em</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {editError && (
                  <tr><td colSpan={5}><div className="users-error" style={{ margin: '0.5rem 0' }}>{editError}</div></td></tr>
                )}
                {users.map((user) => (
                  editingUserId === user.id ? (
                    <tr key={user.id} className="user-row-editing">
                      <td>
                        <input
                          className="users-table-input"
                          type="text"
                          value={editForm.username}
                          onChange={(e) => setEditForm((f) => ({ ...f, username: e.target.value }))}
                        />
                      </td>
                      <td>
                        <label className="user-checkbox">
                          <input
                            type="checkbox"
                            checked={editForm.is_staff}
                            onChange={(e) => setEditForm((f) => ({ ...f, is_staff: e.target.checked }))}
                          />
                          Admin
                        </label>
                      </td>
                      <td>
                        <label className="user-checkbox">
                          <input
                            type="checkbox"
                            checked={editForm.is_active}
                            onChange={(e) => setEditForm((f) => ({ ...f, is_active: e.target.checked }))}
                          />
                          Ativo
                        </label>
                      </td>
                      <td colSpan={1}>
                        <input
                          className="users-table-input"
                          type="password"
                          placeholder="Nova senha (opcional)"
                          autoComplete="new-password"
                          value={editForm.password}
                          onChange={(e) => setEditForm((f) => ({ ...f, password: e.target.value }))}
                        />
                        <input
                          className="users-table-input"
                          type="password"
                          placeholder="Confirmar senha"
                          autoComplete="new-password"
                          value={editForm.password2}
                          onChange={(e) => setEditForm((f) => ({ ...f, password2: e.target.value }))}
                          style={{ marginTop: '0.4rem' }}
                        />
                      </td>
                      <td>
                        <div className="user-table-actions">
                          <button type="button" className="users-action" onClick={() => handleSaveEdit(user.id)}>
                            Salvar
                          </button>
                          <button type="button" className="users-action secondary" onClick={cancelEdit}>
                            Cancelar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    <tr key={user.id} className="user-row">
                      <td className="user-col-name">{user.username}</td>
                      <td>{user.is_staff ? <span className="staff-badge">Admin</span> : <span className="user-badge">Usuário</span>}</td>
                      <td><span className={user.is_active ? 'status-badge active' : 'status-badge inactive'}>{user.is_active ? 'Ativo' : 'Inativo'}</span></td>
                      <td>{new Date(user.date_joined).toLocaleDateString('pt-BR')}</td>
                      <td>
                        <div className="user-table-actions">
                          <button type="button" className="users-action" onClick={() => handleEditUser(user)}>
                            Editar
                          </button>
                          <button
                            type="button"
                            className="users-action secondary"
                            onClick={() => handleDeleteUser(user.id)}
                            disabled={currentUserId === user.id}
                            title={currentUserId === user.id ? 'Não é possível excluir seu próprio usuário.' : undefined}
                          >
                            Excluir
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                ))}
              </tbody>
            </table>

            {users.length === 0 && (
              <div className="users-empty">Nenhum usuário cadastrado ainda.</div>
            )}
          </div>
        </>
      )}
    </div>
  )
}