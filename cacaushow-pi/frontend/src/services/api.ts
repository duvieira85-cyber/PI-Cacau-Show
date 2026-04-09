import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
})

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`
  } else {
    delete api.defaults.headers.common.Authorization
  }
}

setAuthToken(localStorage.getItem('access_token'))

// Injeta token JWT em todas as requisições
api.interceptors.request.use((config) => {
  config.headers = config.headers || {}
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Renova token automaticamente se expirado (401)
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true
      try {
        const refresh = localStorage.getItem('refresh_token')
        if (!refresh) throw new Error('No refresh token')
        const { data } = await api.post('/token/refresh/', { refresh })
        localStorage.setItem('access_token', data.access)
        setAuthToken(data.access)
        original.headers = original.headers || {}
        original.headers.Authorization = `Bearer ${data.access}`
        return api(original)
      } catch {
        localStorage.clear()
        window.location.href = '/login'
      }
    }
    return Promise.reject(err)
  }
)

// ── Endpoints tipados ────────────────────────────────────────────────────

export const authAPI = {
  login: (username: string, password: string) =>
    api.post('/token/', { username, password }),
  register: (username: string, email: string, password: string, password2: string) =>
    api.post('/auth/register/', { username, email, password, password2 }),
  users: () => api.get('/auth/users/'),
  createUser: (username: string, email: string, password: string, password2: string) =>
    api.post('/auth/register/', { username, email, password, password2 }),
  deleteUser: (id: number) => api.delete(`/auth/users/${id}/`),
  updateUser: (id: number, data: object) => api.patch(`/auth/users/${id}/`, data),
}

export const projetoAPI = {
  etapas:  () => api.get('/projeto/etapas/'),
  membros: () => api.get('/projeto/membros/'),
  deleteMembro: (id: number) => {
    const token = localStorage.getItem('access_token')
    return api.delete(`/projeto/membros/${id}/`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
  },
  tarefas: () => api.get('/projeto/tarefas/'),
  updateEtapa: (id: number, data: Partial<{ status: string }>) =>
    api.patch(`/projeto/etapas/${id}/`, data),
  updateTarefa: (id: number, data: object) =>
    api.patch(`/projeto/tarefas/${id}/`, data),
}

export const analiseAPI = {
  swot:      (categoria?: string) =>
    api.get('/analise/swot/', { params: categoria ? { categoria } : {} }),
  objetivos: () => api.get('/analise/objetivos/'),
  acoes:     () => api.get('/analise/acoes/'),
  logomarca: () => api.get('/analise/logomarca/'),
  criarSwot: (data: object) => api.post('/analise/swot/', data),
  criarObjetivo: (data: object) => api.post('/analise/objetivos/', data),
}

export const dadosAPI = {
  faturamento:  () => api.get('/dados/faturamento/'),
  concorrentes: () => api.get('/dados/concorrentes/'),
  resumo:       () => api.get('/dados/resumo/'),
}

export default api
