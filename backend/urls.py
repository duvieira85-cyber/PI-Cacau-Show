from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from auth_views import RegisterView, UserListView, UserDetailView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/auth/register/", RegisterView.as_view(), name="auth_register"),
    path("api/auth/users/", UserListView.as_view(), name="auth_users"),
    path("api/auth/users/<int:pk>/", UserDetailView.as_view(), name="auth_user_detail"),
    path("api/projeto/", include("apps.projeto.urls")),
    path("api/analise/", include("apps.analise.urls")),
    path("api/equipe/", include("apps.equipe.urls")),
    path("api/empresa/", include("apps.equipe.urls")),
    path("api/swot/", include("apps.analise.swot_urls")),
    path("api/dados/", include("apps.dados.urls")),
]
