import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#D5DFEC] bg-white text-slate-800 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:border-teal-600 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-[#24395E] dark:bg-[#132240] dark:text-slate-200 dark:hover:border-teal-400 dark:hover:text-teal-400"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
