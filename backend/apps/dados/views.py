import json
import pandas as pd
import numpy as np
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions, viewsets
from .models import DadoFinanceiro
from .serializers import DadoFinanceiroSerializer


# ---------------------------------------------------------------------------
# Dados simulados da Cacau Show — substitua por leitura real de CSV/Excel
# ---------------------------------------------------------------------------
FATURAMENTO_DATA = {
    "ano": [2019, 2020, 2021, 2022, 2023, 2024],
    "faturamento_bi": [1.8, 1.6, 2.1, 2.8, 3.4, 4.1],
    "num_lojas": [2100, 2200, 2400, 2600, 2700, 2850],
    "funcionarios_mil": [12, 11, 13, 15, 17, 19],
}

CONCORRENTES_DATA = {
    "empresa": [
        "Cacau Show",
        "Kopenhagen",
        "Nestlé Chocolates",
        "Lindt BR",
        "Hershey BR",
    ],
    "market_share_pct": [38, 18, 22, 9, 13],
    "preco_medio_100g": [18, 45, 12, 62, 15],
    "lojas_br": [2850, 310, 0, 55, 0],
}


class FaturamentoView(APIView):
    """Série histórica de faturamento — gerada com Pandas."""

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        df = pd.DataFrame(FATURAMENTO_DATA)
        df["crescimento_pct"] = df["faturamento_bi"].pct_change() * 100
        df["crescimento_pct"] = df["crescimento_pct"].round(1)

        stats = {
            "media_crescimento": round(float(df["crescimento_pct"].mean()), 1),
            "max_crescimento": round(float(df["crescimento_pct"].max()), 1),
            "cagr_5anos": round(
                float(
                    (
                        (df["faturamento_bi"].iloc[-1] / df["faturamento_bi"].iloc[0])
                        ** (1 / 5)
                        - 1
                    )
                    * 100
                ),
                1,
            ),
            "ultimo_faturamento_bi": float(df["faturamento_bi"].iloc[-1]),
        }

        return Response(
            {
                "serie": df.replace({np.nan: None}).to_dict(orient="records"),
                "stats": stats,
            }
        )


class ConcorrentesView(APIView):
    """Análise comparativa com concorrentes — gerada com Pandas."""

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        df = pd.DataFrame(CONCORRENTES_DATA)

        # Normaliza market share
        total = df["market_share_pct"].sum()
        df["market_share_normalizado"] = (df["market_share_pct"] / total * 100).round(1)

        # Classifica por preço
        df["segmento_preco"] = pd.cut(
            df["preco_medio_100g"],
            bins=[0, 20, 40, 999],
            labels=["Popular", "Intermediário", "Premium"],
        ).astype(str)

        stats = {
            "cacaushow_market_share": float(
                df.loc[df["empresa"] == "Cacau Show", "market_share_pct"].values[0]
            ),
            "media_preco_mercado": round(float(df["preco_medio_100g"].mean()), 2),
            "preco_cacaushow": float(
                df.loc[df["empresa"] == "Cacau Show", "preco_medio_100g"].values[0]
            ),
        }

        return Response(
            {
                "concorrentes": df.replace({np.nan: None}).to_dict(orient="records"),
                "stats": stats,
            }
        )


class ResumoProjetoView(APIView):
    """Resumo geral do projeto para o dashboard."""

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        from apps.projeto.models import Etapa, Tarefa
        from apps.analise.models import ItemSWOT, ObjetivoSMART

        total_etapas = Etapa.objects.count()
        etapas_done = Etapa.objects.filter(status="done").count()
        etapas_active = Etapa.objects.filter(status="active").count()

        swot_counts = {
            cat: ItemSWOT.objects.filter(categoria=cat).count()
            for cat in ["F", "W", "O", "T"]
        }

        return Response(
            {
                "progresso": {
                    "total_etapas": total_etapas,
                    "concluidas": etapas_done,
                    "em_andamento": etapas_active,
                    "percentual": round(
                        (etapas_done / total_etapas * 100) if total_etapas else 0, 0
                    ),
                },
                "swot": swot_counts,
                "objetivos_smart": ObjetivoSMART.objects.count(),
                "tarefas_pendentes": Tarefa.objects.filter(
                    status__in=["todo", "doing"]
                ).count(),
            }
        )


class DadoFinanceiroViewSet(viewsets.ModelViewSet):
    queryset = DadoFinanceiro.objects.all().order_by("ano")
    serializer_class = DadoFinanceiroSerializer
    permission_classes = [permissions.IsAuthenticated]
