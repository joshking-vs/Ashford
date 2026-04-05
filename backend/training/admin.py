from django.contrib import admin
from .models import SiteContent

@admin.register(SiteContent)
class SiteContentAdmin(admin.ModelAdmin):
    # This makes the admin list look clean and professional
    list_display = ('title', 'content_type', 'icon_name')
    list_filter = ('content_type',)
    search_fields = ('title', 'description')