import { SectionHeading } from '@/components/SectionHeading';
import { Construction, Github, ArrowUpRight } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Contact() {
  const { t, lang } = useLang();
  const es = lang === 'es';

  return (
    <section id="contact" className="relative px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="05" label={t.common.sectionLabels.connection} title={t.contact.title} subtitle={t.contact.subtitle} />
        <div className="glass-panel flex flex-col items-center px-6 py-12 text-center md:px-10 md:py-16">
          <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-arcane-300/25 bg-arcane-500/10 text-arcane-300">
            <Construction className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="max-w-xl text-base leading-8 text-slate-200">{t.contact.intro}</p>
          <span className="mono-label mt-7 rounded-full border border-arcane-300/25 bg-arcane-500/10 px-4 py-2 text-arcane-200">
            {t.contact.pendingNote}
          </span>
          <div className="mt-9 w-full max-w-md border-t border-white/10 pt-7">
            <p className="mono-label text-[10px] tracking-[0.2em] text-slate-400">{es ? 'PRESENCIA PÚBLICA' : 'PUBLIC PRESENCE'}</p>
            <a
              href="https://github.com/InochiNoYume"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.045] px-5 py-4 text-left transition hover:border-arcane-300/35 hover:bg-arcane-400/[0.07]"
            >
              <span className="flex items-center gap-3">
                <Github className="h-5 w-5 text-arcane-200" />
                <span>
                  <span className="block text-sm font-semibold text-white">GitHub</span>
                  <span className="mt-1 block text-xs text-slate-400">{es ? 'Repositorios y actividad pública' : 'Repositories and public activity'}</span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-arcane-200" />
            </a>
          </div>
          <p className="mt-6 max-w-lg text-xs leading-6 text-slate-500">
            {es
              ? 'No se muestra un usuario de Discord ni un correo hasta que exista un canal que quiera hacer público.'
              : 'No Discord username or email is displayed until there is a contact channel I choose to make public.'}
          </p>
        </div>
      </div>
    </section>
  );
}
