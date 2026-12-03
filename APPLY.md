# به‌روزرسانی v2 — سایت بنیان سازه کوروش کبیر

## اعمال (Git Bash)
    cd /e/construction-website
    unzip -o ~/Downloads/construction-update-v2.zip
    rm -f frontend/components/process/ProcessTimeline3D.jsx frontend/components/process/ProcessScene3D.jsx frontend/components/process/buildingScene.js frontend/lib/data/media.js
    cd frontend && node scripts/convert-images.mjs

## بعد از تبدیل عکس‌ها
- فایل `frontend/public/uploads/site/_index.jpg` را باز کنید: همه‌ی عکس‌ها شماره‌دار هستند.
- عکس هر بخش را در `frontend/lib/data/images.js` (آبجکت SLOT) با شماره عوض کنید.

## تست محلی و پوش
    cd /e/construction-website/frontend && npm run dev
    cd /e/construction-website && git add -A && git status --short | head -50 && git commit -m "ui: 4 languages, hero images, geometric 3D background, new process animation, hamburger menu" && git push
