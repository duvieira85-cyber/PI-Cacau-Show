import { useEffect, useMemo, useState } from 'react'
import { projetoAPI } from '../services/api'
import './Relatorio.css'

type RelatorioStatus = 'done' | 'doing' | 'todo'

type Secao = {
  id: string
  num: string
  titulo: string
  status: RelatorioStatus
  palavras: number
  etapaNumero?: number
}

type ChecklistItem = {
  id: string
  item: string
  ok: boolean
}

const STORAGE_SECOES_KEY = 'relatorio_secoes_edicao_v1'
const STORAGE_CHECKLIST_KEY = 'relatorio_checklist_edicao_v1'

const SECOES_BASE: Secao[] = [
  { id: '1', num: '1', titulo: 'Introducao', status: 'done', palavras: 420, etapaNumero: 1 },
  { id: '1.1', num: '1.1', titulo: 'Sobre o Projeto Integrador I', status: 'done', palavras: 210, etapaNumero: 1 },
  { id: '1.2', num: '1.2', titulo: 'Escolha da Empresa', status: 'done', palavras: 210, etapaNumero: 2 },
  { id: '2', num: '2', titulo: 'Apresentacao da Empresa', status: 'done', palavras: 580, etapaNumero: 2 },
  { id: '2.1', num: '2.1', titulo: 'Missao, Visao e Valores', status: 'done', palavras: 190, etapaNumero: 6 },
  { id: '2.2', num: '2.2', titulo: 'Historico e Perfil', status: 'done', palavras: 250, etapaNumero: 6 },
  { id: '2.3', num: '2.3', titulo: 'Estrutura Organizacional', status: 'done', palavras: 140, etapaNumero: 6 },
  { id: '3', num: '3', titulo: 'Analise Semiotica da Logomarca', status: 'doing', palavras: 640, etapaNumero: 7 },
  { id: '4', num: '4', titulo: 'Analise de Ambiente', status: 'doing', palavras: 310, etapaNumero: 7 },
  { id: '4.1', num: '4.1', titulo: 'Ambiente Interno', status: 'doing', palavras: 180, etapaNumero: 4 },
  { id: '4.2', num: '4.2', titulo: 'Ambiente Externo', status: 'todo', palavras: 0, etapaNumero: 5 },
  { id: '5', num: '5', titulo: 'Analise SWOT', status: 'doing', palavras: 120, etapaNumero: 7 },
  { id: '6', num: '6', titulo: 'Objetivos SMART', status: 'todo', palavras: 0, etapaNumero: 8 },
  { id: '7', num: '7', titulo: 'Balanced Scorecard (BSC)', status: 'todo', palavras: 0, etapaNumero: 9 },
  { id: '8', num: '8', titulo: 'Plano de Acao 5W2H / PDCA', status: 'todo', palavras: 0, etapaNumero: 10 },
  { id: '9', num: '9', titulo: 'Conclusao', status: 'todo', palavras: 0, etapaNumero: 15 },
  { id: 'refs', num: '', titulo: 'Referencias', status: 'doing', palavras: 80 },
  { id: 'anexos', num: '', titulo: 'Anexos', status: 'todo', palavras: 0 },
]

const CHECKLIST_BASE: ChecklistItem[] = [
  { id: 'c1', item: 'Fonte Times New Roman 12 ou Arial 12', ok: true },
  { id: 'c2', item: 'Espacamento 1,5 entre linhas', ok: true },
  { id: 'c3', item: 'Margens: 3cm esq/sup e 2cm dir/inf', ok: true },
  { id: 'c4', item: 'Capa com dados institucionais (template)', ok: true },
  { id: 'c5', item: 'Sumario automatico com paginacao', ok: false },
  { id: 'c6', item: 'Citacoes diretas curtas entre aspas + autor', ok: true },
  { id: 'c7', item: 'Citacoes longas (>3 linhas) recuadas 4cm', ok: false },
  { id: 'c8', item: 'Referencias em ordem alfabetica (NBR 6023)', ok: false },
  { id: 'c9', item: 'Figuras com titulo superior e fonte inferior', ok: true },
  { id: 'c10', item: 'Numeracao de paginas a partir da Introducao', ok: false },
]

function etapaStatusToRelatorio(status: string): RelatorioStatus {
  if (status === 'done') return 'done'
  if (status === 'active') return 'doing'
  return 'todo'
}

function loadSecoes() {
  try {
    const raw = localStorage.getItem(STORAGE_SECOES_KEY)
    if (!raw) return SECOES_BASE
    const parsed = JSON.parse(raw) as Secao[]
    const byId = new Map(parsed.map((s) => [s.id, s]))
    return SECOES_BASE.map((base) => {
      const saved = byId.get(base.id)
      return saved ? { ...base, palavras: Math.max(0, Number(saved.palavras || 0)) } : base
    })
  } catch {
    return SECOES_BASE
  }
}

function loadChecklist() {
  try {
    const raw = localStorage.getItem(STORAGE_CHECKLIST_KEY)
    if (!raw) return CHECKLIST_BASE
    const parsed = JSON.parse(raw) as ChecklistItem[]
    const byId = new Map(parsed.map((c) => [c.id, c]))
    return CHECKLIST_BASE.map((base) => {
      const saved = byId.get(base.id)
      return saved ? { ...base, item: saved.item, ok: Boolean(saved.ok) } : base
    })
  } catch {
    return CHECKLIST_BASE
  }
}

