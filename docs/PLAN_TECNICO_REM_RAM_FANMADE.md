# Rem & Ram FanMade — Plan técnico de reconstrucción

**Documento:** planificación funcional y técnica  
**Fecha:** 30 de diciembre de 2026  
**Repositorio de trabajo:** `InochiNoYume/InochiNoAijo-portafolio`  
**Rama autorizada:** `feat/rem-ram-fanmade-rebuild`  
**Rama protegida que no se modificará:** `main`  
**Dominio objetivo futuro:** `rem-ram.me` (sin conectar ni desplegar durante esta planificación)  
**Estado:** especificación aprobada para orientar el desarrollo; todavía no equivale a funcionalidades implementadas.

---

## 1. Objetivo y alcance

Transformar el antiguo portafolio INOCHI en el sitio fanmade **Rem & Ram FanMade**, reutilizando y adaptando su código, componentes, sistema visual, tipografías, efectos y estructura técnica. No se construirá un segundo proyecto desde cero ni se conservará el contenido personal del portafolio como contenido del nuevo sitio.

El resultado será una web pública de contenido estático/editorial, centrada en Rem, Ram y el universo de *Re:Zero − Starting Life in Another World*. Debe ser mantenible, accesible, rápida, adaptable a dispositivos y preparada para desplegarse en infraestructura Cloudflare después de su validación y autorización.

### Objetivos

- Reutilizar la identidad visual y las piezas técnicas útiles del portafolio.
- Construir once secciones públicas con contenido real, navegación coherente y páginas propias.
- Incorporar búsqueda global, filtros, etiquetas, sistema de spoilers, referencias y selector de idioma.
- Separar hechos oficiales, información de cada adaptación, interpretaciones y teorías.
- Mantener el contenido mediante archivos versionados en Git, sin necesitar un panel de administración.
- Priorizar accesibilidad, rendimiento, SEO, privacidad y respeto por los derechos de autor.

### Exclusiones explícitas

No desarrollar ni incorporar:

- Dashboard ni panel administrativo.
- Portal privado ni área de miembros.
- Registro, inicio de sesión, perfiles o cuentas.
- Roles, permisos de usuario ni invitaciones.
- Foro, muro, publicaciones, comentarios, reacciones o mensajería.
- Moderación de contenido generado por usuarios.
- Backend social, API privada, base de datos o almacenamiento de usuarios.
- Supabase como servicio de autenticación o base de datos.
- Cloudflare D1 o R2 para funcionalidades que no existen en este alcance.

La sección Comunidad será editorial: el contenido se selecciona y mantiene en el repositorio. No será una comunidad interactiva.

---

## 2. Base técnica real del repositorio

La revisión de la rama `feat/rem-ram-fanmade-rebuild` confirma esta base:

- React 18 y React DOM.
- TypeScript 5.
- Vite 7.
- Tailwind CSS 3.
- Lucide React para iconografía.
- Enrutamiento propio mediante historial del navegador y un mapa de rutas en `src/App.tsx`.
- Carga diferida de páginas con `React.lazy` y `Suspense`.
- Contexto de idioma en `src/i18n`, actualmente español e inglés.
- Componentes reutilizables para navegación, pie de página, fondo audiovisual, marcos de página, títulos y controles.
- Estilos globales en `src/index.css` y tokens visuales en `tailwind.config.js`.
- Comandos existentes: `dev`, `build`, `lint`, `preview` y `typecheck`.

### Decisión de arquitectura

**Conservar React + TypeScript + Vite + Tailwind.** La prioridad es transformar el portafolio existente y aprovechar sus componentes y estilos, no migrar a Astro por inercia desde el documento anterior.

El sitio actual es una SPA con navegación cliente. Antes de dar por terminada la fase SEO deberá resolverse y probarse la generación/prerenderizado de las rutas públicas para que cada página tenga HTML inicial, título, descripción, canonical y metadatos propios. No se considerará suficiente que todas las rutas entreguen el mismo HTML genérico. La solución de prerenderizado se seleccionará después de una prueba técnica de compatibilidad con el router y la versión de Vite; no se añadirá una dependencia grande sin justificarla. Si el prerenderizado fiable no resulta viable, se presentará una alternativa técnica antes de cambiar el framework.

