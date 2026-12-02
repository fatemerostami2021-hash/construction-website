export default function manifest() {
  return {
    name: 'بنیان سازه کوروش کبیر شیراز',
    short_name: 'بنیان سازه',
    description: 'طراحی، مهندسی و اجرای پروژه‌های ساختمانی در شیراز',
    start_url: '/fa',
    display: 'standalone',
    background_color: '#0B0A09',
    theme_color: '#0B0A09',
    lang: 'fa',
    dir: 'rtl',
    icons: [
      { src: '/uploads/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/uploads/logo-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
