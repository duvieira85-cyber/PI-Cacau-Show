from django.urls import path
from .views import FaturamentoView, ConcorrentesView, ResumoProjetoView

urlpatterns = [
    path("faturamento/", FaturamentoView.as_view(), name="faturamento"),
    path("concorrentes/", ConcorrentesView.as_view(), name="concorrentes"),
    path("resumo/", ResumoProjetoView.as_view(), name="resumo"),
]
