import { CalendarDays, Clock3, Sun, Moon } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { useLang } from '@/i18n/LangContext';

export default function Hours() {
  const { t } = useLang();

  return (
    <section id="hours" className="relative px-4 py-20 md:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="04" label={t.common.sectionLabels.availability} title={t.hours.title} subtitle={t.hours.subtitle} />
        <div className="hours-panel glass-panel p-5 sm:p-7 md:p-9">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-arcane-300/20 bg-arcane-400/10 text-arcane-200">
                <CalendarDays className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="mono-label">{t.hours.timezone}</span>
            </div>
            <span className="inline-flex items-center gap-2 border border-emerald-300/20 bg-emerald-300/[0.06] px-3 py-2 text-xs text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              {t.hours.weekdays}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <article className="hours-card border border-white/10 bg-[#11131a]/70 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-slate-300">{t.hours.weekdays}</span>
                <Sun className="h-5 w-5 text-amber-200" aria-hidden="true" />
              </div>
              <p className="mt-5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{t.hours.weekdayTime}</p>
              <span className="mt-3 block mono-label text-slate-400">MON — FRI</span>
            </article>
            <article className="hours-card border border-white/10 bg-[#11131a]/70 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-slate-300">{t.hours.weekend}</span>
                <Moon className="h-5 w-5 text-arcane-200" aria-hidden="true" />
              </div>
              <p className="mt-5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{t.hours.weekendTime}</p>
              <span className="mt-3 block mono-label text-slate-400">SAT — SUN</span>
            </article>
          </div>

          <p className="mt-6 flex items-start gap-2 text-xs leading-6 text-slate-400">
            <Clock3 className="mt-1 h-3.5 w-3.5 shrink-0 text-arcane-200" aria-hidden="true" />
            <span>{t.hours.note}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