### Dependencias existentes que requieren auditoría

- `@supabase/supabase-js` aparece en `package.json`. Como no se contempla backend, autenticación ni base de datos, comprobar si está importado. Si no tiene uso legítimo después de la auditoría, retirarlo junto con variables y configuraciones asociadas.
- Mantener `lucide-react` para iconos si sigue siendo útil.
- No añadir librerías para funciones que puedan resolverse con las APIs y patrones ya existentes.
- No actualizar versiones principales de React, Vite o Tailwind como parte de la conversión salvo que una incompatibilidad demostrada lo exija.

---

## 3. Identidad visual y dirección de arte

La referencia principal de composición, acabados, tipografía, gradientes, superficies, personalidad y calidad visual será el portafolio INOCHI existente. Se adaptará a Rem y Ram sin copiar literalmente sus textos, identidad personal ni recursos de Homura.

Referencias complementarias del proyecto:

1. `https://fan-zero.neocities.org/`: referencia de contenido y estructura de una fan page de Re:Zero.
2. `https://nicolasvela.com/`: referencia de experiencia web completa, navegación y acabado profesional.
3. El propio portafolio INOCHI: referencia visual prioritaria.

No utilizar una plantilla SaaS, dashboard, archivo editorial genérico ni el nombre «Duality Archive». El nombre visible será **Rem & Ram FanMade**.

### Adaptación del sistema visual

- Conservar la composición por capas, los fondos oscuros, las superficies translúcidas, los bordes, los gradientes y las animaciones sobrias del portafolio.
- Mantener inicialmente las tipografías Space Grotesk, Outfit e IBM Plex Mono, revisando jerarquías y legibilidad.
- Reinterpretar los acentos morados del portafolio con una paleta equilibrada inspirada en Rem y Ram: azules fríos para Rem, rosas/corales para Ram, neutros grafito y superficies oscuras. Los acentos deben servir a la jerarquía, no convertir cada tarjeta en un bloque saturado.
- Diseñar un lenguaje visual común y variaciones controladas por sección/personaje.
- Evitar superposiciones de texto, fondos audiovisuales que reduzcan contraste y tarjetas repetitivas.
- Usar imágenes de alta calidad únicamente cuando su procedencia y permisos estén documentados.
- Crear estados visuales para hover, foco, activo, carga, vacío y error.
- Respetar `prefers-reduced-motion`; el contenido debe seguir siendo plenamente comprensible sin animaciones.

### Recursos heredados que deben revisarse

El fondo audiovisual actual apunta a `/videos/homura.mp4` y el póster a `/images/images_(1).jpeg`. No son recursos apropiados para el sitio Rem & Ram: retirarlos de los componentes activos y sustituirlos solo por recursos autorizados para el proyecto. No asumir que por estar en el repositorio se tienen derechos de reutilización.

---

## 4. Arquitectura de información y rutas

La navegación pública tendrá once secciones:

| N.º | Sección | Ruta canónica | Responsabilidad |
|---:|---|---|---|
| 1 | Inicio | `/` | Presentar el proyecto y dirigir al contenido destacado. |
| 2 | Personajes | `/personajes` | Fichas de Rem, Ram y personajes relacionados con Re:Zero. |
| 3 | Universo | `/universo` | Mundo, lugares, organizaciones, conceptos y acontecimientos. |
| 4 | Cronología | `/cronologia` | Orden narrativo y orden de publicación, claramente diferenciados. |
| 5 | Favoritos de Rem y Ram | `/favoritos` | Escenas, frases y momentos destacados de las hermanas. |
| 6 | Galería | `/galeria` | Colecciones visuales con créditos y procedencia. |
| 7 | Multimedia | `/multimedia` | Trailers, avances y material audiovisual enlazado o autorizado. |
| 8 | Noticias | `/noticias` | Novedades con fecha, categoría, fuente y archivo. |
| 9 | Comunidad | `/comunidad` | Cultura fan y contenidos editoriales seleccionados por el proyecto. |
| 10 | Guía | `/guia` | Guía para nuevos seguidores, glosario y preguntas frecuentes. |
| 11 | Acerca de | `/acerca` | Propósito, historia, créditos, derechos y contacto. |

