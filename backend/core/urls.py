from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from training.views import SiteContentViewSet

router = DefaultRouter()
router.register(r'content', SiteContentViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]