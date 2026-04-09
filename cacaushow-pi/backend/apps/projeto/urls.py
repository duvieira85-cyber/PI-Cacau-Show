from django.db import models
from rest_framework import serializers, viewsets, permissions
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .models import Membro, Etapa, Tarefa


# ── Serializers ──────────────────────────────────────────────────────────────


class MembroSerializer(serializers.ModelSerializer):
    class Meta:
        model = Membro
        fields = ["id", "nome", "iniciais", "papel", "email", "ativo"]


class TarefaSerializer(serializers.ModelSerializer):
    responsavel_nome = serializers.CharField(source="responsavel.nome", read_only=True)

    class Meta:
        model = Tarefa
        fields = [
            "id",
            "titulo",
            "descricao",
            "status",
            "prazo",
            "responsavel",
            "responsavel_nome",
            "etapa",
        ]


class EtapaSerializer(serializers.ModelSerializer):
    status_display = serializers.CharField(source="get_status_display", read_only=True)
    tarefas = TarefaSerializer(many=True, read_only=True)
    responsaveis = MembroSerializer(many=True, read_only=True)

    class Meta:
        model = Etapa
        fields = [
            "id",
            "numero",
            "nome",
            "descricao",
            "semana",
            "status",
            "status_display",
            "responsaveis",
            "tarefas",
        ]


# ── ViewSets ──────────────────────────────────────────────────────────────────


class MembroViewSet(viewsets.ModelViewSet):
    queryset = Membro.objects.all()
    serializer_class = MembroSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_destroy(self, instance):
        # Limpa referências vinculadas antes de excluir o membro.
        instance.etapa_set.clear()
        instance.tarefa_set.update(responsavel=None)
        super().perform_destroy(instance)


class EtapaViewSet(viewsets.ModelViewSet):
    queryset = Etapa.objects.prefetch_related("responsaveis", "tarefas").all()
    serializer_class = EtapaSerializer
    permission_classes = [permissions.IsAuthenticated]


class TarefaViewSet(viewsets.ModelViewSet):
    queryset = Tarefa.objects.select_related("responsavel", "etapa").all()
    serializer_class = TarefaSerializer
    permission_classes = [permissions.IsAuthenticated]


# ── URLs ──────────────────────────────────────────────────────────────────────

router = DefaultRouter()
router.register("membros", MembroViewSet, basename="membros")
router.register("etapas", EtapaViewSet, basename="etapas")
router.register("tarefas", TarefaViewSet, basename="tarefas")

urlpatterns = [path("", include(router.urls))]