### Rutas de detalle

Las secciones que contienen elementos consultables tendrán rutas de detalle cuando aporten valor:

- `/personajes/:slug`
- `/noticias/:slug`
- `/favoritos/:slug`
- `/galeria/:slug` o una vista accesible por identificador/slug.
- `/guia/:slug`

Las rutas finales se definirán con slugs legibles, estables y sin duplicados. No crear páginas vacías para completar el menú. La navegación debe reflejar contenido realmente disponible.

### Inicio

- Hero de Rem y Ram con identidad propia del proyecto.
- Introducción breve y aviso visible de que es un proyecto fanmade no oficial.
- Presentación diferenciada de Rem y Ram.
- Accesos destacados a Personajes, Favoritos, Galería y Universo.
- Novedades recientes, solo si existen entradas publicadas.
- Colecciones o selecciones editoriales destacadas.
- Footer con navegación, créditos, privacidad y derechos.

### Personajes

- Índice con búsqueda/filtros.
- Fichas prioritarias de Rem y Ram.
- Personajes secundarios relevantes según disponibilidad y verificación.
- Campos: nombre, alias, descripción, personalidad, historia, relaciones, habilidades, curiosidades, apariciones, etiquetas, fuentes y nivel de spoiler.
- Diferenciar datos por adaptación cuando existan diferencias.

### Universo

- Lugares, organizaciones, conceptos, grupos y acontecimientos.
- Relación entre entradas y personajes cuando esté documentada.
- Fuentes y etiquetas de adaptación/spoiler.

### Cronología

- Dos vistas separadas: cronología narrativa y orden de publicación/adaptación.
- No mezclar fechas editoriales con orden de acontecimientos ficticios.
- Cada evento tendrá título, descripción, posición/fecha solo si está respaldada, arco/adaptación, personajes relacionados, fuente y nivel de spoiler.

### Favoritos de Rem y Ram

- Escenas favoritas de Rem.
- Escenas favoritas de Ram.
- Momentos compartidos.
- Frases destacadas con contexto y referencia breve al episodio/capítulo.
- Colecciones temáticas y filtros por personaje, adaptación, temporada/arco y spoiler.
- Distinguir claramente una cita oficial de un texto editorial escrito por el proyecto.

### Galería

- Categorías: Rem, Ram, ambas, ilustraciones, material promocional y otras colecciones justificadas.
- Filtros por personaje, tipo de imagen, adaptación y procedencia.
- Visor accesible, navegación por teclado y descripciones alternativas.
- Cada recurso deberá registrar autor/titular, fuente, licencia o autorización, créditos, fecha de incorporación y restricciones.
- No publicar fanarts sin permiso del autor ni material no autorizado por el mero hecho de estar disponible en Internet.

### Multimedia

- Trailers, avances, vídeos oficiales y material promocional.
- Priorizar enlaces al proveedor original o embeds con carga bajo interacción.
- Mostrar título, fuente, adaptación, fecha si se conoce, créditos y aviso de spoilers.
- No alojar copias de vídeos protegidos sin autorización.

### Noticias

- Entradas con título, slug, resumen, contenido, fecha, categoría, fuente, estado de publicación, imagen autorizada y etiquetas de spoiler.
- Archivo cronológico y filtros por categoría/personaje.
- Distinguir noticias oficiales de noticias de terceros y enlazar la fuente original.
- No inventar novedades, fechas ni anuncios.

### Comunidad

Será una sección editorial, no interactiva:
- Cultura fan y presentación del fandom.
- Fanarts y creaciones con autorización y créditos.
- Opiniones y recomendaciones redactadas por el equipo del proyecto.
- Momentos de fans solo cuando exista permiso para publicar testimonios.
- Manifiesto, normas editoriales y criterios de selección.
- Sin formularios de publicación, comentarios, cuentas, foro ni contenido subido por visitantes.

### Guía

- Guía para nuevos seguidores.
- Glosario.
- Preguntas frecuentes.
- Diferencias entre anime, novela ligera, manga y otras adaptaciones.
- Teorías identificadas expresamente como interpretaciones, nunca como hechos confirmados.

### Acerca de

