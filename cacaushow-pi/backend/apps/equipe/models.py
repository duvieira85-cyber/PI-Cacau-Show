from django.db import models


class Empresa(models.Model):
    nome = models.CharField(max_length=150)
    missao = models.TextField(blank=True)
    visao = models.TextField(blank=True)
    valores = models.TextField(blank=True)
    fundacao = models.DateField(null=True, blank=True)
    sede = models.CharField(max_length=120, blank=True)
    numero_lojas = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name = "Empresa"
        verbose_name_plural = "Empresas"

    def __str__(self):
        return self.nome
