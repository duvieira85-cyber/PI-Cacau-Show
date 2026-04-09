from rest_framework import viewsets, permissions
from .models import ItemSWOT, ObjetivoSMART, PlanoAcao5W2H, AnaliseLogomarca, SWOT
from .serializers import (
    ItemSWOTSerializer,
    ObjetivoSMARTSerializer,
    PlanoAcao5W2HSerializer,
    AnaliseLogomarcaSerializer,
    SWOTSerializer,
)


class ItemSWOTViewSet(viewsets.ModelViewSet):
    queryset = ItemSWOT.objects.all()
    serializer_class = ItemSWOTSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = super().get_queryset()
        cat = self.request.query_params.get("categoria")
        if cat:
            qs = qs.filter(categoria=cat)
        return qs


class ObjetivoSMARTViewSet(viewsets.ModelViewSet):
    queryset = ObjetivoSMART.objects.prefetch_related("acoes").all()
    serializer_class = ObjetivoSMARTSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = super().get_queryset()
        persp = self.request.query_params.get("perspectiva")
        if persp:
            qs = qs.filter(perspectiva_bsc=persp)
        return qs


class PlanoAcao5W2HViewSet(viewsets.ModelViewSet):
    queryset = PlanoAcao5W2H.objects.select_related("who", "objetivo").all()
    serializer_class = PlanoAcao5W2HSerializer
    permission_classes = [permissions.IsAuthenticated]


class AnaliseLogomarcaViewSet(viewsets.ModelViewSet):
    queryset = AnaliseLogomarca.objects.all()
    serializer_class = AnaliseLogomarcaSerializer
    permission_classes = [permissions.IsAuthenticated]


class SWOTViewSet(viewsets.ModelViewSet):
    queryset = SWOT.objects.all()
    serializer_class = SWOTSerializer
    permission_classes = [permissions.IsAuthenticated]
