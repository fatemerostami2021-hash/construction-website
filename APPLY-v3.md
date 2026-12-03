# به‌روزرسانی v3 — سرعت، امنیت، Schema، دسترس‌پذیری

## اعمال (Git Bash)
    cd /e/construction-website
    unzip -o ~/Downloads/construction-update-v3.zip
    cd frontend && node scripts/convert-images.mjs     # حتماً دوباره اجرا شود: حالا سه اندازه (-xs / -sm / اصلی) می‌سازد
    cd .. && git add -A && git status --short | head -40
    git commit -m "perf+security: local font, responsive images, CSP/security headers, JSON-LD, a11y" && git push

## بعد از دیپلوی
- روی Vercel متغیر NEXT_PUBLIC_API_URL باید تنظیم باشد (CSP از روی آن اجازه‌ی اتصال به بک‌اند را می‌سازد).
- دوباره PageSpeed و Greadme را اجرا کنید و نتیجه را بفرستید.
