from django.contrib import admin

from .models import JobDescription, MatchResult


@admin.register(JobDescription)
class JobDescriptionAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "title", "created_at")
    search_fields = ("title", "description", "required_skills")


@admin.register(MatchResult)
class MatchResultAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "resume", "job_description", "match_score", "created_at")
    list_filter = ("created_at",)
