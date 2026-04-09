from django.db import models
from apps.projeto.models import Membro


class ItemSWOT(models.Model):
    CATEGORIA_CHOICES = [
        ("F", "Força"),
        ("W", "Fraqueza"),
        ("O", "Oportunidade"),
        ("T", "Ameaça"),
    ]

    categoria = models.CharField(max_length=1, choices=CATEGORIA_CHOICES)
    descricao = models.TextField()
    fonte = models.CharField(max_length=300, blank=True)
    ordem = models.IntegerField(default=0)

    def __str__(self):
        return f"[{self.get_categoria_display()}] {self.descricao[:60]}"

    class Meta:
        verbose_name = "Item SWOT"
        verbose_name_plural = "Itens SWOT"
        ordering = ["categoria", "ordem"]


class ObjetivoSMART(models.Model):
    PERSPECTIVA_CHOICES = [
        ("F", "Financeira"),
        ("C", "Clientes / Mercado"),
        ("P", "Processos Internos"),
        ("A", "Aprendizado e Inovação"),
    ]

    descricao = models.TextField()
    especifico = models.TextField(verbose_name="Específico (S)")
    mensuravel = models.TextField(verbose_name="Mensurável (M)")
    atingivel = models.TextField(verbose_name="Atingível (A)")
    relevante = models.TextField(verbose_name="Relevante (R)")
    temporal = models.CharField(max_length=100, verbose_name="Temporal (T)")
    indicador_kpi = models.CharField(max_length=200)
    meta = models.CharField(max_length=100)
    perspectiva_bsc = models.CharField(max_length=1, choices=PERSPECTIVA_CHOICES)
    forcas_relacionadas = models.ManyToManyField(
        ItemSWOT,
        blank=True,
        limit_choices_to={"categoria__in": ["F", "O"]},
        related_name="objetivos",
    )

    def __str__(self):
        return self.descricao[:80]

    class Meta:
        verbose_name = "Objetivo SMART"
        verbose_name_plural = "Objetivos SMART"


class PlanoAcao5W2H(models.Model):
    objetivo = models.ForeignKey(
        ObjetivoSMART, on_delete=models.CASCADE, related_name="acoes"
    )
    what = models.TextField(verbose_name="O quê? (What)")
    why = models.TextField(verbose_name="Por quê? (Why)")
    who = models.ForeignKey(
        Membro, on_delete=models.SET_NULL, null=True, verbose_name="Quem? (Who)"
    )
    where = models.CharField(max_length=200, verbose_name="Onde? (Where)")
    when_inicio = models.DateField(verbose_name="Quando — início")
    when_fim = models.DateField(verbose_name="Quando — fim")
    how = models.TextField(verbose_name="Como? (How)")
    how_much = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        null=True,
        blank=True,
        verbose_name="Quanto custa? (How much)",
    )
    concluido = models.BooleanField(default=False)

    def __str__(self):
        return f"Ação: {self.what[:60]}"

    class Meta:
        verbose_name = "Plano de Ação 5W2H"
        verbose_name_plural = "Planos de Ação 5W2H"


class AnaliseLogomarca(models.Model):
    """Armazena a análise semiótica da logomarca (PI I — Semiótica Discursiva)."""

    categoria = models.CharField(max_length=50)  # ex: cromática, eidética, topológica
    titulo = models.CharField(max_length=200)
    conteudo = models.TextField()
    ordem = models.IntegerField(default=0)

    def __str__(self):
        return f"[{self.categoria}] {self.titulo}"

    class Meta:
        verbose_name = "Análise de Logomarca"
        verbose_name_plural = "Análises de Logomarca"
        ordering = ["ordem"]


class SWOT(models.Model):
    TIPO_CHOICES = [
        ("F", "Forca"),
        ("W", "Fraqueza"),
        ("O", "Oportunidade"),
        ("T", "Ameaca"),
    ]

    tipo = models.CharField(max_length=1, choices=TIPO_CHOICES)
    titulo = models.CharField(max_length=160)
    descricao = models.TextField(blank=True)

    class Meta:
        verbose_name = "SWOT"
        verbose_name_plural = "SWOT"
        ordering = ["tipo", "titulo"]

    def __str__(self):
        return f"[{self.tipo}] {self.titulo}"
