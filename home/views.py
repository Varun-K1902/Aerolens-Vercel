from django.shortcuts import render

def home(request):
    services = [
        "Real Estate Aerial Shoots",
        "Event Coverage",
        "Religious & Cultural Festival Coverage",
        "Political Shoots",
        "Resort & Hotel Promotional Videos",
        "Corporate & Brand Shoots",
        "Educational Campus & University Aerial Tours",
        "Corporate Ad Films & Commercials",
        "Aerial Live Streaming",
        "Sports Coverage"
    ]
    return render(request, "home.html", {"services": services})
