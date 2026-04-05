from rest_framework import viewsets
from .models import SiteContent
from .serializers import SiteContentSerializer

class SiteContentViewSet(viewsets.ModelViewSet):
    queryset = SiteContent.objects.all()
    serializer_class = SiteContentSerializer