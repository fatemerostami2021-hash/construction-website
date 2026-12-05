// تبدیل عکس‌های خام به WebP سبک با نام ثابت.
//   اجرا:  cd frontend && node scripts/convert-images.mjs
// ورودی : public/uploads/image-video/   (عکس‌ها و ویدئوها؛ پوشه‌ی خام در گیت نمی‌رود)
// خروجی : public/uploads/site/frame-<شماره>.webp  (از videoframe_<شماره>.png ؛ «(1)» → پسوند b ، «(2)» → c)
//         public/uploads/site/<نام>.webp برای فایل‌های نام‌دار: hero-home, comercial-buildings, residential-buildings,
//         sky-borj, virtual-tour1, virtual-tour2, project-animation1, project-animation2, testimonial-client1
//         public/uploads/videos/*.mp4  (فشرده با ffmpeg اگر نصب باشد)
//         lib/data/available.generated.json  (سایت از روی همین فهرست می‌فهمد کدام فایل‌ها هستند)
// هر سه اندازه ساخته می‌شود: اصلی، -sm (۶۴۰) و -xs (۲۴۰) تا موبایل عکس سنگین نگیرد.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SRC = path.join(root, 'public/uploads/image-video');
const OUT = path.join(root, 'public/uploads/site');
const VID = path.join(root, 'public/uploads/videos');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(VID, { recursive: true });

const NAMED = ['hero-home', 'comercial-buildings', 'residential-buildings', 'sky-borj', 'virtual-tour1', 'virtual-tour2', 'project-animation1', 'project-animation2', 'testimonial-client1', 'foundation-cutaway', 'skeleton', 'finishing-development', 'delivered', 'articles-hero'];
// قاب‌هایی که واترمارک یا نوشته‌ی روی تصویر دارند: بخش پایین حذف می‌شود (نسبت ارتفاعِ نگه‌داشته‌شده)
const KEEP_TOP_NAMED = { 'project-animation1': 0.71, 'project-animation2': 0.89, 'sky-borj': 0.96 };
const DIMS = {};
const KEEP_TOP = { '7468': 0.94, '1825': 0.96, '3006': 0.7, '5536': 0.96, '5576': 0.96 };

async function variants(input, base, bigWidth, keepTop = 1) {
  const meta = await sharp(input).rotate().metadata();
  const top = () => {
    const s = sharp(input).rotate();
    return keepTop < 1 ? s.extract({ left: 0, top: 0, width: meta.width, height: Math.round(meta.height * keepTop) }) : s;
  };
  await top().resize({ width: bigWidth, withoutEnlargement: true }).webp({ quality: 74, effort: 5 }).toFile(`${base}.webp`);
  await top().resize({ width: 640, withoutEnlargement: true }).webp({ quality: 70, effort: 5 }).toFile(`${base}-sm.webp`);
  await top().resize({ width: 240, withoutEnlargement: true }).webp({ quality: 65, effort: 5 }).toFile(`${base}-xs.webp`);
  const m2 = await sharp(`${base}.webp`).metadata();
  DIMS[path.basename(base)] = [m2.width, m2.height];
}

const files = fs.readdirSync(SRC);
const named = [];
const frames = [];
for (const f of files) {
  const ext = path.extname(f).toLowerCase();
  const stem = path.basename(f, path.extname(f));
  if (!['.png', '.jpg', '.jpeg', '.webp', '.avif'].includes(ext)) continue;
  const m = stem.match(/^videoframe_(\d+)(?: \((\d+)\))?$/i);
  if (m) {
    const suffix = m[2] ? ({ 1: 'b', 2: 'c' }[m[2]] || `x${m[2]}`) : '';
    const id = `${m[1]}${suffix}`;
    await variants(path.join(SRC, f), path.join(OUT, `frame-${id}`), 1200, KEEP_TOP[m[1]] && !suffix ? KEEP_TOP[m[1]] : KEEP_TOP[m[1]] || 1);
    frames.push(id);
    console.log(`frame-${id}.webp  ←  ${f}`);
  } else if (NAMED.includes(stem.toLowerCase())) {
    await variants(path.join(SRC, f), path.join(OUT, stem.toLowerCase()), stem.toLowerCase() === 'hero-home' ? 1920 : 1400, KEEP_TOP_NAMED[stem.toLowerCase()] || 1);
    named.push(stem.toLowerCase());
    console.log(`${stem.toLowerCase()}.webp  ←  ${f}`);
  } else {
    console.log(`(رد شد: ${f} — اسمش در فهرست نیست)`);
  }
}

// ویدئوها
let hasFfmpeg = false;
try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); hasFfmpeg = true; } catch { /* ffmpeg نیست */ }
const videos = [];
for (const f of files.filter((x) => x.toLowerCase().endsWith('.mp4'))) {
  const slug = path.basename(f, '.mp4').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-[0-9a-f]{8,12}$/, '').replace(/^-|-$/g, '') || 'video';
  const out = path.join(VID, `${slug}.mp4`);
  if (hasFfmpeg) {
    execFileSync('ffmpeg', ['-y', '-i', path.join(SRC, f), '-vf', 'scale=-2:720', '-c:v', 'libx264', '-crf', '28', '-preset', 'veryfast', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '96k', out], { stdio: 'ignore' });
    execFileSync('ffmpeg', ['-y', '-ss', '1', '-i', path.join(SRC, f), '-frames:v', '1', '-vf', 'scale=960:-2', path.join(VID, `${slug}.jpg`)], { stdio: 'ignore' });
  } else {
    fs.copyFileSync(path.join(SRC, f), out);
  }
  const mb = (fs.statSync(out).size / 1048576).toFixed(1);
  console.log(`video ${slug}.mp4  ${mb} MB${hasFfmpeg ? '' : '  (ffmpeg نصب نیست؛ فشرده نشد)'}`);
  if (Number(mb) > 25) console.warn(`  ⚠ ${slug}.mp4 بزرگ است؛ برای سرعت بهتر است زیر ۲۵ مگابایت باشد`);
  videos.push({ slug, poster: hasFfmpeg });
}

fs.writeFileSync(path.join(root, 'lib/data/available.generated.json'), JSON.stringify({ named, videos, dims: DIMS }, null, 2));
console.log(`\nتمام شد: ${frames.length} قاب، ${named.length} عکس نام‌دار، ${videos.length} ویدئو`);
