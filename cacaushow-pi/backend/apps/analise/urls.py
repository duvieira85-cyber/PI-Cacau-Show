from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ItemSWOTViewSet,
    ObjetivoSMARTViewSet,
    PlanoAcao5W2HViewSet,
    AnaliseLogomarcaViewSet,
)

router = DefaultRouter()
router.register("swot", ItemSWOTViewSet, basename="swot")
router.register("objetivos", ObjetivoSMARTViewSet, basename="objetivos")
router.register("acoes", PlanoAcao5W2HViewSet, basename="acoes")
router.register("logomarca", AnaliseLogomarcaViewSet, basename="logomarca")

urlpatterns = [
    path("", include(router.urls)),
]
