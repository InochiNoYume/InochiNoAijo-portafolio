import { useState } from 'react';
import { Languages, Check } from 'lucide-react';
import { useLang } from './LangContext';
import type { Lang } from './translations';

export default function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);

  const options: { code: Lang; label: string }[] = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
  ];

  if (compact) {
    return (
      <div className="flex items-center rounded-full border border-white/10 bg-night-800/60 backdrop-blur-md p-1">
        {options.map((opt) => (
          <button
            key={opt.code}
            onClick={() => setLang(opt.code)}
            className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
              lang === opt.code
                ? 'bg-arcane-500 text-white shadow-[0_0_12px_rgba(139,92,246,0.5)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            aria-pressed={lang === opt.code}
            aria-label={opt.code === 'en' ? 'Switch language to English' : 'Cambiar idioma a español'}
          >
            {opt.code}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-night-800/60 px-4 py-2 text-sm text-slate-300 backdrop-blur-md transition-all duration-300 hover:border-arcane-500/50 hover:text-white"
        aria-label={t.common.langLabel}
        aria-expanded={open}
      >
        <Languages className="h-4 w-4 text-arcane-400" />
        <span className="uppercase tracking-wider font-medium">{lang}</span>
      </button>

      {open && (
        <>
          <button type="button" className="fixed inset-0 z-40 cursor-default" onClick={() => setOpen(false)} aria-label={t.common.closeMenu} />
          <div className="absolute right-0 mt-2 w-40 z-50 overflow-hidden rounded-2xl border border-white/10 bg-night-800/90 backdrop-blur-xl shadow-2xl">
            {options.map((opt) => (
              <button
                key={opt.code}
                onClick={() => {
                  setLang(opt.code);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between px-4 py-2.5 text-sm text-slate-300 transition-colors hover:bg-arcane-500/20 hover:text-white"
              >
                {opt.label}
                {lang === opt.code && <Check className="h-4 w-4 text-arcane-400" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
