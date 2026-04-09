import { useEffect, useMemo, useState } from 'react'
import {
  createDado,
  createEmpresa,
  createSwot,
  deleteDado,
  deleteSwot,
  getDados,
  getEmpresa,
  getSwot,
  updateDado,
  updateEmpresa,
  updateSwot,
  type DadoPayload,
  type EmpresaPayload,
  type SwotPayload,
} from '../services/api'
import './Admin.css'

type Empresa = EmpresaPayload & { id: number }
type Dado = DadoPayload & { id: number }
type SwotItem = SwotPayload & { id: number }

type Tab = 'empresa' | 'dados' | 'swot'

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'empresa', label: 'Empresa' },
  { id: 'dados', label: 'Dados Financeiros' },
  { id: 'swot', label: 'SWOT' },
]

const SWOT_LABEL: Record<SwotPayload['tipo'], string> = {
  F: 'Forcas',
  W: 'Fraquezas',
  O: 'Oportunidades',
  T: 'Ameacas',
}

const emptyEmpresa: EmpresaPayload = {
  nome: '',
  missao: '',
  visao: '',
  valores: '',
  fundacao: null,
  sede: '',
  numero_lojas: 0,
}

const emptyDado: DadoPayload = {
  ano: new Date().getFullYear(),
  faturamento: 0,
}

const emptySwot: SwotPayload = {
  tipo: 'F',
  titulo: '',
  descricao: '',
}

