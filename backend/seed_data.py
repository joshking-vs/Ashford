import os
import django

# 1. Setup Django Environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from training.models import SiteContent

def run_seed():
    # Clear existing data to avoid duplicates
    SiteContent.objects.all().delete()
    print("🧹 Database cleared of old entries...")

    # 2. Define Ashford Services
    services = [
        {
            "title": "Supported Living",
            "description": "Tailored support and accommodation for individuals with learning disabilities, autism, and complex needs in Kent.",
            "content_type": "SERVICE",
            "icon_name": "Home"
        },
        {
            "title": "Home Care",
            "description": "Professional assistance with personal care, daily living skills, and domestic tasks in the comfort of your home.",
            "content_type": "SERVICE",
            "icon_name": "Heart"
        },
        {
            "title": "Healthcare Staffing",
            "description": "A premium recruitment agency providing vetted nurses, care assistants, and support workers to the healthcare sector.",
            "content_type": "SERVICE",
            "icon_name": "Users"
        },
    ]

    # 3. Define the 8 Mandatory Training Courses
    course_titles = [
        "Manual Handling", "Safeguarding", "Emergency First Aid", 
        "Health and Safety", "Food Hygiene", "Medication Management", 
        "Dementia Awareness", "Infection Control"
    ]

    # 4. Insert Services
    for s in services:
        SiteContent.objects.create(**s)
    
    # 5. Insert Courses
    for title in course_titles:
        SiteContent.objects.create(
            title=title,
            description=f"Comprehensive UK-standard induction module for {title}.",
            content_type="COURSE",
            icon_name="ShieldCheck"
        )

    print(f"✅ Successfully added {len(services)} Services and {len(course_titles)} Training Courses!")

if __name__ == '__main__':
    run_seed()