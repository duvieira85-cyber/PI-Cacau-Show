<<<<<<< HEAD
# CacauShow PI — Plataforma do Projeto Integrador I

**Curso:** CST de Ciência de Dados para Negócios — Fatec Votorantim  
**Disciplina:** Projeto Integrador I — "Conhecendo o Negócio"  
**Empresa analisada:** Cacau Show  
**Grupo:** Anderson Marques, Danilo Leandro, Eduardo Vieira, Laura Segantin, Lilian Sampaio  

---

## Sobre o projeto

Plataforma web desenvolvida com **React + Django + Python** para apoiar a gestão, análise e documentação do Projeto Integrador I. A identidade visual segue a análise semiótica da logomarca da Cacau Show (bordô escuro + dourado).

---

## Stack

| Camada      | Tecnologia                          |
|-------------|-------------------------------------|
| Frontend    | React 18 + TypeScript + Vite        |
| Backend     | Django 5 + Django REST Framework    |
| Autenticação| JWT (djangorestframework-simplejwt) |
| Dados       | Pandas + NumPy                      |
| Banco       | SQLite (dev) / PostgreSQL (prod)    |
| Estilo      | CSS puro com custom properties      |

---

## Módulos da plataforma

| Módulo          | Rota           | Descrição                                      |
|-----------------|----------------|------------------------------------------------|
| Dashboard       | `/`            | Progresso geral, métricas, SWOT preview, equipe|
| Cronograma      | `/cronograma`  | Timeline das 15 semanas + Gantt de disciplinas |
| SWOT            | `/swot`        | Matriz interativa com edição de itens          |
| BSC             | `/bsc`         | Balanced Scorecard com 4 perspectivas          |
| 5W2H / PDCA     | `/acoes`       | Planos de ação + ciclo PDCA                    |
| Dados           | `/dados`       | Gráficos de faturamento e market share (Pandas)|
| Kanban          | `/kanban`      | Board drag-and-drop das tarefas                |
| Semiótica       | `/logomarca`   | Análise plástica da logomarca (Floch)          |
| Relatório       | `/relatorio`   | Checklist ABNT + progresso das seções          |

---

## Como rodar

### Opção 1 — Manual (desenvolvimento)

**Backend:**
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Acesse: http://localhost:5173

### Opção 2 — Docker

```bash
docker-compose up --build
```

---

## Estrutura de pastas

```
cacaushow-pi/
├── backend/
│   ├── apps/
│   │   ├── projeto/     # Etapas, Membros, Tarefas
│   │   ├── analise/     # SWOT, BSC, 5W2H, Logomarca
│   │   ├── dados/       # Endpoints Pandas/NumPy
│   │   └── equipe/      # (extensão futura)
│   ├── settings.py
│   ├── urls.py
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── components/  # Sidebar, Layout, MetricCard, ProgressBar
│       ├── pages/       # Uma pasta por módulo
│       ├── services/    # api.ts — axios + interceptors JWT
│       └── theme/       # tokens.ts — design system Cacau Show
├── docker-compose.yml
└── README.md
```

---

## Design System

Baseado na **análise semiótica da logomarca** (Floch, 1990):

| Token               | Hex       | Uso                      |
|---------------------|-----------|--------------------------|
| `--cs-maroon-dark`  | `#4A1118` | Sidebar, títulos          |
| `--cs-maroon`       | `#6B1A2B` | Primário, botões          |
| `--cs-gold`         | `#C9A84C` | Destaques, progresso      |
| `--cs-cream`        | `#FAF5EC` | Background geral          |

**Tipografia:** Georgia (serif) para títulos — evoca o classicismo identificado na análise semiótica.

---

## Critérios de avaliação cobertos

- [x] GitHub com commits e versionamento
- [x] Kanban (gestão de tarefas integrada)
- [x] Pandas / NumPy (endpoints de dados)
- [x] SWOT interativa
- [x] BSC com perspectivas e KPIs
- [x] 5W2H + PDCA
- [x] Análise semiótica da logomarca
- [x] Checklist ABNT para o relatório
- [x] Cronograma das 15 semanas + Gantt de disciplinas

---

## Referências

- IBGE — ibge.gov.br/indicadores.html
- B3 — b3.com.br (empresas listadas)
- PIVA JUNIOR, D. Curricularização da extensão em CDN, 2025
- FLOCH, J-M. Sémiotique, marketing et communication. Paris: PUF, 1990
=======
# PI-Cacau-Show
Projeto Integração Cacau Show
>>>>>>> 49fc7d7bb8530aff83eb7ef1a5263d986ce3cbd2
