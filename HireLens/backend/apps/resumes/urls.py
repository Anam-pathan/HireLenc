from django.urls import path

from .views import AdminResumeListView, ResumeAnalyzeView, ResumeDetailView, ResumeListCreateView

urlpatterns = [
    path("", ResumeListCreateView.as_view(), name="resume-list"),
    path("upload/", ResumeListCreateView.as_view(), name="resume-upload"),
    path("<int:pk>/", ResumeDetailView.as_view(), name="resume-detail"),
    path("<int:pk>/analyze/", ResumeAnalyzeView.as_view(), name="resume-analyze"),
    path("admin/all/", AdminResumeListView.as_view(), name="admin-resumes"),
]
