// تبدیل عکس‌های خام (PNG) به WebP سبک + نام‌گذاری مرتب.
//   اجرا:  cd frontend && node scripts/convert-images.mjs
// ورودی : public/uploads/image-video/*.png   (+ hero-home.png)
// خروجی : public/uploads/site/site-01.webp ... site-NN.webp ، hero-home.webp ، logo-512.webp
//         lib/data/siteImages.generated.json (تعداد عکس‌ها)  و  public/uploads/site/_index.jpg (فهرست شماره‌دار)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SRC = path.join(root, 'public/uploads/image-video');
const OUT = path.join(root, 'public/uploads/site');
fs.mkdirSync(OUT, { recursive: true });

const num = (f) => Number((f.match(/(\d+)/) || [0, 0])[1]);
const files = fs.readdirSync(SRC).filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !/^hero-home/i.test(f))
  .sort((a, b) => num(a) - num(b) || a.localeCompare(b));

const seen = new Map();
const unique = [];
for (const f of files) {
  const hash = crypto.createHash('md5').update(fs.readFileSync(path.join(SRC, f))).digest('hex');
  if (seen.has(hash)) { console.log(`تکراری رد شد: ${f}  (مثل ${seen.get(hash)})`); continue; }
  seen.set(hash, f); unique.push(f);
}

// سه اندازه: اصلی (کیفیت ۷۲)، -sm (۶۴۰px) و -xs (۲۴۰px) تا موبایل عکس بزرگ دانلود نکند
async function variants(input, base, bigWidth) {
  const img = () => sharp(input).rotate();
  await img().resize({ width: bigWidth, withoutEnlargement: true }).webp({ quality: 72, effort: 5 }).toFile(`${base}.webp`);
  await img().resize({ width: 640, withoutEnlargement: true }).webp({ quality: 70, effort: 5 }).toFile(`${base}-sm.webp`);
  await img().resize({ width: 240, withoutEnlargement: true }).webp({ quality: 65, effort: 5 }).toFile(`${base}-xs.webp`);
}
const pad = (n) => String(n).padStart(2, '0');
const tiles = [];
let i = 0;
for (const f of unique) {
  i += 1;
  const out = path.join(OUT, `site-${pad(i)}.webp`);
  await variants(path.join(SRC, f), path.join(OUT, `site-${pad(i)}`), 1600);
  const kb = Math.round(fs.statSync(out).size / 1024);
  console.log(`site-${pad(i)}.webp  ←  ${f}  (${kb} KB؛ + نسخه‌های -sm و -xs)`);
  tiles.push({ n: i, buf: await sharp(out).resize(260, 170, { fit: 'cover' }).toBuffer() });
}

const hero = ['hero-home.png', 'hero-home.jpg', 'hero-home.webp'].map((n) => path.join(SRC, n)).find(fs.existsSync);
if (hero) {
  await variants(hero, path.join(OUT, 'hero-home'), 1920);
  console.log('hero-home.webp (+ -sm و -xs) ساخته شد');
} else console.warn('⚠ hero-home.png پیدا نشد (باید در public/uploads/image-video باشد)');

const logo = path.join(root, 'public/uploads/logo.png');
if (fs.existsSync(logo)) {
  await sharp(logo).resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 90 }).toFile(path.join(OUT, 'logo-512.webp'));
  await sharp(logo).resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ compressionLevel: 9 }).toFile(path.join(root, 'public/uploads/logo-512.png'));
  await sharp(logo).resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ compressionLevel: 9 }).toFile(path.join(root, 'public/uploads/icon-192.png'));
  console.log('logo-512.png / icon-192.png / logo-512.webp ساخته شد');
}

// فهرست شماره‌دار برای انتخاب عکس هر بخش
if (tiles.length) {
  const cols = 5, w = 260, h = 170;
  const rows = Math.ceil(tiles.length / cols);
  const comps = [];
  for (const [k, t] of tiles.entries()) {
    const x = (k % cols) * w, y = Math.floor(k / cols) * h;
    comps.push({ input: t.buf, left: x, top: y });
    const svg = `<svg width="64" height="40" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="40" rx="6" fill="#000" fill-opacity=".75"/><text x="32" y="29" font-size="24" font-weight="700" fill="#F6DE8D" text-anchor="middle" font-family="Arial">${pad(t.n)}</text></svg>`;
    comps.push({ input: Buffer.from(svg), left: x + 6, top: y + 6 });
  }
  await sharp({ create: { width: cols * w, height: rows * h, channels: 3, background: '#111' } }).composite(comps).jpeg({ quality: 80 }).toFile(path.join(OUT, '_index.jpg'));
  console.log('فهرست شماره‌دار: public/uploads/site/_index.jpg');
}

fs.writeFileSync(path.join(root, 'lib/data/siteImages.generated.json'), JSON.stringify({ count: Math.max(unique.length, 1) }, null, 2));
console.log(`\nتمام شد: ${unique.length} عکس یکتا → WebP`);
