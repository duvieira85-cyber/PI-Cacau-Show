from django.db import models


class DadoFinanceiro(models.Model):
    ano = models.PositiveIntegerField(unique=True)
    faturamento = models.DecimalField(max_digits=14, decimal_places=2)

    class Meta:
        verbose_name = "Dado Financeiro"
        verbose_name_plural = "Dados Financeiros"
        ordering = ["ano"]

    def __str__(self):
        return f"{self.ano} - {self.faturamento}"
