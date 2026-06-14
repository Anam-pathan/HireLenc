from rest_framework import serializers

from apps.resumes.models import Resume

from .models import JobDescription, MatchResult


class JobDescriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = JobDescription
        fields = ["id", "user", "title", "description", "required_skills", "created_at"]
        read_only_fields = ["id", "user", "required_skills", "created_at"]


class MatchRequestSerializer(serializers.Serializer):
    resume_id = serializers.IntegerField()
    title = serializers.CharField(max_length=200, default="Untitled Job")
    description = serializers.CharField()

    def validate_resume_id(self, value):
        request = self.context["request"]
        if not Resume.objects.filter(id=value, user=request.user).exists():
            raise serializers.ValidationError("Resume not found.")
        return value


class MatchResultSerializer(serializers.ModelSerializer):
    job_title = serializers.CharField(source="job_description.title", read_only=True)
    resume_name = serializers.CharField(source="resume.name", read_only=True)
    required_skills = serializers.JSONField(source="job_description.required_skills", read_only=True)

    class Meta:
        model = MatchResult
        fields = [
            "id", "user", "resume", "resume_name", "job_description", "job_title",
            "required_skills", "match_score", "matched_skills", "missing_skills", "suggestions", "created_at",
        ]
        read_only_fields = fields
