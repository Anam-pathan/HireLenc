from django.contrib import admin

from .models import Recommendation


@admin.register(Recommendation)
class RecommendationAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "recommended_role", "created_at")
    search_fields = ("recommended_role", "reason", "user__username")
