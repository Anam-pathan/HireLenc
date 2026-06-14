from django.urls import path

from .views import AdminRecommendationListView, RecommendationListView

urlpatterns = [
    path("", RecommendationListView.as_view(), name="recommendations"),
    path("admin/all/", AdminRecommendationListView.as_view(), name="admin-recommendations"),
]
