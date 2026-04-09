from rest_framework import serializers
from .models import DadoFinanceiro


class DadoFinanceiroSerializer(serializers.ModelSerializer):
    class Meta:
        model = DadoFinanceiro
        fields = ["id", "ano", "faturamento"]
