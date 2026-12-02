import { KB, COPY } from './knowledge';

// یکسان‌سازی متن فارسی/عربی/لاتین برای تطبیق کلمات کلیدی
export function normalize(input = '') {
  return String(input)
    .toLowerCase()
    .replace(/[ي]/g, 'ی')
    .replace(/[ك]/g, 'ک')
    .replace(/[ةۀ]/g, 'ه')
    .replace(/[أإآ]/g, 'ا')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // اعراب و کشیده
    .replace(/\u200c/g, ' ') // نیم‌فاصله
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreEntry(entry, text, tokens, lang) {
  let score = 0;
  for (const raw of entry.k[lang] || []) {
    const kw = normalize(raw);
    if (!kw) continue;
    if (kw.length <= 3) {
      // کلمات کوتاه (مثل «پی» یا «نم») فقط به‌صورت توکن کامل
      if (tokens.includes(kw)) score += 2;
    } else if (` ${text} `.includes(` ${kw} `) || text.includes(kw)) {
      score += kw.includes(' ') ? 4 : 3;
    }
  }
  return score;
}

/** پاسخ می‌دهد؛ lang فقط 'fa' یا 'en' */
export function respond(question, lang = 'fa') {
  const text = normalize(question);
  const tokens = text.split(' ');
  let best = null;
  let bestScore = 0;
  for (const e of KB) {
    const s = scoreEntry(e, text, tokens, lang);
    if (s > bestScore) {
      best = e;
      bestScore = s;
    }
  }
  if (!best || bestScore < 2) {
    return { text: COPY[lang].fallback, links: [], handoff: true, matched: false };
  }
  return {
    text: best.a[lang],
    links: (best.links || []).map((l) => ({ label: l[lang], href: l.href })),
    handoff: !!best.handoff,
    matched: true,
    id: best.id,
  };
}