- Historia y propósito del proyecto.
- Filosofía editorial.
- Créditos y atribuciones.
- Aviso fanmade y no afiliación.
- Política de derechos, solicitudes de retirada y contacto.

---

## 5. Modelo de contenido sin base de datos

El contenido se mantendrá en el repositorio. No habrá CMS ni edición desde una interfaz administrativa.

### Organización propuesta

```text
src/
  app/
    routes/
    routeConfig.ts
  components/
    layout/
    navigation/
    media/
    content/
    search/
    filters/
    spoilers/
    metadata/
    feedback/
  pages/
    HomePage.tsx
    CharactersPage.tsx
    CharacterDetailPage.tsx
    UniversePage.tsx
    TimelinePage.tsx
    FavoritesPage.tsx
    FavoriteDetailPage.tsx
    GalleryPage.tsx
    MultimediaPage.tsx
    NewsPage.tsx
    NewsDetailPage.tsx
    CommunityPage.tsx
    GuidePage.tsx
    GuideArticlePage.tsx
    AboutPage.tsx
    NotFoundPage.tsx
  content/
    characters/
    universe/
    timeline/
    favorites/
    gallery/
    multimedia/
    news/
    community/
    guide/
    site/
  i18n/
    locales/
      es/
      en/
      ja/
    LangContext.tsx
    localeConfig.ts
  lib/
    search/
    filters/
    spoilers/
    content/
    seo/
    accessibility/
  styles/
    tokens.css
    components.css
  types/
    content.ts
    metadata.ts
public/
  images/
  fonts/
  icons/
  robots.txt
  sitemap.xml
docs/
  PLAN_TECNICO_REM_RAM_FANMADE.md
```

Esta estructura es una propuesta objetivo, no una instrucción para mover archivos indiscriminadamente. Durante la implementación se mapearán los archivos existentes y se migrarán por módulos para evitar romper imports y estilos.

### Esquema común de contenido

Cada registro tendrá, según corresponda:

- `id` estable y `slug` único.
- `type` y `category`.
- `title`, `summary` y contenido.
- `locale` o referencias a traducciones.
- `characters`, `arcs`, `adaptations` y etiquetas.
- `spoilerLevel` y `spoilerScope`.
- `sources[]` con nombre, URL, tipo y fecha de consulta cuando aplique.
- `media[]` con ruta, texto alternativo, autor/titular, licencia/autorización y créditos.
- `publishedAt`, `updatedAt` y estado editorial cuando corresponda.

No todos los campos aplican a todas las entidades. Se crearán tipos TypeScript específicos para personajes, eventos, favoritos, noticias y medios, compartiendo solo los campos comunes.

### Reglas de calidad de datos

- Validar slugs únicos y referencias entre registros.
- No inventar datos canónicos ni completar lagunas con suposiciones.
- Guardar las fuentes junto al contenido que respaldan.
- Marcar contenido pendiente como borrador y no publicarlo.
- Evitar fechas exactas si la fuente no las respalda.
- Mantener una distinción explícita entre canon, adaptación, interpretación y opinión.
- Las traducciones no disponibles no deben mostrarse como páginas vacías: usar fallback controlado o no publicar esa variante.

---

## 6. Funcionalidades transversales

### 6.1 Búsqueda global

- Buscar títulos, nombres, resúmenes, etiquetas y texto indexado de contenido publicado.
- Agrupar resultados por sección.
- Resaltar coincidencias de forma accesible.
- Permitir navegación por teclado, limpiar búsqueda y mostrar estados sin resultados.
- Excluir borradores y contenido marcado como no publicable.
- La búsqueda será local sobre el índice generado a partir del contenido estático; no requiere API ni base de datos.

### 6.2 Sistema de spoilers

- Niveles configurables: sin spoilers, spoiler leve y spoiler importante, con alcance por temporada/arco/adaptación.
- Aviso previo y acción explícita para revelar contenido.
- No incluir spoilers en títulos, descripciones SEO, tarjetas o texto alternativo que aparezca antes de revelar el contenido.
- Los filtros deben permitir ocultar contenido por encima del nivel seleccionado.
- La preferencia del visitante puede mantenerse localmente sin crear perfiles ni seguimiento.
- El modo de spoilers debe funcionar con teclado y lector de pantalla.