export default function Admin() {
  const [tab, setTab] = useState<Tab>('empresa')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [empresaId, setEmpresaId] = useState<number | null>(null)
  const [empresa, setEmpresa] = useState<EmpresaPayload>(emptyEmpresa)
  const [savingEmpresa, setSavingEmpresa] = useState(false)

  const [dados, setDados] = useState<Dado[]>([])
  const [novoDado, setNovoDado] = useState<DadoPayload>(emptyDado)
  const [savingDados, setSavingDados] = useState(false)

  const [swot, setSwot] = useState<SwotItem[]>([])
  const [novoSwot, setNovoSwot] = useState<SwotPayload>(emptySwot)
  const [savingSwot, setSavingSwot] = useState(false)

  useEffect(() => {
    async function loadAll() {
      setLoading(true)
      setError(null)
      try {
        const [empresaRes, dadosRes, swotRes] = await Promise.all([getEmpresa(), getDados(), getSwot()])

        const empresaRows: Empresa[] = empresaRes.data || []
        if (empresaRows.length > 0) {
          const first = empresaRows[0]
          setEmpresaId(first.id)
          setEmpresa({
            nome: first.nome,
            missao: first.missao,
            visao: first.visao,
            valores: first.valores,
            fundacao: first.fundacao,
            sede: first.sede,
            numero_lojas: Number(first.numero_lojas ?? 0),
          })
        }

        setDados((dadosRes.data || []).map((d: Dado) => ({ ...d, ano: Number(d.ano), faturamento: Number(d.faturamento) })))
        setSwot(swotRes.data || [])
      } catch {
        setError('Falha ao carregar dados do painel administrativo.')
      } finally {
        setLoading(false)
      }
    }

    loadAll()
  }, [])

  const groupedSwot = useMemo(
    () => ({
      F: swot.filter((s) => s.tipo === 'F'),
      W: swot.filter((s) => s.tipo === 'W'),
      O: swot.filter((s) => s.tipo === 'O'),
      T: swot.filter((s) => s.tipo === 'T'),
    }),
    [swot]
  )

  async function handleSaveEmpresa() {
    setSavingEmpresa(true)
    setError(null)
    try {
      if (empresaId) {
        await updateEmpresa(empresaId, empresa)
      } else {
        const { data } = await createEmpresa(empresa)
        setEmpresaId(data.id)
      }
    } catch {
      setError('Nao foi possivel salvar os dados da empresa.')
    } finally {
      setSavingEmpresa(false)
    }
  }

  async function handleCreateDado() {
    setSavingDados(true)
    setError(null)
    try {
      const { data } = await createDado(novoDado)
      setDados((prev) => [...prev, { ...data, ano: Number(data.ano), faturamento: Number(data.faturamento) }])
      setNovoDado(emptyDado)
    } catch {
      setError('Nao foi possivel adicionar o dado financeiro.')
    } finally {
      setSavingDados(false)
    }
  }

  async function handleUpdateDado(item: Dado) {
    try {
      await updateDado(item.id, { ano: item.ano, faturamento: item.faturamento })
    } catch {
      setError('Nao foi possivel atualizar o dado financeiro.')
    }
  }

  async function handleDeleteDado(id: number) {
    try {
      await deleteDado(id)
      setDados((prev) => prev.filter((d) => d.id !== id))
    } catch {
      setError('Nao foi possivel excluir o dado financeiro.')
    }
  }

  async function handleCreateSwot() {
    setSavingSwot(true)
    setError(null)
    try {
      const { data } = await createSwot(novoSwot)
      setSwot((prev) => [...prev, data])
      setNovoSwot(emptySwot)
    } catch {
      setError('Nao foi possivel criar item SWOT.')
    } finally {
      setSavingSwot(false)
    }
  }

  async function handleUpdateSwot(item: SwotItem) {
    try {
      await updateSwot(item.id, item)
    } catch {
      setError('Nao foi possivel atualizar item SWOT.')
    }
  }

  async function handleDeleteSwot(id: number) {
    try {
      await deleteSwot(id)
      setSwot((prev) => prev.filter((s) => s.id !== id))
    } catch {
      setError('Nao foi possivel excluir item SWOT.')
    }
  }

  if (loading) {
    return <div className="admin-shell">Carregando painel administrativo...</div>
  }

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <h2>Painel Administrativo Interno</h2>
        <p>Gerencie conteudo da plataforma sem alterar o codigo.</p>
      </header>

      <div className="admin-tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`admin-tab ${tab === t.id ? 'admin-tab--active' : ''}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {error && <div className="admin-error">{error}</div>}

      {tab === 'empresa' && (
        <section className="admin-card">
          <div className="form-grid">
            <label>
              Nome
              <input value={empresa.nome} onChange={(e) => setEmpresa((p) => ({ ...p, nome: e.target.value }))} />
            </label>
            <label>
              Sede
              <input value={empresa.sede} onChange={(e) => setEmpresa((p) => ({ ...p, sede: e.target.value }))} />
            </label>
            <label>
              Fundacao
              <input
                type="date"
                value={empresa.fundacao ?? ''}
                onChange={(e) => setEmpresa((p) => ({ ...p, fundacao: e.target.value || null }))}
              />
            </label>
            <label>
              Numero de lojas
              <input
                type="number"
                value={empresa.numero_lojas}
                onChange={(e) => setEmpresa((p) => ({ ...p, numero_lojas: Number(e.target.value || 0) }))}
              />
            </label>
          </div>
          <label>
            Missao
            <textarea value={empresa.missao} onChange={(e) => setEmpresa((p) => ({ ...p, missao: e.target.value }))} />
          </label>
          <label>
            Visao
            <textarea value={empresa.visao} onChange={(e) => setEmpresa((p) => ({ ...p, visao: e.target.value }))} />
          </label>
          <label>
            Valores
            <textarea value={empresa.valores} onChange={(e) => setEmpresa((p) => ({ ...p, valores: e.target.value }))} />
          </label>

          <button type="button" className="btn-primary" onClick={handleSaveEmpresa} disabled={savingEmpresa}>
            {savingEmpresa ? 'Salvando...' : 'Salvar'}
          </button>
        </section>
      )}

      {tab === 'dados' && (
        <section className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ano</th>
                <th>Faturamento</th>
                <th>Acoes</th>
              </tr>
            </thead>
            <tbody>
              {dados.map((item) => (
                <tr key={item.id}>
                  <td>
                    <input
                      type="number"
                      value={item.ano}
                      onChange={(e) =>
                        setDados((prev) => prev.map((d) => (d.id === item.id ? { ...d, ano: Number(e.target.value || 0) } : d)))
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      step="0.01"
                      value={item.faturamento}
                      onChange={(e) =>
                        setDados((prev) =>
                          prev.map((d) => (d.id === item.id ? { ...d, faturamento: Number(e.target.value || 0) } : d))
                        )
                      }
                    />
                  </td>
                  <td>
                    <div className="row-actions">
                      <button type="button" className="btn-secondary" onClick={() => handleUpdateDado(item)}>
                        Salvar
                      </button>
                      <button type="button" className="btn-danger" onClick={() => handleDeleteDado(item.id)}>
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="new-row">
            <input
              type="number"
              placeholder="Ano"
              value={novoDado.ano}
              onChange={(e) => setNovoDado((p) => ({ ...p, ano: Number(e.target.value || 0) }))}
            />
            <input
              type="number"
              step="0.01"
              placeholder="Faturamento"
              value={novoDado.faturamento}
              onChange={(e) => setNovoDado((p) => ({ ...p, faturamento: Number(e.target.value || 0) }))}
            />
            <button type="button" className="btn-primary" onClick={handleCreateDado} disabled={savingDados}>
              {savingDados ? 'Adicionando...' : 'Adicionar'}
            </button>
          </div>
        </section>
      )}

      {tab === 'swot' && (
        <section className="admin-card">
          <div className="swot-columns">
            {(Object.keys(groupedSwot) as Array<SwotPayload['tipo']>).map((tipo) => (
              <div key={tipo} className="swot-col">
                <h3>{SWOT_LABEL[tipo]}</h3>
                {groupedSwot[tipo].map((item) => (
                  <div key={item.id} className="swot-item">
                    <input
                      value={item.titulo}
                      onChange={(e) =>
                        setSwot((prev) => prev.map((s) => (s.id === item.id ? { ...s, titulo: e.target.value } : s)))
                      }
                    />
                    <textarea
                      value={item.descricao}
                      onChange={(e) =>
                        setSwot((prev) => prev.map((s) => (s.id === item.id ? { ...s, descricao: e.target.value } : s)))
                      }
                    />
                    <div className="row-actions">
                      <button type="button" className="btn-secondary" onClick={() => handleUpdateSwot(item)}>
                        Salvar
                      </button>
                      <button type="button" className="btn-danger" onClick={() => handleDeleteSwot(item.id)}>
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="new-swot">
            <select
              value={novoSwot.tipo}
              onChange={(e) => setNovoSwot((p) => ({ ...p, tipo: e.target.value as SwotPayload['tipo'] }))}
            >
              <option value="F">Forcas</option>
              <option value="W">Fraquezas</option>
              <option value="O">Oportunidades</option>
              <option value="T">Ameacas</option>
            </select>
            <input
              placeholder="Titulo"
              value={novoSwot.titulo}
              onChange={(e) => setNovoSwot((p) => ({ ...p, titulo: e.target.value }))}
            />
            <textarea
              placeholder="Descricao"
              value={novoSwot.descricao}
              onChange={(e) => setNovoSwot((p) => ({ ...p, descricao: e.target.value }))}
            />
            <button type="button" className="btn-primary" onClick={handleCreateSwot} disabled={savingSwot}>
              {savingSwot ? 'Adicionando...' : 'Adicionar'}
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
