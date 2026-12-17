export type Lang = 'es' | 'en';

export const translations = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      stack: 'Stack y enfoque',
      projects: 'Proyectos',
      journey: 'Trayectoria',
      status: 'Estado',
      hours: 'Disponibilidad',
      contact: 'Contacto',
    },
    hero: {
      greeting: 'Hola, soy',
      tagline: 'Exploro el desarrollo de bots de Discord y herramientas para comunidades en línea. Aquí reúno mis avances y experimentos.',
      ctaProjects: 'Ver tecnologías',
      profileLabel: 'PERFIL // 01',
      profileStatus: 'EN DESARROLLO',
      ctaContact: 'Ver contacto',
      available: 'En formación',
      scroll: 'Desliza para explorar',
      statusLine: 'PROCESO PERSONAL / EN DESARROLLO',
    },
    about: {
      title: 'Sobre mí',
      subtitle: 'Quién está detrás del teclado',
      p1: 'Soy InochiNoAijo. Me interesa crear herramientas digitales y descubrir cómo el desarrollo de software puede resolver necesidades reales de las comunidades en línea.',
      p2: 'Una parte de ese interés está en Discord: pensar estructuras claras para los servidores y experiencias sencillas para quienes participan en ellos.',
      p3: "Este espacio documenta mi aprendizaje sin presentar ideas como proyectos terminados ni conocimientos que todavía estoy desarrollando.",
      highlights: {
        learning: 'En formación',
        focus: 'JavaScript y Python',
        community: 'Gestión de comunidades',
        honest: 'Transparencia total',
      },
    },
    stack: {
      title: 'Stack y enfoque',
      subtitle: 'Herramientas que estoy aprendiendo a utilizar',
      note: 'Los niveles describen mi enfoque actual de aprendizaje; no son certificaciones ni una medida formal de dominio.',
      nodejs: {
        name: 'Node.js',
        desc: 'Entorno de ejecución que utilizo para desarrollar bots de Discord con JavaScript, trabajar con eventos y explorar la automatización.',
        level: 'Enfoque principal',
      },
      python: {
        name: 'Python',
        desc: 'Lenguaje que estoy explorando para crear scripts, pequeñas utilidades y experimentos.',
        level: 'Uso secundario',
      },
      areas: {
        title: 'Áreas iniciales',
        commands: {
          name: 'Comandos y automatización',
          desc: 'Exploración de comandos de prefijo y slash, respuestas automáticas y tareas repetitivas.',
        },
        moderation: {
          name: 'Moderación',
          desc: 'Ideas para gestionar filtros, registros de actividad y medidas de moderación.',
        },
        structure: {
          name: 'Estructura de servidores',
          desc: 'Planificación de canales, categorías y permisos para que cada servidor tenga una estructura clara.',
        },
        welcome: {
          name: 'Bienvenida y roles',
          desc: 'Diseño de mensajes de bienvenida y asignación automática de roles para orientar a los nuevos miembros.',
        },
      },
    },
    status: {
      title: 'En desarrollo',
      subtitle: 'Ideas y próximos objetivos',
      intro: 'Todavía no tengo bots terminados ni comunidades públicas que mostrar. Estas son ideas que me gustaría explorar a medida que avance.',
      concepts: {
        c1: {
          name: 'Bot de moderación integral',
          desc: 'Concepto de bot con registros, filtros y sistema de avisos para comunidades en crecimiento.',
        },
        c2: {
          name: 'Automatización de bienvenida',
          desc: 'Mensajes personalizados, auto-asignación de roles y guías interactivas para nuevos miembros.',
        },
        c3: {
          name: 'Plantillas de estructura',
          desc: 'Configuraciones base de servidores listas para adaptar: canales, roles y permisos bien pensados.',
        },
        c4: {
          name: 'Utilidades de comunidad',
          desc: 'Pequeñas herramientas para encuestas, sorteos y gestión de eventos dentro del servidor.',
        },
      },
      currentLabel: 'En progreso',
      current: 'Aprendiendo las bases de discord.js y estructurando mi primer proyecto.',
      nextLabel: 'Siguiente paso',
      next: 'Publicar mi primer bot funcional en GitHub.',
      badge: 'Ideas en preparación',
    },
    hours: {
      title: 'Horarios de atención',
      subtitle: 'Disponibilidad semanal · Hora de Chile',
      weekdays: 'Lunes a viernes',
      weekdayTime: '10:00 AM – 7:00 PM',
      weekend: 'Sábados y domingos',
      weekendTime: '12:00 a 18:00',
      timezone: 'Todos los horarios corresponden a Chile continental (America/Santiago).',
      note: 'La disponibilidad puede variar en días festivos o por avisos especiales.',
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Todavía no hay canales públicos disponibles',
      intro: 'Cuando defina una vía de contacto, la publicaré aquí.',
      pendingNote: 'En preparación'
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      terms: 'Términos de uso',
      privacy: 'Política de Privacidad',
      copyright: 'Copyright',
      madeWith: 'Un espacio personal en constante evolución.',
      backToTop: 'Volver arriba',
    },
    terms: {
      title: 'Términos de uso',
      back: 'Volver al inicio',
      updated: 'Última actualización: diciembre 2026',
      s1: {
        title: '1. Aceptación de los términos',
        body: 'Al acceder y utilizar este sitio web, aceptas cumplir con estos Términos y Servicios. Si no estás de acuerdo con alguna parte, por favor no utilices el sitio.',
      },
      s2: {
        title: '2. Naturaleza del sitio',
        body: 'Este es un portafolio personal con fines informativos. Muestra información sobre mi perfil, habilidades en desarrollo y proyectos en los que estoy trabajando. No se ofrece ningún servicio comercial a través del sitio.',
      },
      s3: {
        title: '3. Propiedad intelectual',
        body: 'Todo el contenido original de este sitio (textos, diseño y código) es propiedad de InochiNoAijo y está protegido por derechos de autor. No se permite su reproducción sin autorización previa por escrito.',
      },
      s4: {
        title: '4. Uso aceptable',
        body: 'Te comprometes a no utilizar este sitio para actividades ilícitas, ni a intentar vulnerar su seguridad, alterar su contenido o afectar su disponibilidad.',
      },
      s5: {
        title: '5. Propiedad de terceros',
        body: 'Discord, Node.js, Python y otros nombres mencionados son marcas de sus respectivos propietarios. Este sitio no está afiliado a Discord Inc. Puella Magi Madoka Magica y Homura Akemi pertenecen a sus respectivos titulares de derechos. Las referencias a estas obras se incluyen con fines de identificación y afinidad como fan.',
      },
      s6: {
        title: '6. Limitación de responsabilidad',
        body: 'El sitio se proporciona "tal cual", sin garantías. No me hago responsable por daños derivados de su uso o por la información mostrada, que puede cambiar sin previo aviso.',
      },
      s7: {
        title: '7. Cambios en los términos',
        body: 'Puedo actualizar estos términos en cualquier momento. La fecha de la última revisión se indica arriba.',
      },
    },
    privacy: {
      title: 'Política de privacidad',
      back: 'Volver al inicio',
      updated: 'Última actualización: diciembre 2026',
      s1: {
        title: '1. Información que recopilo',
        body: 'Este sitio no incluye formularios ni herramientas propias de seguimiento o analítica. Guarda únicamente una cookie propia llamada inochi-language para recordar el idioma elegido (inglés o español). El proveedor de alojamiento puede procesar datos técnicos de las solicitudes para entregar y proteger el sitio.',
      },
      s2: {
        title: '2. Enlaces externos',
        body: 'Este sitio incluye un enlace externo a GitHub. Si accedes a ese servicio, se aplicará su propia política de privacidad. La sección de contacto todavía no ofrece canales adicionales.',
      },
      s3: {
        title: '3. Contacto',
        body: 'La sección de contacto todavía no está habilitada y este sitio no solicita información personal mediante formularios.',
      },
      s4: {
        title: '4. Cambios en esta política',
        body: 'Puedo actualizar esta política en cualquier momento. La fecha de la última revisión se indica arriba.',
      },
    },
    common: {
      langLabel: 'Cambiar idioma',
      closeMenu: 'Cerrar menú',
      openNavigation: 'Abrir menú de navegación',
      closeNavigation: 'Cerrar menú de navegación',
      primaryNav: 'Navegación principal',
      sectionLabels: { identity: 'IDENTIDAD', disciplines: 'DISCIPLINAS', progress: 'EN PROGRESO', availability: 'ATENCIÓN', connection: 'CONTACTO' },
      page404: 'Página no encontrada',
      goHome: 'Ir al inicio',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About me',
      stack: 'Stack & focus',
      projects: 'Projects',
      journey: 'Journey',
      status: 'Status',
      hours: 'Availability',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      tagline: 'I explore Discord bot development and tools for online communities. This is where I collect my progress and experiments.',
      ctaProjects: 'View technologies',
      profileLabel: 'PROFILE // 01',
      profileStatus: 'IN PROGRESS',
      ctaContact: 'View contact',
      available: 'Learning in progress',
      scroll: 'Scroll to explore',
      statusLine: 'PERSONAL PROCESS / IN PROGRESS',
    },
    about: {
      title: 'About me',
      subtitle: 'Who is behind the keyboard',
      p1: "I'm InochiNoAijo. I'm interested in building digital tools and exploring how software development can solve real needs for online communities.",
      p2: "Part of that interest is Discord: designing clear server structures and straightforward experiences for the people who use them.",
      p3: 'This portfolio documents what I am learning, what I have built and what I still need to improve.',
      highlights: {
        learning: 'Learning in progress',
        focus: 'JavaScript and Python',
        community: 'Community management',
        honest: 'Full transparency',
      },
    },
    stack: {
      title: 'Stack & focus',
      subtitle: 'Tools I am learning to work with',
      note: 'These labels describe my current learning focus; they are not certifications or formal skill ratings.',
      nodejs: {
        name: 'Node.js',
        desc: 'The runtime I use to build Discord bots with JavaScript, work with events and explore automation.',
        level: 'Main focus',
      },
      python: {
        name: 'Python',
        desc: 'A programming language I am exploring for scripts, small utilities and experiments.',
        level: 'Secondary use',
      },
      areas: {
        title: 'Initial areas',
        commands: {
          name: 'Commands & automation',
          desc: 'Exploring prefix and slash commands, automatic replies and repetitive tasks.',
        },
        moderation: {
          name: 'Moderation',
          desc: 'Ideas for managing filters, activity logs and moderation actions.',
        },
        structure: {
          name: 'Server structure',
          desc: 'Planning channels, categories and permissions to give each server a clear structure.',
        },
        welcome: {
          name: 'Welcome & roles',
          desc: 'Designing welcome messages and automatic role assignment to guide new members.',
        },
      },
    },
    status: {
      title: 'In development',
      subtitle: 'Ideas and next goals',
      intro: "I don't have finished bots or public communities to show yet. These are ideas I'd like to explore as I make progress.",
      concepts: {
        c1: {
          name: 'All-in-one moderation bot',
          desc: 'Bot concept with logs, filters and a warning system for growing communities.',
        },
        c2: {
          name: 'Welcome automation',
          desc: 'Custom messages, auto role assignment and interactive guides for new members.',
        },
        c3: {
          name: 'Structure templates',
          desc: 'Ready-to-adapt base server setups: channels, roles and well-thought permissions.',
        },
        c4: {
          name: 'Community utilities',
          desc: 'Small tools for polls, giveaways and event management inside the server.',
        },
      },
      currentLabel: 'In progress',
      current: 'Learning the basics of discord.js and structuring my first project.',
      nextLabel: 'Next step',
      next: 'Publishing my first functional bot on GitHub.',
      badge: 'Ideas in progress',
    },
    hours: {
      title: 'Availability hours',
      subtitle: 'Weekly schedule · Chile time',
      weekdays: 'Monday to Friday',
      weekdayTime: '10:00 AM – 7:00 PM',
      weekend: 'Saturday and Sunday',
      weekendTime: '12:00 PM – 6:00 PM',
      timezone: 'All times are Chile continental time (America/Santiago).',
      note: 'Availability may vary on public holidays or due to special notices.',
    },
    contact: {
      title: 'Contact',
      subtitle: 'No public contact channels are available yet',
      intro: 'I will publish a contact method here once I have chosen one to share.',
      pendingNote: 'In preparation'
    },
    footer: {
      rights: 'All rights reserved.',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
      copyright: 'Copyright',
      madeWith: 'A personal space, always evolving.',
      backToTop: 'Back to top',
    },
    terms: {
      title: 'Terms of Use',
      back: 'Back to home',
      updated: 'Last updated: December 2026',
      s1: {
        title: '1. Acceptance of terms',
        body: 'By accessing and using this website, you agree to comply with these Terms of Service. If you disagree with any part, please do not use the site.',
      },
      s2: {
        title: '2. Nature of the site',
        body: 'This is a personal portfolio for informational purposes. It shows information about my profile, development skills and projects I am working on. No commercial services are offered through the site.',
      },
      s3: {
        title: '3. Intellectual property',
        body: 'All original content on this site (text, design and code) is the property of InochiNoAijo and is protected by copyright. Reproduction without prior written authorization is not allowed.',
      },
      s4: {
        title: '4. Acceptable use',
        body: 'You agree not to use this site for unlawful activities, nor to attempt to breach its security, alter its content or affect its availability.',
      },
      s5: {
        title: '5. Third-party property',
        body: 'Discord, Node.js, Python and other names mentioned are trademarks of their respective owners. This site is not affiliated with Discord Inc. Puella Magi Madoka Magica and Homura Akemi belong to their respective rights holders. References to these works are included for identification and fan-interest purposes.',
      },
      s6: {
        title: '6. Limitation of liability',
        body: 'The site is provided "as is", without warranties. I am not liable for damages arising from its use or from the information shown, which may change without notice.',
      },
      s7: {
        title: '7. Changes to these terms',
        body: 'I may update these terms at any time. The date of the last revision is shown above.',
      },
    },
    privacy: {
      title: 'Privacy Policy',
      back: 'Back to home',
      updated: 'Last updated: December 2026',
      s1: {
        title: '1. Information I collect',
        body: 'This site does not include forms or first-party tracking or analytics tools. It stores only a first-party cookie named inochi-language to remember the selected language (English or Spanish). The hosting provider may process technical request data to deliver and protect the site.',
      },
      s2: {
        title: '2. External links',
        body: 'This site includes an external link to GitHub. If you visit that service, its own privacy policy will apply. The contact section does not yet offer additional channels.',
      },
      s3: {
        title: '3. Contact',
        body: 'The contact section is not enabled yet, and this site does not request personal information through forms.',
      },
      s4: {
        title: '4. Changes to this policy',
        body: 'I may update this policy at any time. The date of the last revision is shown above.',
      },
    },
    common: {
      langLabel: 'Switch language',
      closeMenu: 'Close menu',
      openNavigation: 'Open navigation menu',
      closeNavigation: 'Close navigation menu',
      primaryNav: 'Primary navigation',
      sectionLabels: { identity: 'IDENTITY', disciplines: 'DISCIPLINES', progress: 'IN PROGRESS', availability: 'AVAILABILITY', connection: 'CONNECTION' },
      page404: 'Page not found',
      goHome: 'Go home',
    },
  },
} as const;

export type Translations = typeof translations.es;