### 6.3 Filtros y etiquetas

- Filtros por personaje, temporada/arco, adaptación, categoría, tipo de recurso y procedencia.
- Combinación de filtros, botón para limpiar y contador de resultados.
- Estado vacío claro.
- Filtros reflejados en query parameters cuando sea útil para compartir enlaces.
- No ofrecer filtros que no tengan datos reales.

### 6.4 Fuentes y referencias

- Cada afirmación factual relevante debe tener fuente identificable.
- Etiquetar el origen: anime, novela ligera, manga, material oficial o fuente externa.
- Identificar la adaptación concreta y el alcance de spoilers.
- Enlaces externos seguros, con indicación de que se abandona el sitio.
- Las teorías y opiniones deben rotularse como tales.

### 6.5 Idiomas

- Español como idioma predeterminado y ruta raíz.
- Preparar inglés y japonés con diccionarios y contenido localizado.
- Propuesta de rutas localizadas: `/` para español, `/en/...` para inglés y `/ja/...` para japonés.
- No mostrar un idioma como completo hasta que la navegación y el contenido de las rutas publicadas estén traducidos.
- Selector accesible, persistencia local de preferencia y enlaces hreflang/canonical correctos.
- No traducir nombres propios ni términos oficiales sin criterio editorial.

---

## 7. Diseño técnico de navegación y componentes

- Mantener navegación accesible con enlaces reales y rutas directas.
- Corregir el enrutador actual para cubrir rutas desconocidas, parámetros, query strings, hash, retroceso/avance y recarga directa.
- Cada ruta debe poder abrirse directamente desde una URL.
- La navegación móvil debe cerrarse tras seleccionar una ruta y mantener foco/teclado correctamente.
- Mantener carga diferida de páginas si reduce el coste inicial.
- Añadir componentes reutilizables: `PageShell`, `PageHeader`, `ContentCard`, `CharacterCard`, `MediaViewer`, `SearchDialog`, `FilterBar`, `SpoilerGate`, `SourceList`, `EmptyState`, `ErrorState` y `Breadcrumbs`.
- Los componentes no deben duplicar reglas de negocio ni contener listas canónicas dispersas.
- Mantener los datos fuera de la presentación.

---

## 8. Accesibilidad, rendimiento y calidad

### Accesibilidad

Objetivo: WCAG 2.2 nivel AA.

- HTML semántico y jerarquía correcta de encabezados.
- Contraste AA para texto, controles y estados.
- Foco visible y orden lógico.
- Operación completa por teclado.
- Etiquetas y nombres accesibles para controles.
- Texto alternativo contextual; imágenes decorativas con alt vacío.
- Diálogos/visores con gestión de foco y cierre accesible.
- No depender solo del color para transmitir información.
- Respetar movimiento reducido.
- Pruebas manuales y automatizadas de accesibilidad.

### Rendimiento

- Imágenes en AVIF/WebP cuando proceda, tamaños responsivos y dimensiones explícitas.
- Lazy loading fuera del primer viewport.
- No cargar galerías completas en el inicio.
- Evitar vídeos de fondo por defecto; preferir imágenes estáticas y reproducción bajo interacción.
- Dividir código por rutas.
- Evitar dependencias redundantes.
- Objetivo de referencia: Lighthouse 90+ en rendimiento, accesibilidad, buenas prácticas y SEO en móvil/desktop, sujeto a medición real y sin prometer puntuaciones antes de probar.

### Calidad de código

- TypeScript estricto y tipos de contenido centralizados.
- ESLint sin errores.
- Build y typecheck correctos.
- Pruebas unitarias para búsqueda, filtros, spoilers, normalización de rutas y validación de contenido.
- Pruebas de integración para navegación y componentes críticos.
- Pruebas E2E de rutas principales, recarga directa, móvil, búsqueda y spoilers.
- No dejar botones sin acción ni enlaces con destinos ficticios.
- No inventar resultados de pruebas.

---

## 9. SEO, privacidad y derechos

### SEO

