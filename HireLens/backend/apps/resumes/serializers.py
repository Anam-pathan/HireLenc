from rest_framework import serializers

from .models import Resume


class ResumeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resume
        fields = [
            "id", "user", "file", "extracted_text", "name", "email", "phone",
            "skills", "education", "experience", "projects", "weak_sections",
            "resume_score", "suggestions", "created_at",
        ]
        read_only_fields = [
            "id", "user", "extracted_text", "name", "email", "phone", "skills",
            "education", "experience", "projects", "weak_sections",
            "resume_score", "suggestions", "created_at",
        ]

    def validate_file(self, value):
        allowed = [".pdf", ".docx"]
        if not any(value.name.lower().endswith(ext) for ext in allowed):
            raise serializers.ValidationError("Only PDF and DOCX files are supported.")
        if value.size > 10 * 1024 * 1024:
            raise serializers.ValidationError("File size must be 10 MB or less.")
        return value


class ResumeAnalysisSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resume
        fields = [
            "id", "name", "email", "phone", "skills", "education", "experience",
            "projects", "weak_sections", "resume_score", "suggestions", "created_at",
        ]
