# v5 — شامل همه‌ی v4 + عکس‌ها و ویدئوهای جدید + اسلایدر تمام‌صفحه + نوار پایین

v4 را جداگانه اعمال نکنید؛ فقط همین v5 را اعمال کنید.

## اعمال (Git Bash)
    cd /e/construction-website
    unzip -o ~/Downloads/construction-update-v5.zip
    rm -rf frontend/components/background frontend/components/process/ProcessShowcase.jsx frontend/components/process/ProcessTimeline3D.jsx frontend/components/process/ProcessScene3D.jsx frontend/components/process/buildingScene.js frontend/components/motion/ScrollText.jsx frontend/components/motion/ScrollMarquee.jsx frontend/components/home/Showreel.jsx frontend/components/common/FloatingActions.jsx frontend/lib/data/siteImages.generated.json frontend/lib/data/media.js
    cd frontend && node scripts/convert-images.mjs     # (اختیاری) اگر عکس تازه به image-video اضافه کردید
    cd .. && git add -A && git status --short | head -40
    git commit -m "ui v5: hero sliders, bottom bar, stage galleries, real photos and videos" && git push

## روی Vercel
- NEXT_PUBLIC_API_URL باید تنظیم باشد.
