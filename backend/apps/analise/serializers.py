from rest_framework import serializers
from .models import ItemSWOT, ObjetivoSMART, PlanoAcao5W2H, AnaliseLogomarca, SWOT


class ItemSWOTSerializer(serializers.ModelSerializer):
    categoria_display = serializers.CharField(
        source="get_categoria_display", read_only=True
    )

    class Meta:
        model = ItemSWOT
        fields = ["id", "categoria", "categoria_display", "descricao", "fonte", "ordem"]


class PlanoAcao5W2HSerializer(serializers.ModelSerializer):
    who_nome = serializers.CharField(source="who.nome", read_only=True)

    class Meta:
        model = PlanoAcao5W2H
        fields = [
            "id",
            "what",
            "why",
            "who",
            "who_nome",
            "where",
            "when_inicio",
            "when_fim",
            "how",
            "how_much",
            "concluido",
        ]


class ObjetivoSMARTSerializer(serializers.ModelSerializer):
    perspectiva_display = serializers.CharField(
        source="get_perspectiva_bsc_display", read_only=True
    )
    acoes = PlanoAcao5W2HSerializer(many=True, read_only=True)

    class Meta:
        model = ObjetivoSMART
        fields = [
            "id",
            "descricao",
            "especifico",
            "mensuravel",
            "atingivel",
            "relevante",
            "temporal",
            "indicador_kpi",
            "meta",
            "perspectiva_bsc",
            "perspectiva_display",
            "acoes",
        ]


class AnaliseLogomarcaSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnaliseLogomarca
        fields = ["id", "categoria", "titulo", "conteudo", "ordem"]


class SWOTSerializer(serializers.ModelSerializer):
    tipo_display = serializers.CharField(source="get_tipo_display", read_only=True)

    class Meta:
        model = SWOT
        fields = ["id", "tipo", "tipo_display", "titulo", "descricao"]