- Título y descripción únicos por página.
- Canonical y Open Graph propios.
- Sitemap con rutas publicadas únicamente.
- robots.txt.
- Datos estructurados solo cuando correspondan y sean verificables.
- URLs legibles y enlaces internos.
- Prerenderizado comprobado de rutas para que los buscadores reciban contenido y metadatos específicos.
- Hreflang para idiomas realmente disponibles.
- Página 404 con estado HTTP correcto cuando la infraestructura lo permita.

### Privacidad

- No cuentas, formularios, analítica ni seguimiento por defecto.
- No introducir cookies de marketing.
- Preferencias locales solo para idioma y configuración de spoilers.
- Embeds de terceros cargados bajo interacción o sustituidos por enlaces externos.
- Si se añade analítica o servicios que utilicen cookies/trackers, revisar consentimiento y actualizar la política antes de activarlos.
- Publicar una política de privacidad que describa únicamente lo que el sitio realmente procesa.

### Derechos de autor

- El sitio será un proyecto fanmade no oficial y no afiliado con los titulares de Re:Zero.
- El aviso de no afiliación no sustituye permisos de uso.
- Usar material propio, autorizado, licenciado o cuyo uso esté legalmente permitido tras revisión.
- Registrar autoría, titular, fuente, licencia/permiso y atribución de cada recurso.
- No reutilizar automáticamente las imágenes y el vídeo heredados del portafolio.
- Incluir un canal de contacto para solicitudes de atribución, corrección o retirada.
- No publicar fanarts de terceros sin permiso del autor.

---

## 10. Despliegue y operación

- Mantener el repositorio y el historial de Git como fuente de verdad.
- Trabajar exclusivamente en `feat/rem-ram-fanmade-rebuild` durante la reconstrucción.
- No modificar `main`, no fusionar PR, no cambiar protecciones ni conectar el dominio de producción sin autorización expresa.
- Confirmar la configuración actual de Cloudflare antes de elegir el destino final.
- Preferir el servicio Cloudflare ya asociado al proyecto si es compatible; no crear Workers, Pages, D1, R2 ni recursos de pago sin autorización.
- Si el despliegue usa Cloudflare Pages/Workers Static Assets, documentar el fallback SPA o el mapa de rutas generado y validar recarga directa.
- No depender de GitHub Actions como fuente de validación. La compilación y el despliegue se validarán con el entorno real de Cloudflare cuando se autorice.
- Mantener secretos fuera del repositorio.
- Documentar comandos, variables públicas, configuración de build, rutas y procedimiento de despliegue.

---

## 11. Plan de implementación por fases

### Fase 0 — Auditoría y preparación
- Confirmar HEAD y árbol de la rama.
- Revisar todos los componentes, rutas, estilos, dependencias, assets y configuración de despliegue.
- Identificar imports de Supabase y cualquier integración innecesaria.
- Crear inventario de componentes reutilizables, adaptables y retirables.
- Probar solución de prerenderizado y recarga directa de rutas.
- Entregable: informe de auditoría, decisiones técnicas y mapa de migración.

### Fase 1 — Fundaciones de identidad y arquitectura
- Sustituir marca, metadatos, favicon y textos del portafolio.
- Adaptar tokens de color y tipografía a Rem/Ram.
- Retirar referencias a INOCHI, Homura, Discord y contenido personal del sitio público.
- Adaptar Navbar, Footer, fondo/ambiente, layout, error boundary y navegación.
- Definir rutas, página 404 y componentes compartidos.
- Entregable: shell funcional con navegación pública y diseño base.

### Fase 2 — Contenido y páginas principales
- Implementar Inicio, Personajes, Universo y Cronología.
- Definir tipos y repositorio de contenido.
- Incorporar fuentes y etiquetas de spoilers.
- Crear fichas y vistas de detalle.
- Entregable: cuatro secciones navegables con datos estructurados y fuentes.

### Fase 3 — Colecciones y contenidos editoriales
- Implementar Favoritos, Galería, Multimedia, Noticias y Comunidad.
- Crear filtros, visor y atribución de medios.
- Aplicar políticas de publicación y permisos de material.
- Entregable: colecciones y secciones editoriales completas, sin contenido ficticio.

### Fase 4 — Guía, Acerca y funcionalidades globales
- Implementar Guía y Acerca.
- Búsqueda global.
- Sistema de spoilers.
- Filtros y etiquetas compartidos.
- Selector y arquitectura de idiomas.
- Fuentes y referencias visibles.
- Entregable: las once secciones y funcionalidades transversales integradas.

