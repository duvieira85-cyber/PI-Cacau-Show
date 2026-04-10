import { useState } from 'react'
import './Swot.css'

type Categoria = 'F' | 'W' | 'O' | 'T'

const LABELS: Record<Categoria, string> = {
  F: 'Forças',
  W: 'Fraquezas',
  O: 'Oportunidades',
  T: 'Ameaças',
}

const DESCRICOES: Record<Categoria, string> = {
  F: 'Aspectos internos positivos que dão vantagem à Cacau Show',
  W: 'Aspectos internos que precisam ser melhorados',
  O: 'Fatores externos favoráveis que podem ser aproveitados',
  T: 'Fatores externos que representam riscos ao negócio',
}

const INICIAL: Record<Categoria, string[]> = {
  F: [
    'Marca forte com identidade visual consolidada (bordô + dourado)',
    'Rede de mais de 2.700 lojas franqueadas no Brasil',
    'Produto premium com preço acessível — "democratização do chocolate fino"',
    'Forte presença em datas comemorativas (Páscoa, Natal, Dia das Mães)',
    'Portfólio diversificado: bombons, ovos, presentes corporativos',
  ],
  W: [
    'Alta dependência de sazonalidade (concentração em Páscoa)',
    'Vulnerabilidade à variação do preço internacional do cacau',
    'Menor presença no canal digital/e-commerce comparado a concorrentes',
    'Imagem associada majoritariamente a chocolate — baixa diversificação',
  ],
  O: [
    'Crescimento acelerado do e-commerce e delivery de presentes',
    'Tendência de consumo consciente e chocolates com alto teor de cacau',
    'Expansão para mercados internacionais (América Latina)',
    'Parcerias com empresas para presentes corporativos personalizados',
    'Crescimento do mercado de bem-estar e chocolate como gifting premium',
  ],
  T: [
    'Variação cambial eleva o custo da matéria-prima importada',
    'Avanço de marcas globais premium (Lindt, Ferrero) no mercado brasileiro',
    'Mudanças nos hábitos de consumo — redução de açúcar e ultraprocessados',
    'Possível entrada de novos concorrentes com modelos de franquia similares',
  ],
}

export default function SwotPage() {
  const [itens, setItens] = useState(INICIAL)
  const [novoItem, setNovoItem] = useState<Record<Categoria, string>>({ F: '', W: '', O: '', T: '' })
  const [editando, setEditando] = useState<{ cat: Categoria; idx: number } | null>(null)
  const [editText, setEditText] = useState('')

  function adicionar(cat: Categoria) {
    const texto = novoItem[cat].trim()
    if (!texto) return
    setItens(prev => ({ ...prev, [cat]: [...prev[cat], texto] }))
    setNovoItem(prev => ({ ...prev, [cat]: '' }))
  }

  function remover(cat: Categoria, idx: number) {
    setItens(prev => ({ ...prev, [cat]: prev[cat].filter((_, i) => i !== idx) }))
  }

  function iniciarEdicao(cat: Categoria, idx: number) {
    setEditando({ cat, idx })
    setEditText(itens[cat][idx])
  }

  function salvarEdicao() {
    if (!editando) return
    setItens(prev => ({
      ...prev,
      [editando.cat]: prev[editando.cat].map((item, i) =>
        i === editando.idx ? editText : item
      ),
    }))
    setEditando(null)
  }

  return (
    <>
      <div className="swot-header card">
        <div>
          <h2 className="swot-page-title">Análise SWOT — Cacau Show</h2>
          <p className="swot-page-sub">
            Baseada na pesquisa de ambiente interno e externo (Semanas 4–6 do PI I).
            Clique em qualquer item para editar ou adicione novos pontos.
          </p>
        </div>
        <div className="swot-totais">
          {(['F','W','O','T'] as Categoria[]).map(cat => (
            <div key={cat} className={`swot-total swot-total--${cat}`}>
              <span className="swot-total-num">{itens[cat].length}</span>
              <span className="swot-total-label">{LABELS[cat]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="swot-quadrants">
        {(['F','W','O','T'] as Categoria[]).map(cat => (
          <div key={cat} className={`swot-quadrant swot-quadrant--${cat}`}>
            <div className="swot-quadrant-header">
              <span className="swot-quadrant-letter">{cat}</span>
              <div>
                <div className="swot-quadrant-title">{LABELS[cat]}</div>
                <div className="swot-quadrant-desc">{DESCRICOES[cat]}</div>
              </div>
            </div>

            <ul className="swot-items">
              {itens[cat].map((item, idx) => (
                <li key={idx} className="swot-list-item">
                  {editando?.cat === cat && editando.idx === idx ? (
                    <div className="swot-edit-row">
                      <input
                        value={editText}
                        onChange={e => setEditText(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && salvarEdicao()}
                        autoFocus
                      />
                      <button className="btn btn-gold" onClick={salvarEdicao}>✓</button>
                    </div>
                  ) : (
                    <>
                      <span className="swot-item-text">{item}</span>
                      <div className="swot-item-actions">
                        <button className="swot-btn-edit" onClick={() => iniciarEdicao(cat, idx)} title="Editar">✏</button>
                        <button className="swot-btn-remove" onClick={() => remover(cat, idx)} title="Remover">×</button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>

            <div className="swot-add-row">
              <input
                placeholder={`Novo item — ${LABELS[cat]}…`}
                value={novoItem[cat]}
                onChange={e => setNovoItem(prev => ({ ...prev, [cat]: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && adicionar(cat)}
              />
              <button className="btn btn-primary" onClick={() => adicionar(cat)}>+ Adicionar</button>
            </div>
          </div>
        ))}
      </div>

      {/* Cruzamentos estratégicos */}
      <div className="card">
        <div className="card-title">Estratégias Derivadas da SWOT</div>
        <div className="estrategias-grid">
          <div className="estrategia-card estrategia-fo">
            <div className="estrategia-sigla">FO</div>
            <div className="estrategia-nome">Crescimento</div>
            <p>Usar a força da marca e da rede de franquias para expandir o e-commerce e capturar o crescimento do mercado digital de presentes.</p>
          </div>
          <div className="estrategia-card estrategia-st">
            <div className="estrategia-sigla">FT</div>
            <div className="estrategia-nome">Defesa</div>
            <p>Usar o posicionamento premium acessível para proteger participação de mercado frente à entrada de marcas globais.</p>
          </div>
          <div className="estrategia-card estrategia-wo">
            <div className="estrategia-sigla">WO</div>
            <div className="estrategia-nome">Melhoria</div>
            <p>Reduzir a dependência sazonal desenvolvendo linhas de chocolate saudável e presentes corporativos para demanda contínua.</p>
          </div>
          <div className="estrategia-card estrategia-wt">
            <div className="estrategia-sigla">WT</div>
            <div className="estrategia-nome">Contingência</div>
            <p>Diversificar fornecedores de cacau e criar linha com ingredientes nacionais para mitigar impacto cambial.</p>
          </div>
        </div>
      </div>
    </>
  )
}
