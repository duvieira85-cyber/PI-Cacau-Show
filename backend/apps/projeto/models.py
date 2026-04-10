from django.db import models


class Membro(models.Model):
    nome = models.CharField(max_length=100)
    iniciais = models.CharField(max_length=3)
    papel = models.CharField(max_length=100)
    email = models.EmailField(blank=True)
    ativo = models.BooleanField(default=True)

    def __str__(self):
        return self.nome

    class Meta:
        verbose_name = "Membro"
        verbose_name_plural = "Membros"
        ordering = ["nome"]


class Etapa(models.Model):
    STATUS_CHOICES = [
        ("todo", "A fazer"),
        ("active", "Em andamento"),
        ("done", "Concluído"),
    ]

    numero = models.IntegerField()
    nome = models.CharField(max_length=200)
    descricao = models.TextField(blank=True)
    semana = models.IntegerField()
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default="todo")
    responsaveis = models.ManyToManyField(Membro, blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)
    atualizado_em = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"S{self.semana} — {self.nome}"

    class Meta:
        verbose_name = "Etapa"
        verbose_name_plural = "Etapas"
        ordering = ["numero"]


class Tarefa(models.Model):
    STATUS_CHOICES = [
        ("backlog", "Backlog"),
        ("todo", "A fazer"),
        ("doing", "Fazendo"),
        ("done", "Concluído"),
    ]

    titulo = models.CharField(max_length=200)
    descricao = models.TextField(blank=True)
    etapa = models.ForeignKey(Etapa, on_delete=models.CASCADE, related_name="tarefas")
    responsavel = models.ForeignKey(
        Membro, on_delete=models.SET_NULL, null=True, blank=True
    )
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default="backlog")
    prazo = models.DateField(null=True, blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titulo

    class Meta:
        verbose_name = "Tarefa"
        verbose_name_plural = "Tarefas"
        ordering = ["prazo", "titulo"]
