from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.permissions import IsAdminUserOnly
from apps.resumes.models import Resume

from .models import Recommendation
from .recommendation_service import recommend_roles
from .serializers import RecommendationSerializer


class RecommendationListView(APIView):
    def get(self, request):
        latest_resume = Resume.objects.filter(user=request.user).order_by("-created_at").first()
        if not latest_resume:
            return Response([])

        Recommendation.objects.filter(user=request.user).delete()
        created = [
            Recommendation.objects.create(
                user=request.user,
                recommended_role=item["recommended_role"],
                reason=item["reason"],
            )
            for item in recommend_roles(latest_resume.skills)
        ]
        return Response(RecommendationSerializer(created, many=True).data)


class AdminRecommendationListView(generics.ListAPIView):
    queryset = Recommendation.objects.select_related("user").all().order_by("-created_at")
    serializer_class = RecommendationSerializer
    permission_classes = [IsAdminUserOnly]
