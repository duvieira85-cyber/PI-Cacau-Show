import './Relatorio.css'

const SECOES = [
  { num: '1',   titulo: 'Introdução',                    status: 'done',   palavras: 420 },
  { num: '1.1', titulo: 'Sobre o Projeto Integrador I', status: 'done',   palavras: 210 },
  { num: '1.2', titulo: 'Escolha da Empresa',           status: 'done',   palavras: 210 },
  { num: '2',   titulo: 'Apresentação da Empresa',      status: 'done',   palavras: 580 },
  { num: '2.1', titulo: 'Missão, Visão e Valores',      status: 'done',   palavras: 190 },
  { num: '2.2', titulo: 'Histórico e Perfil',           status: 'done',   palavras: 250 },
  { num: '2.3', titulo: 'Estrutura Organizacional',     status: 'done',   palavras: 140 },
  { num: '3',   titulo: 'Análise Semiótica da Logomarca', status: 'done', palavras: 640 },
  { num: '4',   titulo: 'Análise de Ambiente',          status: 'doing',  palavras: 310 },
  { num: '4.1', titulo: 'Ambiente Interno',             status: 'doing',  palavras: 180 },
  { num: '4.2', titulo: 'Ambiente Externo',             status: 'todo',   palavras: 0   },
  { num: '5',   titulo: 'Análise SWOT',                 status: 'doing',  palavras: 120 },
  { num: '6',   titulo: 'Objetivos SMART',              status: 'todo',   palavras: 0   },
  { num: '7',   titulo: 'Balanced Scorecard (BSC)',     status: 'todo',   palavras: 0   },
  { num: '8',   titulo: 'Plano de Ação 5W2H / PDCA',   status: 'todo',   palavras: 0   },
  { num: '9',   titulo: 'Conclusão',                    status: 'todo',   palavras: 0   },
  { num: '',    titulo: 'Referências',                  status: 'doing',  palavras: 80  },
  { num: '',    titulo: 'Anexos',                       status: 'todo',   palavras: 0   },
]

const totalPalavras   = SECOES.reduce((acc, s) => acc + s.palavras, 0)
const secoesConcluidas = SECOES.filter(s => s.status === 'done').length
const progresso       = Math.round((secoesConcluidas / SECOES.length) * 100)

const ABNT_CHECKLIST = [
  { item: 'Fonte Times New Roman 12 ou Arial 12',        ok: true  },
  { item: 'Espaçamento 1,5 entre linhas',                ok: true  },
  { item: 'Margens: 3cm esq/sup · 2cm dir/inf',         ok: true  },
  { item: 'Capa com dados institucionais (template)',    ok: true  },
  { item: 'Sumário automático com paginação',            ok: false },
  { item: 'Citações diretas curtas entre aspas + autor', ok: true  },
  { item: 'Citações longas (>3 linhas) recuadas 4cm',   ok: false },
  { item: 'Referências em ordem alfabética (NBR 6023)',  ok: false },
  { item: 'Figuras com título superior e fonte inferior',ok: true  },
  { item: 'Numeração de páginas a partir da Introdução', ok: false },
]

export default function RelatorioPage() {
  return (
    <>
      {/* Progresso */}
      <div className="relat-header card">
        <div>
          <h2>Relatório Final — Cacau Show</h2>
          <p>Estrutura conforme normas ABNT e template institucional da Fatec Votorantim.</p>
        </div>
        <div className="relat-stats">
          <div className="relat-stat">
            <span className="relat-stat-val">{totalPalavras.toLocaleString('pt-BR')}</span>
            <span className="relat-stat-lbl">Palavras escritas</span>
          </div>
          <div className="relat-stat">
            <span className="relat-stat-val">{progresso}%</span>
            <span className="relat-stat-lbl">Seções concluídas</span>
          </div>
          <div className="relat-stat">
            <span className="relat-stat-val">{secoesConcluidas}/{SECOES.length}</span>
            <span className="relat-stat-lbl">Seções</span>
          </div>
        </div>
      </div>

      <div className="relat-grid">
        {/* Índice do relatório */}
        <div className="card">
          <div className="card-title">Sumário — Estrutura do Relatório</div>
          <div className="relat-sumario">
            {SECOES.map((s, i) => (
              <div key={i} className={`relat-secao relat-secao--${s.status} ${!s.num ? 'relat-secao--sem-num' : ''}`}>
                <div className="relat-secao-left">
                  {s.num && <span className="relat-num">{s.num}</span>}
                  <span className="relat-titulo">{s.titulo}</span>
                </div>
                <div className="relat-secao-right">
                  {s.palavras > 0 && (
                    <span className="relat-palavras">{s.palavras} pal.</span>
                  )}
                  <span className={`badge badge-${s.status}`}>
                    {s.status === 'done' ? 'Feito' : s.status === 'doing' ? 'Em andamento' : 'Pendente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Checklist ABNT */}
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-title">Checklist ABNT</div>
            <div className="abnt-list">
              {ABNT_CHECKLIST.map((c, i) => (
                <div key={i} className={`abnt-item ${c.ok ? 'abnt-item--ok' : 'abnt-item--pend'}`}>
                  <span className="abnt-icon">{c.ok ? '✓' : '○'}</span>
                  <span className="abnt-texto">{c.item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title">Referências registradas</div>
            <div className="refs-list">
              {[
                'IBGE — Instituto Brasileiro de Geografia e Estatística, 2026',
                'B3 — Brasil, Bolsa, Balcão. Empresas listadas, 2026',
                'PIVA JUNIOR, D. Curricularização da extensão em CDN, 2025',
                'FLOCH, J-M. Sémiotique, marketing et communication, 1990',
                'GREIMAS, A. J. Semântica estrutural, 1973',
                'PORTER, M. Estratégia competitiva, 2004',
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