export default function RelatorioPage() {
  const [secoes, setSecoes] = useState<Secao[]>(loadSecoes)
  const [checklist, setChecklist] = useState<ChecklistItem[]>(loadChecklist)

  useEffect(() => {
    localStorage.setItem(STORAGE_SECOES_KEY, JSON.stringify(secoes.map((s) => ({ id: s.id, palavras: s.palavras }))))
  }, [secoes])

  useEffect(() => {
    localStorage.setItem(STORAGE_CHECKLIST_KEY, JSON.stringify(checklist))
  }, [checklist])

  useEffect(() => {
    projetoAPI
      .etapas()
      .then((r) => {
        const byNumero = new Map<number, RelatorioStatus>()
        for (const etapa of r.data || []) {
          if (typeof etapa.numero === 'number') {
            byNumero.set(etapa.numero, etapaStatusToRelatorio(etapa.status))
          }
        }

        setSecoes((prev) =>
          prev.map((s) => {
            if (!s.etapaNumero) return s
            const linkedStatus = byNumero.get(s.etapaNumero)
            if (!linkedStatus) return s
            return { ...s, status: linkedStatus }
          })
        )
      })
      .catch(() => {})
  }, [])

  const totalPalavras = useMemo(() => secoes.reduce((acc, s) => acc + (Number(s.palavras) || 0), 0), [secoes])
  const secoesConcluidas = useMemo(() => secoes.filter((s) => s.status === 'done').length, [secoes])
  const progresso = useMemo(() => Math.round((secoesConcluidas / secoes.length) * 100), [secoesConcluidas, secoes.length])

  function alterarPalavras(id: string, value: string) {
    const parsed = Number(value)
    setSecoes((prev) => prev.map((s) => (s.id === id ? { ...s, palavras: Number.isFinite(parsed) ? Math.max(0, parsed) : 0 } : s)))
  }

  function toggleChecklist(id: string) {
    setChecklist((prev) => prev.map((c) => (c.id === id ? { ...c, ok: !c.ok } : c)))
  }

  function editarTextoChecklist(id: string, item: string) {
    setChecklist((prev) => prev.map((c) => (c.id === id ? { ...c, item } : c)))
  }

  return (
    <>
      <div className="relat-header card">
        <div>
          <h2>Relatorio Final - Cacau Show</h2>
          <p>Estrutura conforme normas ABNT e template institucional da Fatec Votorantim.</p>
        </div>
        <div className="relat-stats">
          <div className="relat-stat">
            <span className="relat-stat-val">{totalPalavras.toLocaleString('pt-BR')}</span>
            <span className="relat-stat-lbl">Palavras escritas</span>
          </div>
          <div className="relat-stat">
            <span className="relat-stat-val">{progresso}%</span>
            <span className="relat-stat-lbl">Secoes concluidas</span>
          </div>
          <div className="relat-stat">
            <span className="relat-stat-val">{secoesConcluidas}/{secoes.length}</span>
            <span className="relat-stat-lbl">Secoes</span>
          </div>
        </div>
      </div>

      <div className="relat-grid">
        <div className="card">
          <div className="card-title">Sumario - Estrutura do Relatorio</div>
          <div className="relat-sumario">
            {secoes.map((s) => (
              <div key={s.id} className={`relat-secao relat-secao--${s.status} ${!s.num ? 'relat-secao--sem-num' : ''}`}>
                <div className="relat-secao-left">
                  {s.num && <span className="relat-num">{s.num}</span>}
                  <span className="relat-titulo">{s.titulo}</span>
                </div>
                <div className="relat-secao-right">
                  <input
                    className="relat-palavras-input"
                    type="number"
                    min={0}
                    value={s.palavras}
                    onChange={(e) => alterarPalavras(s.id, e.target.value)}
                  />
                  <span className="relat-palavras">pal.</span>
                  <span className={`badge badge-${s.status}`}>
                    {s.status === 'done' ? 'Feito' : s.status === 'doing' ? 'Em andamento' : 'Pendente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-title">Checklist ABNT</div>
            <div className="abnt-list">
              {checklist.map((c) => (
                <div key={c.id} className={`abnt-item ${c.ok ? 'abnt-item--ok' : 'abnt-item--pend'}`}>
                  <label className="abnt-check-wrap">
                    <input type="checkbox" checked={c.ok} onChange={() => toggleChecklist(c.id)} />
                  </label>
                  <input
                    className="abnt-text-input"
                    value={c.item}
                    onChange={(e) => editarTextoChecklist(c.id, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title">Referencias registradas</div>
            <div className="refs-list">
              {[
                'IBGE - Instituto Brasileiro de Geografia e Estatistica, 2026',
                'B3 - Brasil, Bolsa, Balcao. Empresas listadas, 2026',
                'PIVA JUNIOR, D. Curricularizacao da extensao em CDN, 2025',
                'FLOCH, J-M. Semiotique, marketing et communication, 1990',
                'GREIMAS, A. J. Semantica estrutural, 1973',
                'PORTER, M. Estrategia competitiva, 2004',
              ].map((ref, i) => (
                <div key={i} className="ref-item">
                  <span className="ref-num">[{i + 1}]</span>
                  <span className="ref-texto">{ref}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
