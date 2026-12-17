import type { ReactNode } from 'react';
import { useLang } from '@/i18n/LangContext';

export default function PageFrame({ index, eyebrow, title, description, showHeading = true, children }: {
  index: string; eyebrow: string; title: string; description: string; showHeading?: boolean; children: ReactNode;
}) {
  const { t } = useLang();
  return (
    <main id="main-content" className="relative min-h-screen px-4 pb-24 pt-32">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-slate-300 transition hover:border-arcane-300/40 hover:text-white">
          <span aria-hidden="true">←</span>{t.common.goHome}
        </a>
        {showHeading && <header className="mb-12 max-w-3xl">
          <p className="mono-label mb-4 text-[10px] tracking-[0.24em] text-arcane-200">{index} / {eyebrow}</p>
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300/80">{description}</p>
          <div className="mt-8 h-px w-28 bg-gradient-to-r from-arcane-300/80 to-transparent" />
        </header>}
        {children}
      </div>
    </main>
  );
}
