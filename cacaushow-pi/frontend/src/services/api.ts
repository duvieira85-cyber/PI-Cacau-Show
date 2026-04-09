import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`
  } else {
    delete api.defaults.headers.common.Authorization
  }
}

export function logout() {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  localStorage.removeItem('username')
  setAuthToken(null)
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem('access_token'))
}

setAuthToken(localStorage.getItem('access_token'))

api.interceptors.request.use((config) => {
  config.headers = config.headers || {}
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config
    const isAuthRoute = original?.url?.includes('/token/')

    if (err.response?.status === 401 && !original?._retry && !isAuthRoute) {
      original._retry = true
      try {
        const refresh = localStorage.getItem('refresh_token')
        if (!refresh) {
          throw new Error('No refresh token')
        }

        const { data } = await api.post('/token/refresh/', { refresh })
        localStorage.setItem('access_token', data.access)
        setAuthToken(data.access)
        original.headers = original.headers || {}
        original.headers.Authorization = `Bearer ${data.access}`
        return api(original)
      } catch {
        logout()
        window.location.href = '/login'
      }
    }

    return Promise.reject(err)
  }
)

export const authAPI = {
  login: (username: string, password: string) => api.post('/token/', { username, password }),
  register: (username: string, email: string, password: string, password2: string) =>
    api.post('/auth/register/', { username, email, password, password2 }),
  users: () => api.get('/auth/users/'),
  createUser: (username: string, email: string, password: string, password2: string) =>
    api.post('/auth/register/', { username, email, password, password2 }),
  deleteUser: (id: number) => api.delete(`/auth/users/${id}/`),
  updateUser: (id: number, data: object) => api.patch(`/auth/users/${id}/`, data),
}

export const projetoAPI = {
  etapas: () => api.get('/projeto/etapas/'),
  createEtapa: (data: {
    numero: number
    nome: string
    semana: number
    status: 'todo' | 'active' | 'done'
    descricao?: string
  }) => api.post('/projeto/etapas/', data),
  membros: () => api.get('/projeto/membros/'),
  createMembro: (data: { nome: string; iniciais: string; papel: string; email?: string; ativo?: boolean }) =>
    api.post('/projeto/membros/', data),
  deleteMembro: (id: number) => api.delete(`/projeto/membros/${id}/`),
  tarefas: () => api.get('/projeto/tarefas/'),
  createTarefa: (data: {
    titulo: string
    status: 'backlog' | 'todo' | 'doing' | 'done'
    etapa: number
    descricao?: string
    prazo?: string | null
    responsavel?: number | null
  }) => api.post('/projeto/tarefas/', data),
  deleteTarefa: (id: number) => api.delete(`/projeto/tarefas/${id}/`),
  updateEtapa: (id: number, data: Partial<{ status: string }>) => api.patch(`/projeto/etapas/${id}/`, data),
  updateTarefa: (id: number, data: object) => api.patch(`/projeto/tarefas/${id}/`, data),
}

export const analiseAPI = {
  swot: (categoria?: string) => api.get('/analise/swot/', { params: categoria ? { categoria } : {} }),
  objetivos: () => api.get('/analise/objetivos/'),
  acoes: () => api.get('/analise/acoes/'),
  logomarca: () => api.get('/analise/logomarca/'),
  criarSwot: (data: object) => api.post('/analise/swot/', data),
  criarObjetivo: (data: object) => api.post('/analise/objetivos/', data),
}

export const dadosAPI = {
  faturamento: () => api.get('/dados/faturamento/'),
  concorrentes: () => api.get('/dados/concorrentes/'),
  resumo: () => api.get('/dados/resumo/'),
}

export type EmpresaPayload = {
  nome: string
  missao: string
  visao: string
  valores: string
  fundacao?: string | null
  sede: string
  numero_lojas: number
}

export type DadoPayload = {
  ano: number
  faturamento: number
}

export type SwotPayload = {
  tipo: 'F' | 'W' | 'O' | 'T'
  titulo: string
  descricao: string
}

export const getEmpresa = () => api.get('/empresa/')
export const createEmpresa = (data: EmpresaPayload) => api.post('/empresa/', data)
export const updateEmpresa = (id: number, data: Partial<EmpresaPayload>) => api.patch(`/empresa/${id}/`, data)

export const getDados = () => api.get('/dados/')
export const createDado = (data: DadoPayload) => api.post('/dados/', data)
export const updateDado = (id: number, data: Partial<DadoPayload>) => api.patch(`/dados/${id}/`, data)
export const deleteDado = (id: number) => api.delete(`/dados/${id}/`)

export const getSwot = () => api.get('/swot/')
export const createSwot = (data: SwotPayload) => api.post('/swot/', data)
export const updateSwot = (id: number, data: Partial<SwotPayload>) => api.patch(`/swot/${id}/`, data)
export const deleteSwot = (id: number) => api.delete(`/swot/${id}/`)

export default api
