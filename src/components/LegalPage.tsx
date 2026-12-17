import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

interface LegalPageProps {
  page: 'terms' | 'privacy';
  onBack: () => void;
}

export default function LegalPage({ page, onBack }: LegalPageProps) {
  const { t } = useLang();
  const content = t[page];

  const sections = [
    content.s1,
    content.s2,
    content.s3,
    content.s4,
    ...(page === 'terms' ? [t.terms.s5, t.terms.s6, t.terms.s7, t.terms.s8] : []),
  ];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [page]);

  return (
    <main id="main-content" className="relative min-h-screen px-4 pt-28 pb-16">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition-all duration-300 hover:border-arcane-400/50 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 text-arcane-400" />
          {content.back}
        </button>

        <div className="glass-panel mt-6 p-8 md:p-10">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white">
            {content.title}
          </h1>
          <p className="mt-2 text-xs uppercase tracking-wider text-slate-500">
            {content.updated}
          </p>

          <div className="mt-8 space-y-6">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display text-lg font-semibold text-arcane-300">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-white/5 pt-6 text-center">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} InochiNoAijo. {t.footer.rights}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
