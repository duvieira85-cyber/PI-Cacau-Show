// Design system da Cacau Show — baseado na análise semiótica da logomarca
// Bordô escuro (sofisticação, requinte) + Dourado (excelência, distinção)

export const theme = {
  colors: {
    maroonDark:  '#4A1118',   // sidebar, títulos
    maroon:      '#6B1A2B',   // primário — base da logo
    maroonLight: '#8B2A3E',   // hover states
    maroonMid:   '#7A2035',   // bordas, divisores

    gold:        '#C9A84C',   // destaque principal (estrelas da logo)
    goldLight:   '#E8C96A',   // hover dourado
    goldPale:    '#F5E8C0',   // fundos suaves dourados

    cream:       '#FAF5EC',   // background geral
    grayLight:   '#F5F0E8',   // cards, superfícies
    grayMid:     '#E8E0D0',   // borders
    grayText:    '#6B5D52',   // texto secundário
    dark:        '#2A1A10',   // texto principal

    white:       '#FFFFFF',

    // Semânticos
    success:     '#3B6D11',
    warning:     '#854F0B',
    info:        '#185FA5',
    danger:      '#A32D2D',
  },

  fonts: {
    serif: "'Georgia', 'Times New Roman', serif",   // títulos (elegância clássica)
    sans:  "'Inter', system-ui, sans-serif",          // interface e dados
    mono:  "'JetBrains Mono', 'Fira Code', monospace",
  },

  radii: {
    sm:   '6px',
    md:   '8px',
    lg:   '12px',
    xl:   '16px',
    full: '9999px',
  },

  shadows: {
    card:   '0 2px 12px rgba(107, 26, 43, 0.08)',
    modal:  '0 8px 32px rgba(107, 26, 43, 0.16)',
    subtle: '0 1px 4px rgba(107, 26, 43, 0.06)',
  },

  // Gradientes da marca
  gradients: {
    primary: 'linear-gradient(135deg, #4A1118 0%, #6B1A2B 100%)',
    gold:    'linear-gradient(90deg, #C9A84C 0%, #E8C96A 100%)',
    header:  'linear-gradient(135deg, #4A1118 0%, #6B1A2B 60%, #8B2A3E 100%)',
  },
} as const

// CSS custom properties — injete no :root
export const cssVars = `
  :root {
    --cs-maroon-dark:  ${theme.colors.maroonDark};
    --cs-maroon:       ${theme.colors.maroon};
    --cs-maroon-light: ${theme.colors.maroonLight};
    --cs-gold:         ${theme.colors.gold};
    --cs-gold-light:   ${theme.colors.goldLight};
    --cs-gold-pale:    ${theme.colors.goldPale};
    --cs-cream:        ${theme.colors.cream};
    --cs-gray-light:   ${theme.colors.grayLight};
    --cs-gray-mid:     ${theme.colors.grayMid};
    --cs-gray-text:    ${theme.colors.grayText};
    --cs-dark:         ${theme.colors.dark};
    --cs-white:        ${theme.colors.white};
    --cs-success:      ${theme.colors.success};
    --cs-warning:      ${theme.colors.warning};
    --font-serif:      ${theme.fonts.serif};
    --font-sans:       ${theme.fonts.sans};
    --shadow-card:     ${theme.shadows.card};
  }
`

export type Theme = typeof theme
