// پرچم‌های SVG ساده (ایموجی پرچم در ویندوز نمایش داده نمی‌شود)
export function Flag({ code, className = 'w-6 h-4' }) {
  const common = { viewBox: '0 0 24 16', className: `${className} rounded-[3px] shadow-sm`, 'aria-hidden': true, preserveAspectRatio: 'none' };
  if (code === 'fa') return (<svg {...common}><rect width="24" height="5.4" fill="#239f40" /><rect y="5.3" width="24" height="5.4" fill="#fff" /><rect y="10.6" width="24" height="5.4" fill="#da0000" /><circle cx="12" cy="8" r="1.7" fill="none" stroke="#da0000" strokeWidth=".8" /></svg>);
  if (code === 'en') return (<svg {...common}><rect width="24" height="16" fill="#012169" /><path d="M0 0L24 16M24 0L0 16" stroke="#fff" strokeWidth="3.2" /><path d="M0 0L24 16M24 0L0 16" stroke="#c8102e" strokeWidth="1.2" /><path d="M12 0V16M0 8H24" stroke="#fff" strokeWidth="5" /><path d="M12 0V16M0 8H24" stroke="#c8102e" strokeWidth="3" /></svg>);
  if (code === 'ar') return (<svg {...common}><rect width="24" height="16" fill="#006c35" /><rect x="5" y="10.3" width="14" height="1.1" rx=".5" fill="#fff" /><rect x="7" y="5.2" width="10" height="1.6" rx=".6" fill="#fff" opacity=".9" /></svg>);
  return (<svg {...common}><rect width="24" height="16" fill="#e30a17" /><circle cx="9.4" cy="8" r="4" fill="#fff" /><circle cx="10.6" cy="8" r="3.2" fill="#e30a17" /><path d="M14.6 8l2.4-.8-1.5 2 0-2.5 1.5 2z" fill="#fff" /></svg>);
}
