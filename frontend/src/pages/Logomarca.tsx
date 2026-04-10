import './Logomarca.css'

const ANALISE = [
  {
    categoria: 'Cromática',
    icone: '🎨',
    itens: [
      {
        titulo: 'Fundo bordô / vinho escuro',
        conteudo:
          'A base escura — próxima ao bordô — produz associações com sofisticação, maturidade e intensidade sensorial. ' +
          'Diferentemente de um vermelho vivo (urgência, excitação), o bordô estabiliza o sentido numa direção mais ' +
          'nobre: tradição, elegância e prazer adulto. Conversa indiretamente com o universo do cacau — sabor intenso e denso.',
        tags: ['Sofisticação', 'Refinamento', 'Tradição', 'Prazer adulto'],
      },
      {
        titulo: 'Branco dos elementos gráficos',
        conteudo:
          'O branco do monograma, do nome e das estrelas gera alto contraste e legibilidade. ' +
          'A oposição bordô / branco não é apenas visual — organiza uma tensão semântica: ' +
          'intensidade / controle, sensorialidade / refinamento, calor / pureza.',
        tags: ['Contraste', 'Pureza', 'Equilíbrio', 'Elegância'],
      },
    ],
  },
  {
    categoria: 'Eidética',
    icone: '⬤',
    itens: [
      {
        titulo: 'Monograma circular (C + S)',
        conteudo:
          'O círculo contendo o traço curvilíneo das letras C e S associa-se a unidade, totalidade e perfeição. ' +
          'Não há agressividade — o símbolo sugere coesão, centralidade e estabilidade da identidade da marca.',
        tags: ['Unidade', 'Continuidade', 'Proteção', 'Fechamento harmônico'],
      },
      {
        titulo: 'Predominância de linhas curvas',
        conteudo:
          'Linhas sinuosas e contínuas, sem ângulos rígidos. A curva se relaciona ao sensorial, ao afetivo e ao ' +
          'orgânico — ao contrário da linha reta (racionalidade, rigidez). Resultado: marca acolhedora, prazerosa, ' +
          'refinada e emocionalmente envolvente.',
        tags: ['Suavidade', 'Fluidez', 'Sedução', 'Movimento'],
      },
      {
        titulo: 'Tipografia serifada clássica',
        conteudo:
          '"CacauShow" em fonte serifada com forte contraste de espessuras remete a classicismo e prestígio. ' +
          'A marca parece sofisticada sem ser inacessível — equilíbrio entre distinção e proximidade.',
        tags: ['Tradição', 'Prestígio', 'Nobreza', 'Identidade consolidada'],
      },
      {
        titulo: 'Fileira de estrelas',
        conteudo:
          'As estrelas sob o nome reforçam excelência, premiação e status diferenciado — operando como ' +
          'índice de qualidade superior e distinção dentro do segmento de chocolates.',
        tags: ['Excelência', 'Premiação', 'Status', 'Distinção'],
      },
    ],
  },
  {
    categoria: 'Topológica',
    icone: '⊞',
    itens: [
      {
        titulo: 'Hierarquia visual: símbolo sobre o nome',
        conteudo:
          'O monograma circular posicionado acima do nome cria hierarquia — o ícone precede e emoldura o texto. ' +
          'Isso indica que a marca aposta na força do símbolo como identificador autônomo, ' +
          'independente do nome por extenso.',
        tags: ['Hierarquia', 'Centralidade', 'Autonomia simbólica'],
      },
      {
        titulo: 'Composição verticalizada e centrada',
        conteudo:
          'A disposição vertical e centralizada remete a estabilidade e equilíbrio. Não há elementos ' +
          'assimétricos ou dinâmicos que sugiram movimento acelerado — a marca transmite solidez, ' +
          'confiança e permanência.',
        tags: ['Estabilidade', 'Equilíbrio', 'Solidez', 'Confiança'],
      },
    ],
  },
]

const SINTESE = [
  { dimensao: 'Posicionamento', valor: 'Chocolate premium acessível — luxo democrático' },
  { dimensao: 'Território emocional', valor: 'Prazer, afeto, presente, celebração' },
  { dimensao: 'Arquétipo', valor: 'O Amante (sofisticação sensorial) + O Cuidador (presentes, afeto)' },
  { dimensao: 'Tom visual', valor: 'Quente, refinado, clássico — nunca frio ou minimalista radical' },
  { dimensao: 'Referência semiótica', valor: 'Floch (1990) — categorias plásticas: cromática, eidética, topológica' },
]

export default function LogomarcaPage() {
  return (
    <>
      <div className="logo-intro card">
        <div className="logo-intro-text">
          <h2>Análise Semiótica — Logomarca Cacau Show</h2>
          <p>
            Baseada na Semiótica Discursiva (Greimas / Floch), analisando como o sentido é
            produzido pelas categorias <strong>cromática</strong>, <strong>eidética</strong> e{' '}
            <strong>topológica</strong> da marca.
          </p>
        </div>
        <div className="logo-display">
          <div className="logo-mock">
            <div className="logo-mock-circle">
              <span>CS</span>
            </div>
            <div className="logo-mock-name">CacauShow</div>
            <div className="logo-mock-stars">★ ★ ★ ★ ★</div>
          </div>
        </div>
      </div>

      {ANALISE.map(cat => (
        <div key={cat.categoria} className="card">
          <div className="card-title">
            <span style={{ fontSize: 16 }}>{cat.icone}</span>
            Categoria {cat.categoria}
          </div>
          <div className="logo-cat-grid">
            {cat.itens.map((item, i) => (
              <div key={i} className="logo-item">
                <div className="logo-item-titulo">{item.titulo}</div>
                <p className="logo-item-texto">{item.conteudo}</p>
                <div className="logo-tags">
                  {item.tags.map(tag => (
                    <span key={tag} className="logo-tag">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Síntese */}
      <div className="card">
        <div className="card-title">Síntese — Identidade da Marca</div>
        <table className="logo-sintese-table">
          <tbody>
            {SINTESE.map(row => (
              <tr key={row.dimensao}>
                <td className="sintese-dimensao">{row.dimensao}</td>
                <td className="sintese-valor">{row.valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="logo-referencia">
          Referência: FLOCH, Jean-Marie. <em>Sémiotique, marketing et communication.</em> Paris: PUF, 1990.
        </p>
      </div>
    </>
  )
}
