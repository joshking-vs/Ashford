from django.db import models

class SiteContent(models.Model):
    TYPES = (('SERVICE', 'Service'), ('COURSE', 'Training Course'))
    title = models.CharField(max_length=200)
    description = models.TextField()
    content_type = models.CharField(max_length=10, choices=TYPES)
    icon_name = models.CharField(max_length=50, blank=True, help_text="Lucide icon name (e.g., Shield, Heart)")

    def __str__(self):
        return f"{self.content_type}: {self.title}"