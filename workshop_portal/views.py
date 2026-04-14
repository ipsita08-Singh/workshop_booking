from django.views.decorators.csrf import csrf_exempt
from django.shortcuts import redirect

def index(request):
    if request.user.is_authenticated:
        return redirect('/workshop/')
    return redirect('/workshop/login/')

def user_login(request):

    if request.user.is_authenticated:
        return redirect('/workshop/')

    form = UserLoginForm(request.POST or None)

    if request.method == "POST":

        if form.is_valid():
            user = form.cleaned_data

            if not user:
                messages.error(request, "Invalid credentials")
                return redirect('/workshop/login/')

            profile, created = Profile.objects.get_or_create(user=user)

            if getattr(profile, "is_email_verified", False):
                login(request, user)
                return redirect('/workshop/')
            else:
                return render(request, 'workshop_app/activation.html')

        return render(request, 'workshop_app/login.html', {"form": form})

    return render(request, 'workshop_app/login.html', {"form": form})


# --------------------
# LOGOUT
# --------------------
def user_logout(request):
    logout(request)
    return redirect('/workshop/login/')
import json
from django.http import JsonResponse

@csrf_exempt
def workshop_list(request):
    
    if request.method == "GET":
        data = [
            {"id": 1, "title": "React Workshop", "date": "2026-04-20", "status": "Accepted"},
            {"id": 2, "title": "Django Workshop", "date": "2026-04-22", "status": "Pending"}
        ]
        return JsonResponse(data, safe=False)

    if request.method == "POST":
        body = json.loads(request.body)
        print("Received:", body)

        return JsonResponse({"message": "Workshop added"}, status=201)