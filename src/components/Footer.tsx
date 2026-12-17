import { ArrowUp, Scale, ShieldCheck } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Footer({ onOpenLegal }: { onOpenLegal: (page: 'terms' | 'privacy') => void }) {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="relative px-4 pb-8 pt-8">
      <div className="mx-auto max-w-5xl">
        <div className="glass-panel px-8 py-8">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="text-center md:text-left">
              <p className="font-display font-bold text-white">
                Inochi<span className="text-arcane-400">NoAijo</span>
              </p>
              <p className="mt-1 text-xs text-slate-500">
                © {year} InochiNoAijo. {t.footer.rights}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => onOpenLegal('terms')}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition-all duration-300 hover:border-arcane-400/50 hover:text-white"
              >
                <Scale className="h-3.5 w-3.5 text-arcane-400" />
                {t.footer.terms}
              </button>
              <button
                onClick={() => onOpenLegal('privacy')}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition-all duration-300 hover:border-arcane-400/50 hover:text-white"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-arcane-400" />
                {t.footer.privacy}
              </button>
              <a
                href="#home"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition-all duration-300 hover:border-arcane-400/50 hover:text-white"
              >
                <ArrowUp className="h-3.5 w-3.5 text-arcane-400" />
                {t.footer.backToTop}
              </a>
            </div>
          </div>

          <div className="mt-6 border-t border-white/5 pt-5 text-center">
            <p className="text-[11px] text-slate-600">{t.footer.madeWith}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
