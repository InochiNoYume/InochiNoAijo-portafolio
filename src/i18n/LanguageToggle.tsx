import { useLang } from './LangContext';

export default function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang } = useLang();
  return <div aria-label="Idiomas disponibles" className={`flex items-center rounded-full border border-white/10 bg-[#171f2b]/80 p-1 ${compact ? '' : 'gap-1'}`}>
    <span aria-current="true" className="rounded-full bg-rem-500/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-rem-200">ES</span>
    <span aria-disabled="true" title="Traducción en preparación" className="cursor-not-allowed rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-600">EN</span>
    <span aria-disabled="true" title="Traducción prevista" className="cursor-not-allowed rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-600">JA</span>
  </div>;
}
