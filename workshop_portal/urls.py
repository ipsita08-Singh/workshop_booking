from django.contrib import admin
from django.urls import path, include
from django.views.generic import RedirectView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('workshop/', include('workshop_app.urls', namespace='workshop_app')),
    path('', include('django.contrib.auth.urls')),
    path('statistics/', include('statistics_app.urls')),
    # path('cms/', include('cms.urls')),
    
    path('', RedirectView.as_view(url='/workshop/login/')),
]