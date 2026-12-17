import { Bot, BookOpen, Code2, Compass, MessagesSquare, ShieldCheck, Workflow } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function About() {
  const { lang } = useLang();
  const es = lang === 'es';
  const interests = [
    { icon: Bot, title: es ? 'Bots de Discord' : 'Discord bots', text: es ? 'Me interesa crear bots que aporten funciones útiles a una comunidad: comandos, respuestas automáticas, herramientas de apoyo y pequeñas automatizaciones.' : 'I am interested in building bots that add useful features to a community: commands, automated responses, support tools and small automations.' },
    { icon: MessagesSquare, title: es ? 'Comunidades y servidores' : 'Communities & servers', text: es ? 'Me gusta analizar cómo se organiza un servidor: canales, categorías, roles, permisos y una estructura que ayude a cada persona a encontrar su lugar.' : 'I enjoy exploring how a server is organized: channels, categories, roles, permissions and a structure that helps everyone find their place.' },
    { icon: ShieldCheck, title: es ? 'Moderación y seguridad' : 'Moderation & safety', text: es ? 'Me interesa cómo las reglas claras, los registros y las herramientas de moderación pueden ayudar a mantener espacios ordenados y respetuosos.' : 'I am interested in how clear rules, logs and moderation tools can help keep online spaces organized and respectful.' },
    { icon: Workflow, title: es ? 'Automatización' : 'Automation', text: es ? 'Exploro formas de reducir tareas repetitivas y hacer más sencillas acciones como dar la bienvenida, asignar roles o entregar información.' : 'I explore ways to reduce repetitive tasks and simplify actions such as welcoming members, assigning roles or sharing information.' },
  ];
  const principles = [
    { icon: BookOpen, title: es ? 'Aprender continuamente' : 'Continuous learning', text: es ? 'Investigar, probar, equivocarme, corregir y documentar lo que voy descubriendo.' : 'Researching, testing, making mistakes, improving and documenting what I discover.' },
    { icon: Code2, title: es ? 'Construir con propósito' : 'Building with purpose', text: es ? 'Buscar que cada función resuelva una necesidad real y no agregar características solo por agregarlas.' : 'Making each feature solve a real need instead of adding complexity for its own sake.' },
    { icon: Compass, title: es ? 'Transparencia' : 'Transparency', text: es ? 'Diferenciar con claridad lo que ya funciona, lo que estoy aprendiendo y lo que todavía es una idea.' : 'Clearly distinguishing what already works, what I am learning and what is still only an idea.' },
  ];
  return <section id="about" className="relative px-4 py-10 sm:py-16">
    <div className="mx-auto max-w-5xl">
      <header className="mb-12 max-w-3xl">
        <p className="mono-label text-[10px] tracking-[0.24em] text-arcane-200">{es ? '01 / IDENTIDAD' : '01 / IDENTITY'}</p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">{es ? 'Quién soy y qué me mueve' : 'Who I am and what drives me'}</h2>
        <p className="mt-5 text-base leading-8 text-slate-200">{es ? 'Soy InochiNoAijo, también conocido como Inochi. Me interesa Discord como plataforma para crear comunidades, desarrollar herramientas y convertir ideas en experiencias útiles. Me llama especialmente la atención todo lo que ocurre detrás de un servidor bien organizado: su estructura, sus roles, sus permisos, la moderación y las pequeñas funciones que hacen que participar sea más sencillo.' : 'I am InochiNoAijo, also known as Inochi. I am interested in Discord as a platform for building communities, developing tools and turning ideas into useful experiences. I am especially curious about what happens behind a well-organized server: its structure, roles, permissions, moderation and the small features that make participation easier.'}</p>
        <p className="mt-4 text-sm leading-7 text-slate-400">{es ? 'También estoy aprendiendo sobre desarrollo de bots y automatización. Me gusta observar cómo funciona una herramienta, entender su lógica y pensar cómo podría adaptarse a las necesidades de una comunidad. No presento este proceso como experiencia profesional ni como dominio experto: este portafolio muestra mi aprendizaje, mis pruebas y los proyectos personales que vaya preparando.' : 'I am also learning about bot development and automation. I like understanding how a tool works, exploring its logic and thinking about how it could adapt to a community’s needs. I do not present this process as professional experience or expert-level knowledge: this portfolio shows my learning, experiments and personal projects as I prepare them.'}</p>
        <p className="mt-4 text-sm leading-7 text-slate-400">{es ? 'Mi objetivo es seguir desarrollando mis conocimientos, crear herramientas cada vez más útiles y aprender a colaborar de forma responsable. Quiero que cada proyecto tenga una razón para existir, sea fácil de entender y aporte algo concreto a las personas que lo utilizan.' : 'My goal is to keep developing my knowledge, create increasingly useful tools and learn to collaborate responsibly. I want every project to have a reason to exist, be easy to understand and offer something concrete to the people who use it.'}</p>
        <p className="mt-4 text-sm leading-7 text-slate-300">{es ? 'Creo bots y espacios para comunidades por pasión y como pasatiempo. Disfruto aprender, experimentar y aportar algo útil a otras personas; no lo hago para monetizar, vender servicios ni obtener beneficios económicos. Para mí, lo importante es el proceso creativo, compartir lo que voy aprendiendo y construir por gusto.' : 'I create bots and community spaces out of passion and as a hobby. I enjoy learning, experimenting and contributing something useful to others; I am not doing it to monetize, sell services or make money. What matters to me is the creative process, sharing what I learn and building things simply because I enjoy it.'}</p>
      </header>
      <section className="mb-12">
        <h3 className="mb-5 font-display text-xl font-semibold text-white">{es ? 'Lo que me interesa de Discord' : 'What interests me about Discord'}</h3>
        <div className="grid gap-4 sm:grid-cols-2">{interests.map(({icon:Icon,title,text},i)=><article key={title} className="rounded-[1.5rem] border border-white/10 bg-[#15141d]/80 p-6 sm:p-7"><div className="mb-5 flex items-center justify-between"><span className="mono-label text-[10px] text-slate-500">0{i+1} / 04</span><span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-arcane-300/20 bg-arcane-400/10 text-arcane-200"><Icon className="h-5 w-5"/></span></div><h4 className="font-display text-lg font-semibold text-white">{title}</h4><p className="mt-3 text-sm leading-7 text-slate-400">{text}</p></article>)}</div>
      </section>
      <section className="mb-12">
        <h3 className="mb-5 font-display text-xl font-semibold text-white">{es ? 'Cómo me gusta trabajar' : 'How I like to work'}</h3>
        <div className="grid gap-4 md:grid-cols-3">{principles.map(({icon:Icon,title,text})=><article key={title} className="rounded-[1.5rem] border border-white/[0.09] bg-white/[0.035] p-6"><Icon className="mb-5 h-5 w-5 text-arcane-200"/><h4 className="font-display text-lg font-semibold text-white">{title}</h4><p className="mt-3 text-sm leading-7 text-slate-400">{text}</p></article>)}</div>
      </section>
      <aside className="rounded-[1.75rem] border border-arcane-300/20 bg-gradient-to-br from-[#282137]/90 via-[#191722]/90 to-[#11131a]/95 p-6 sm:p-8">
        <p className="mono-label text-[10px] tracking-[0.2em] text-arcane-200">{es ? 'MI ENFOQUE' : 'MY APPROACH'}</p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-white">{es ? 'Aprender, construir y compartir' : 'Learn, build and share'}</h3>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">{es ? 'Quiero seguir aprendiendo sobre bots, automatización y gestión de comunidades de Discord. A medida que tenga proyectos funcionales y documentados, los incorporaré aquí con información clara sobre sus funciones y su estado real.' : 'I want to keep learning about bots, automation and Discord community management. As projects become functional and documented, I will add them here with clear information about their features and actual status.'}</p>
      </aside>
    </div>
  </section>;
}
