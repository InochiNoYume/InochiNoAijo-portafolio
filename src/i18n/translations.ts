export type Lang = 'es' | 'en';

export const translations = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      stack: 'Stack y enfoque',
      status: 'Estado',
      contact: 'Contacto',
    },
    hero: {
      greeting: 'Hola, soy',
      tagline: 'Dando mis primeros pasos en el mundo de los bots de Discord y las comunidades en línea. Construyendo poco a poco, aprendiendo cada día.',
      ctaProjects: 'Ver mi enfoque',
      ctaContact: 'Contactarme',
      available: 'Disponible para colaborar',
      scroll: 'Desliza para descubrir',
      statusLine: 'CONSTRUYENDO / APRENDIENDO CADA DÍA',
    },
    about: {
      title: 'Sobre mí',
      subtitle: 'Quién está detrás del teclado',
      p1: 'Soy InochiNoAijo, desarrollador principiante de bots de Discord con Node.js como lenguaje principal y un poco de Python. Me atrae la idea de dar vida a servidores mediante automatización, moderación y buena estructura.',
      p2: 'Además del código, me dedico a la configuración y gestión de comunidades de Discord: desde los roles y canales hasta las welcomes y la organización general. Todavía estoy empezando, sin proyectos públicos todavía, pero con muchas ganas de aprender y construir.',
      p3: 'Este espacio documenta mis avances reales: ideas, conceptos y los primeros pasos de lo que vendrá.',
      highlights: {
        learning: 'En aprendizaje constante',
        focus: 'Node.js y Python',
        community: 'Gestión de comunidades',
        honest: 'Transparencia total',
      },
    },
    stack: {
      title: 'Stack y enfoque',
      subtitle: 'Tecnologías y áreas en las que me estoy formando',
      nodejs: {
        name: 'Node.js',
        desc: 'Lenguaje principal para mis bots de Discord. Comandos, eventos y lógica de automatización.',
        level: 'Enfoque principal',
      },
      python: {
        name: 'Python',
        desc: 'Uso secundario para scripts, utilidades y experimentos rápidos.',
        level: 'Uso secundario',
      },
      areas: {
        title: 'Áreas iniciales',
        commands: {
          name: 'Comandos y automatización',
          desc: 'Diseño de comandos con prefijo y slash, respuestas automáticas y flujos repetitivos.',
        },
        moderation: {
          name: 'Moderación',
          desc: 'Herramientas para mantener el orden: filtros, registros y sanciones claras.',
        },
        structure: {
          name: 'Estructura de servidores',
          desc: 'Organización de canales, categorías y permisos desde cero.',
        },
        welcome: {
          name: 'Bienvenida y roles',
          desc: 'Mensajes de bienvenida, auto-roles y primeras impresiones que se sientan bien.',
        },
      },
    },
    status: {
      title: 'Estado / Próximamente',
      subtitle: 'Transparencia sobre dónde estoy',
      intro: 'Prefiero ser honesto: todavía no tengo bots terminados ni comunidades públicas que mostrar. Esto es lo que estoy preparando.',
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
      badge: 'Sección en construcción',
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Hablemos cuando quieras',
      intro: 'Si tienes una comunidad que necesita ayuda, una idea para colaborar o simplemente quieres saludar, aquí puedes encontrarme.',
      discord: {
        name: 'Discord',
        desc: 'Mi lugar natural. Búscame en el servidor.',
        value: 'Pendiente de añadir',
      },
      github: {
        name: 'GitHub',
        desc: 'Aquí subiré mis primeros proyectos.',
        value: 'Ver perfil',
      },
      whatsapp: {
        name: 'WhatsApp',
        desc: 'Contacto directo y rápido.',
        value: 'Pendiente de añadir',
      },
      pendingNote: 'GitHub ya está disponible. Discord y WhatsApp se habilitarán cuando se añadan los enlaces correctos.',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      terms: 'Términos y Servicios',
      privacy: 'Política de Privacidad',
      copyright: 'Copyright',
      madeWith: 'Hecho con dedicación y Node.js',
      backToTop: 'Volver arriba',
    },
    terms: {
      title: 'Términos y Servicios',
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
        body: 'Discord, Node.js, Python y otros nombres mencionados son marcas de sus respectivos propietarios. Este sitio no está afiliado a Discord Inc. Puella Magi Madoka Magica y Homura Akemi son propiedad de sus creadores y estudios correspondientes; este sitio es un trabajo de fans sin ánimo de lucro.',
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
      title: 'Política de Privacidad',
      back: 'Volver al inicio',
      updated: 'Última actualización: diciembre 2026',
      s1: {
        title: '1. Información que recopilo',
        body: 'Este sitio es estático y no recopila datos personales por sí mismo. No utilizo cookies de seguimiento, formularios propios ni herramientas de análisis invasivas.',
      },
      s2: {
        title: '2. Enlaces externos',
        body: 'Si haces clic en enlaces a Discord, GitHub, WhatsApp u otros servicios externos, se aplican las políticas de privacidad de esas plataformas, no las de este sitio.',
      },
      s3: {
        title: '3. Contacto',
        body: 'Si me escribes por Discord o WhatsApp, tu conversación queda sujeta a las políticas de esa plataforma. Nunca compartiré tu información personal con terceros.',
      },
      s4: {
        title: '4. Cambios en esta política',
        body: 'Puedo actualizar esta política en cualquier momento. La fecha de la última revisión se indica arriba.',
      },
    },
    common: {
      langLabel: 'Cambiar idioma',
      page404: 'Página no encontrada',
      goHome: 'Ir al inicio',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About me',
      stack: 'Stack & focus',
      status: 'Status',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      tagline: 'Taking my first steps into Discord bots and online communities. Building bit by bit, learning every day.',
      ctaProjects: 'See my focus',
      ctaContact: 'Contact me',
      available: 'Available to collaborate',
      scroll: 'Scroll to discover',
      statusLine: 'BUILDING / LEARNING DAILY',
    },
    about: {
      title: 'About me',
      subtitle: 'Who is behind the keyboard',
      p1: "I'm InochiNoAijo, a beginner Discord bot developer with Node.js as my main language and a bit of Python. I'm drawn to bringing servers to life through automation, moderation and good structure.",
      p2: "Beyond code, I focus on Discord community setup and management: from roles and channels to welcomes and overall organization. I'm still just starting out, with no public projects yet, but eager to learn and build.",
      p3: 'This space documents my real progress: ideas, concepts and the first steps of what is to come.',
      highlights: {
        learning: 'Constantly learning',
        focus: 'Node.js and Python',
        community: 'Community management',
        honest: 'Full transparency',
      },
    },
    stack: {
      title: 'Stack & focus',
      subtitle: 'Technologies and areas I am training in',
      nodejs: {
        name: 'Node.js',
        desc: 'Main language for my Discord bots. Commands, events and automation logic.',
        level: 'Main focus',
      },
      python: {
        name: 'Python',
        desc: 'Secondary use for scripts, utilities and quick experiments.',
        level: 'Secondary use',
      },
      areas: {
        title: 'Initial areas',
        commands: {
          name: 'Commands & automation',
          desc: 'Design of prefix and slash commands, auto-replies and repetitive workflows.',
        },
        moderation: {
          name: 'Moderation',
          desc: 'Tools to keep order: filters, logs and clear sanctions.',
        },
        structure: {
          name: 'Server structure',
          desc: 'Organization of channels, categories and permissions from scratch.',
        },
        welcome: {
          name: 'Welcome & roles',
          desc: 'Welcome messages, auto-roles and first impressions that feel right.',
        },
      },
    },
    status: {
      title: 'Status / Coming soon',
      subtitle: 'Transparency about where I am',
      intro: "I'd rather be honest: I don't have finished bots or public communities to show yet. This is what I'm preparing.",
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
      badge: 'Section under construction',
    },
    contact: {
      title: 'Contact',
      subtitle: "Let's talk anytime",
      intro: 'If you have a community that needs help, an idea to collaborate on, or just want to say hi, you can find me here.',
      discord: {
        name: 'Discord',
        desc: 'My natural habitat. Find me on the server.',
        value: 'To be added',
      },
      github: {
        name: 'GitHub',
        desc: 'This is where my first projects will live.',
        value: 'View profile',
      },
      whatsapp: {
        name: 'WhatsApp',
        desc: 'Direct and quick contact.',
        value: 'To be added',
      },
      pendingNote: 'GitHub is available now. Discord and WhatsApp will be enabled once their correct links are added.',
    },
    footer: {
      rights: 'All rights reserved.',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
      copyright: 'Copyright',
      madeWith: 'Made with dedication and Node.js',
      backToTop: 'Back to top',
    },
    terms: {
      title: 'Terms of Service',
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
        body: 'Discord, Node.js, Python and other names mentioned are trademarks of their respective owners. This site is not affiliated with Discord Inc. Puella Magi Madoka Magica and Homura Akemi are the property of their creators and studios; this site is a non-profit fan work.',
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
        body: 'This site is static and does not collect personal data by itself. I use no tracking cookies, own forms or invasive analytics tools.',
      },
      s2: {
        title: '2. External links',
        body: "If you click links to Discord, GitHub, WhatsApp or other external services, those platforms' privacy policies apply, not this site's.",
      },
      s3: {
        title: '3. Contact',
        body: 'If you message me on Discord or WhatsApp, your conversation is subject to that platform\'s policies. I will never share your personal information with third parties.',
      },
      s4: {
        title: '4. Changes to this policy',
        body: 'I may update this policy at any time. The date of the last revision is shown above.',
      },
    },
    common: {
      langLabel: 'Switch language',
      page404: 'Page not found',
      goHome: 'Go home',
    },
  },
} as const;

export type Translations = typeof translations.es;

export const CONTACT_LINKS = {
  github: 'https://github.com/InochiNoYume',
  discord: '',
  whatsapp: '',
};
