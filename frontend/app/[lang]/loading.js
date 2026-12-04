// نشانگر فوری هنگام رفتن به صفحه‌ی بعد (کاربر بلافاصله می‌فهمد کلیک ثبت شده)
export default function Loading() {
  return (
    <div role="status" aria-label="loading" className="fixed inset-x-0 top-0 z-[90] h-1 overflow-hidden bg-gold-400/20">
      <span className="block h-full w-1/3 bg-gold-gradient animate-pulse" />
    </div>
  );
}