### Fase 5 — Calidad, SEO y accesibilidad
- Prerenderizado/SEO por ruta.
- Metadatos, sitemap, robots y hreflang.
- Accesibilidad WCAG 2.2 AA.
- Optimización de imágenes, fuentes, carga y bundles.
- Pruebas unitarias, integración, E2E y revisión responsive.
- Entregable: informe de pruebas con resultados observados y lista de pendientes.

### Fase 6 — Validación de despliegue
- Revisar configuración real de Cloudflare.
- Ejecutar build y validación en entorno de prueba autorizado.
- Verificar rutas directas, recargas, 404, assets, metadatos y rendimiento del sitio desplegado.
- No conectar rem-ram.me ni publicar en producción sin autorización explícita.
- Entregable: evidencia de despliegue de prueba y checklist de producción.

---

## 12. Criterios de aceptación final

El proyecto no se declarará terminado hasta cumplir todos estos puntos:

1. Las once secciones existen, tienen contenido real y se puede navegar entre ellas.
2. Todas las rutas admiten acceso directo, recarga y navegación atrás/adelante.
3. No queda contenido personal del antiguo portafolio ni recursos de Homura activos.
4. No hay rutas vacías, enlaces rotos, botones inertes ni datos inventados.
5. Búsqueda, filtros y spoilers funcionan y son accesibles.
6. Las fuentes y procedencias están registradas en contenido factual y recursos visuales.
7. Español funciona como idioma predeterminado; inglés/japonés solo se publican cuando estén traducidos.
8. Cada ruta pública tiene metadatos SEO específicos y HTML inicial indexable.
9. El diseño es responsive y cumple la revisión WCAG 2.2 AA.
10. No existe portal, dashboard, registro, login, perfiles, foro ni backend social.
11. No se publican recursos sin procedencia y autorización/licencia documentada.
12. Build, typecheck, lint y pruebas acordadas pasan con evidencia real.
13. La validación del despliegue se hace en Cloudflare, no basándose en GitHub Actions.
14. `main` permanece intacta y no se realiza despliegue de producción sin autorización.

---

## 13. Instrucciones para Replit Agent

Actúa como arquitecto de software, desarrollador frontend React/TypeScript, diseñador UI/UX, especialista en accesibilidad, SEO y QA.

Tu tarea es transformar el repositorio existente de portafolio en **Rem & Ram FanMade** siguiendo este documento y trabajando sobre la rama `feat/rem-ram-fanmade-rebuild`.

Reglas obligatorias:

1. Primero audita el repositorio real y contrasta cada punto de este plan con los archivos existentes.
2. No crees un proyecto nuevo ni migres a Astro sin presentar antes una justificación técnica y pedir autorización.
3. Reutiliza la identidad visual y componentes útiles del portafolio, pero elimina todo el contenido personal y los recursos de Homura.
4. Implementa solo la web pública de once secciones. No agregues portal, dashboard, autenticación, usuarios, base de datos ni backend social.
5. Mantén el contenido en archivos versionados del repositorio.
6. No inventes datos canónicos, noticias, fuentes, estadísticas, fechas, permisos ni créditos.
7. No uses imágenes o fanarts de terceros sin autorización/licencia y procedencia verificable.
8. No dejes botones sin funcionalidad ni páginas vacías presentadas como terminadas.
9. Antes de cada fase, explica el alcance y los archivos que prevés tocar; después, informa los cambios reales, pruebas ejecutadas y pendientes.
10. No modifiques `main`, no fusiones pull requests, no conectes el dominio de producción y no crees recursos externos/de pago sin autorización.
11. No uses GitHub Actions como prueba de que el proyecto compila. Ejecuta las validaciones disponibles y, para despliegue, comprueba los resultados reales de Cloudflare cuando esté autorizado.
12. Si detectas que una decisión de este documento no encaja con el código real, detente en ese punto, explica el conflicto y propone una alternativa sin realizar cambios destructivos.

**Primera tarea:** completar la Fase 0. Entrega el inventario técnico y el plan de migración por archivos antes de comenzar a modificar las páginas.
