from django.urls import path
from .views import SWOTViewSet

swot_list = SWOTViewSet.as_view({"get": "list", "post": "create"})
swot_detail = SWOTViewSet.as_view(
    {
        "get": "retrieve",
        "put": "update",
        "patch": "partial_update",
        "delete": "destroy",
    }
)

urlpatterns = [
    path("", swot_list, name="swot-list"),
    path("<int:pk>/", swot_detail, name="swot-detail"),
]
