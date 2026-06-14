from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.permissions import IsAdminUserOnly
from apps.resumes.models import Resume

from .matcher_service import calculate_match
from .models import JobDescription, MatchResult
from .serializers import MatchRequestSerializer, MatchResultSerializer


class MatchCreateView(APIView):
    def post(self, request):
        serializer = MatchRequestSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        resume = Resume.objects.get(id=serializer.validated_data["resume_id"], user=request.user)
        result = calculate_match(resume.skills, serializer.validated_data["description"])

        jd = JobDescription.objects.create(
            user=request.user,
            title=serializer.validated_data["title"],
            description=serializer.validated_data["description"],
            required_skills=result["required_skills"],
        )
        match = MatchResult.objects.create(
            user=request.user,
            resume=resume,
            job_description=jd,
            match_score=result["match_score"],
            matched_skills=result["matched_skills"],
            missing_skills=result["missing_skills"],
            suggestions=result["suggestions"],
        )
        return Response(MatchResultSerializer(match).data, status=status.HTTP_201_CREATED)


class MatchResultListView(generics.ListAPIView):
    serializer_class = MatchResultSerializer

    def get_queryset(self):
        return MatchResult.objects.filter(user=self.request.user).select_related("resume", "job_description").order_by("-created_at")


class AdminMatchResultListView(generics.ListAPIView):
    queryset = MatchResult.objects.select_related("user", "resume", "job_description").all().order_by("-created_at")
    serializer_class = MatchResultSerializer
    permission_classes = [IsAdminUserOnly]
