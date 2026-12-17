import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function BackToTop() {
  const { lang } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 360);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <button
      type="button"
      aria-label={lang === 'es' ? 'Volver arriba' : 'Back to top'}
      title={lang === 'es' ? 'Volver arriba' : 'Back to top'}
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-5 right-5 z-[70] flex h-12 w-12 items-center justify-center rounded-full border border-arcane-200/30 bg-[#171522]/90 text-arcane-100 shadow-[0_10px_35px_rgba(0,0,0,.38)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-arcane-200/65 hover:bg-[#29213b] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-arcane-200 sm:bottom-7 sm:right-7 ${visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
    </button>
  );
}
