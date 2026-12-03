import ScrollText from '@/components/motion/ScrollText';

/** عنوان بخش: کلمه‌به‌کلمه با اسکرول روشن می‌شود + خط طلایی + زیرعنوان */
export default function SectionHead({ title, sub, center = false, light = false }) {
  return (
    <div className={`mb-8 sm:mb-12 ${center ? 'text-center flex flex-col items-center' : ''}`}>
      <ScrollText text={title} as="h2" className={`text-2xl sm:text-4xl lg:text-5xl font-black leading-tight ${light ? 'text-white' : 'text-brown-700 dark:text-gold-300'}`} />
      <span className="gold-rule" />
      {sub && <p className={`mt-4 max-w-2xl text-sm sm:text-lg ${light ? 'text-silver-300' : 'text-brown-500 dark:text-silver-400'}`}>{sub}</p>}
    </div>
  );
}
