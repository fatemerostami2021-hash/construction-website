// دریافت داده از بک‌اند + تبدیل به قالب یکسان برای کارت‌ها (سمت سرور)
import { getSampleArticles } from '@/lib/content/articles';
import { slot } from '@/lib/data/images';

export const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// درخواست به بک‌اند با مهلت کوتاه: اگر بک‌اند کند یا خوابیده بود، صفحه منتظر نمی‌ماند و با محتوای پشتیبان باز می‌شود
export async function fetchJson(path, revalidate = 300) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 2500);
  try {
    const res = await fetch(`${API}${path}`, { next: { revalidate }, signal: ctrl.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; } finally { clearTimeout(timer); }
}

export const normApiArticle = (a) => ({
  slug: a.slug, title: a.title, excerpt: a.excerpt || '', category: a.category || '',
  date: a.createdAt, image: a.featuredImage || '', minutes: null, sample: false,
});

/** مقاله‌ها: اگر API چیزی نداشت، مقاله‌های نمونه‌ی ترجمه‌شده نمایش داده می‌شود */
export async function getArticlesForLang(lang, { limit = 3, query = '' } = {}) {
  const d = await fetchJson(`/api/articles?limit=${limit}&published=true${query}`);
  const list = (d?.data || []).map(normApiArticle);
  if (list.length) return { items: list, sample: false, totalPages: d.totalPages || 1 };
  const samples = getSampleArticles(lang).map((a) => ({
    slug: a.slug, title: a.title, excerpt: a.excerpt, category: a.category, date: a.date,
    image: slot(a.slot), minutes: a.minutes, sample: true,
  }));
  return { items: samples.slice(0, limit), sample: true, totalPages: 1 };
}
