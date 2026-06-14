from django.urls import path

from .views import AdminMatchResultListView, MatchCreateView, MatchResultListView

urlpatterns = [
    path("match/", MatchCreateView.as_view(), name="job-match"),
    path("results/", MatchResultListView.as_view(), name="match-results"),
    path("admin/results/", AdminMatchResultListView.as_view(), name="admin-match-results"),
]
