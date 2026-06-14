from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.permissions import IsAdminUserOnly

from .models import Resume
from .resume_parser import analyze_resume_file
from .serializers import ResumeAnalysisSerializer, ResumeSerializer


class ResumeListCreateView(generics.ListCreateAPIView):
    serializer_class = ResumeSerializer

    def get_queryset(self):
        return Resume.objects.filter(user=self.request.user).order_by("-created_at")

    def perform_create(self, serializer):
        resume = serializer.save(user=self.request.user)
        self._analyze_and_save(resume)

    @staticmethod
    def _analyze_and_save(resume):
        parsed = analyze_resume_file(resume.file.path)
        for field, value in parsed.items():
            setattr(resume, field, value)
        resume.save()


class ResumeDetailView(generics.RetrieveDestroyAPIView):
    serializer_class = ResumeSerializer

    def get_queryset(self):
        return Resume.objects.filter(user=self.request.user)


class ResumeAnalyzeView(APIView):
    def post(self, request, pk):
        try:
            resume = Resume.objects.get(pk=pk, user=request.user)
        except Resume.DoesNotExist:
            return Response({"detail": "Resume not found."}, status=status.HTTP_404_NOT_FOUND)

        parsed = analyze_resume_file(resume.file.path)
        for field, value in parsed.items():
            setattr(resume, field, value)
        resume.save()
        return Response(ResumeAnalysisSerializer(resume).data)


class AdminResumeListView(generics.ListAPIView):
    queryset = Resume.objects.select_related("user").all().order_by("-created_at")
    serializer_class = ResumeSerializer
    permission_classes = [IsAdminUserOnly]
