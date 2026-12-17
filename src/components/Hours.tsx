import { Clock3, CalendarDays, Globe2 } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Hours() {
  const { lang } = useLang();
  const es = lang === 'es';

  return (
    <section id="hours" className="relative px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 max-w-3xl">
          <p className="mono-label text-[10px] tracking-[0.24em] text-arcane-200">{es ? '06 / DISPONIBILIDAD' : '06 / AVAILABILITY'}</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">{es ? 'Horario de atención' : 'Contact hours'}</h2>
          <p className="mt-4 text-base leading-8 text-slate-300/80">
            {es
              ? 'Puedes escribirme dentro de estos horarios para consultas y conversaciones. No representan atención comercial ni garantizan una respuesta inmediata.'
              : 'You can reach out during these hours for messages and conversations. They do not represent commercial services or guarantee an immediate reply.'}
          </p>
        </header>
        <div className="rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-[#211d2d]/85 to-[#11131a]/90 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-arcane-300/20 bg-arcane-400/10 text-arcane-200">
              <CalendarDays className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-xl font-semibold text-white">{es ? 'Horarios habituales' : 'Regular hours'}</p>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                {es
                  ? 'Estos son mis horarios habituales para revisar y responder mensajes. Si estoy ocupado, puedo tardar un poco más en contestar.'
                  : 'These are my usual hours for checking and replying to messages. If I am busy, it may take me a little longer to respond.'}
              </p>
            </div>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
              <Clock3 className="mb-3 h-5 w-5 text-arcane-200" />
              <p className="text-sm font-medium text-slate-200">{es ? 'Lunes a viernes' : 'Monday to Friday'}</p>
              <p className="mt-2 font-display text-2xl font-semibold text-white">10:00 AM – 7:00 PM</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
              <Clock3 className="mb-3 h-5 w-5 text-arcane-200" />
              <p className="text-sm font-medium text-slate-200">{es ? 'Sábados y domingos' : 'Saturday and Sunday'}</p>
              <p className="mt-2 font-display text-2xl font-semibold text-white">12:00 PM – 6:00 PM</p>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-black/15 p-4">
            <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-arcane-200" />
            <p className="text-xs leading-6 text-slate-400">
              {es
                ? 'Todos los horarios corresponden a Chile continental (zona America/Santiago). La disponibilidad puede variar en días festivos o por circunstancias personales.'
                : 'All times are based on mainland Chile (America/Santiago time zone). Availability may vary on public holidays or due to personal circumstances.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
