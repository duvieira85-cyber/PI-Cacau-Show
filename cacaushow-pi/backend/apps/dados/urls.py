from django.urls import path
from .views import (
    FaturamentoView,
    ConcorrentesView,
    ResumoProjetoView,
    DadoFinanceiroViewSet,
)

dado_list = DadoFinanceiroViewSet.as_view({"get": "list", "post": "create"})
dado_detail = DadoFinanceiroViewSet.as_view(
    {
        "get": "retrieve",
        "put": "update",
        "patch": "partial_update",
        "delete": "destroy",
    }
)

urlpatterns = [
    path("", dado_list, name="dadofinanceiro-list"),
    path("<int:pk>/", dado_detail, name="dadofinanceiro-detail"),
    path("faturamento/", FaturamentoView.as_view(), name="faturamento"),
    path("concorrentes/", ConcorrentesView.as_view(), name="concorrentes"),
    path("resumo/", ResumoProjetoView.as_view(), name="resumo"),
]
