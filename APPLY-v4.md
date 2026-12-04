# v4 — بازطراحی ساده با عکس‌های واقعی

## اعمال (Git Bash)
    cd /e/construction-website
    unzip -o ~/Downloads/construction-update-v4.zip
    # فایل‌های قدیمی که دیگر لازم نیستند:
    rm -rf frontend/components/background frontend/components/process/ProcessShowcase.jsx frontend/components/motion/ScrollText.jsx frontend/components/motion/ScrollMarquee.jsx frontend/components/home/Showreel.jsx frontend/lib/data/siteImages.generated.json
    # عکس‌ها و ویدئوهای خودتان (hero-home، virtual-tour، comercial-buildings، ... و mp4ها) را تبدیل کنید:
    cd frontend && node scripts/convert-images.mjs
    cd .. && git add -A && git status --short | head -40
    git commit -m "ui v4: simple grid background, real photos, facts content, faster navigation" && git push

## نکته
- عکس‌هایی که در چت فرستادید (۱۹ قاب) داخل همین زیپ هستند و سایت همین الان با آن‌ها کامل نمایش داده می‌شود.
- اسکریپت convert-images.mjs فایل‌های نام‌دار شما را خودکار جای قاب‌ها می‌گذارد (hero-home.png، sky-borj.png، ...).
- اگر ffmpeg نصب باشد، mp4ها فشرده و برایشان کاور ساخته می‌شود.
