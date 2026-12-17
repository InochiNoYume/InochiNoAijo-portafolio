import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import Avatar from '@/components/Avatar';
import { useLang } from '@/i18n/LangContext';

export default function Hero() {
  const { t } = useLang();

  return (
    <section id="home" className="relative flex min-h-[min(900px,100svh)] items-center px-4 pb-20 pt-28 md:min-h-screen md:px-8 md:pb-24 md:pt-32 xl:px-10">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)] md:gap-10 lg:gap-16 xl:gap-24">
        <div className="order-2 text-center md:order-1 md:text-left">
          <div className="eyebrow mb-6 inline-flex max-w-full items-center gap-2 border border-arcane-400/30 bg-arcane-500/10 px-4 py-2 text-[10px] text-arcane-200 animate-fade-up [animation-delay:200ms]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-arcane-300" aria-hidden="true" />
            <span>{t.hero.available}</span>
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-white animate-fade-up [animation-delay:300ms] sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl">
            <span className="mb-3 block text-lg font-normal tracking-normal text-slate-400 md:text-xl lg:text-2xl">{t.hero.greeting}</span>
            <span className="text-shimmer inline-block max-w-full break-words">InochiNoAijo</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-300/90 animate-fade-up [animation-delay:450ms] md:mx-0 md:text-lg lg:mt-8 lg:max-w-2xl lg:text-xl lg:leading-9">
            {t.hero.tagline}
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 animate-fade-up [animation-delay:600ms] sm:flex-row sm:flex-wrap md:justify-start lg:mt-12">
            <a href="/projects" className="group flex w-full items-center justify-center gap-2 rounded-full bg-arcane-600 px-8 py-3.5 font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-arcane-700 sm:w-auto lg:px-9 lg:py-4">
              {t.hero.ctaProjects}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href="/about" className="group flex w-full items-center justify-center gap-2 rounded-full border border-arcane-300/35 bg-arcane-400/10 px-8 py-3.5 font-semibold text-arcane-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-arcane-300/60 hover:bg-arcane-400/15 sm:w-auto lg:px-9 lg:py-4">
              {t.nav.about}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href="/contact" className="w-full rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-center font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-arcane-400/50 hover:text-white sm:w-auto lg:px-9 lg:py-4">
              {t.hero.ctaContact}
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3 text-slate-500 animate-fade-up [animation-delay:750ms] md:justify-start lg:mt-12">
            <a href="https://github.com/InochiNoYume" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-4 py-2.5 text-sm transition-colors hover:border-arcane-400/50 hover:text-arcane-300">
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center md:order-2 md:justify-end">
          <div className="hero-console relative w-full max-w-md border border-white/10 bg-night-900/55 p-5 shadow-2xl backdrop-blur-xl animate-fade-up [animation-delay:100ms] md:max-w-lg md:p-7 lg:max-w-xl lg:p-9 xl:p-10">
            <div className="absolute -right-2 top-10 h-20 w-20 rounded-full border border-arcane-300/20 lg:h-28 lg:w-28" />
            <div className="absolute -left-3 bottom-16 h-12 w-12 rounded-full border border-arcane-400/20" />
            <div className="mono-label mb-6 flex items-center justify-between border-b border-white/10 pb-4 text-[10px] text-slate-500 lg:mb-8 lg:text-xs">
              <span>{t.hero.profileLabel}</span>
              <span className="text-arcane-200">{t.hero.profileStatus}</span>
            </div>
            <div className="flex justify-center py-4 md:py-6 lg:py-8"><Avatar /></div>
            <div className="mt-6 grid grid-cols-3 gap-2 lg:mt-8 lg:gap-3">
              {['DISCORD BOTS', 'SERVER SETUP', 'COMMUNITY'].map((label) => (
                <div key={label} className="mono-label border border-white/10 bg-white/5 px-2 py-3 text-center text-[9px] text-slate-300 transition-colors hover:border-arcane-400/40 hover:text-arcane-200 lg:px-3 lg:py-4 lg:text-[10px]">
                  {label}
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs text-slate-400 lg:mt-7 lg:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-arcane-300 shadow-[0_0_12px_rgba(196,165,245,0.8)]" />
              <span>{t.hero.statusLine}</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#home-sections" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-slate-400 transition-colors hover:text-arcane-300" aria-label={t.hero.scroll}>
        <span className="mono-label text-[10px]">{t.hero.scroll}</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
