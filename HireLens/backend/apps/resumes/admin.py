from django.contrib import admin

from .models import Resume


@admin.register(Resume)
class ResumeAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "email", "resume_score", "created_at")
    list_filter = ("created_at",)
    search_fields = ("user__username", "email", "skills")
