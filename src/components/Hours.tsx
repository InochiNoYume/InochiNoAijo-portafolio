import { Heart, Clock3, Compass } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Hours() {
  const { lang } = useLang();
  const es = lang === 'es';

  return (
    <section id="hours" className="relative px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 max-w-3xl">
          <p className="mono-label text-[10px] tracking-[0.24em] text-arcane-200">{es ? '06 / DISPONIBILIDAD' : '06 / AVAILABILITY'}</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">{es ? 'Mi tiempo y mis proyectos' : 'My time and personal projects'}</h2>
          <p className="mt-4 text-base leading-8 text-slate-300/80">
            {es
              ? 'Creo bots y comunidades en mi tiempo libre, por interés personal y porque disfruto hacerlo. No tengo horarios de atención ni ofrezco servicios profesionales o comerciales.'
              : 'I create bots and communities in my free time because I enjoy it as a personal interest. I do not have service hours or offer professional or commercial services.'}
          </p>
        </header>
        <div className="rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-[#211d2d]/85 to-[#11131a]/90 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-arcane-300/20 bg-arcane-400/10 text-arcane-200">
              <Heart className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-xl font-semibold text-white">{es ? 'Una actividad por pasión' : 'A passion-driven hobby'}</p>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                {es
                  ? 'El tiempo que dedico a Discord depende de mis estudios, responsabilidades y vida personal. Prefiero no publicar una agenda fija ni crear expectativas de disponibilidad.'
                  : 'The time I spend on Discord depends on my studies, responsibilities and personal life. I prefer not to publish a fixed schedule or create expectations about availability.'}
              </p>
            </div>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
              <Clock3 className="mb-3 h-5 w-5 text-arcane-200" />
              <p className="text-sm font-medium text-slate-200">{es ? 'Sin horario fijo' : 'No fixed schedule'}</p>
              <p className="mt-2 text-xs leading-6 text-slate-400">{es ? 'La actividad se realiza cuando tengo tiempo libre.' : 'I work on these interests when I have free time.'}</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
              <Compass className="mb-3 h-5 w-5 text-arcane-200" />
              <p className="text-sm font-medium text-slate-200">{es ? 'Proyectos personales' : 'Personal projects'}</p>
              <p className="mt-2 text-xs leading-6 text-slate-400">{es ? 'Aprender, experimentar y compartir por gusto, sin fines de lucro.' : 'Learning, experimenting and sharing for enjoyment, not for profit.'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
