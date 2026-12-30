# Auditoría técnica — Fase 0 de Rem & Ram FanMade

**Fecha de revisión:** 30 de diciembre de 2026  
**Repositorio:** `InochiNoYume/InochiNoAijo-portafolio`  
**Rama auditada:** `feat/rem-ram-fanmade-rebuild`  
**HEAD revisado:** `0ea8e229adf5ea6d0ce374bad8d9787731153f90`  
**HEAD de `main` observado:** `9508abbf7f155ffb1a8df2842f47e396b677fb5e`  
**Alcance:** inventario de archivos, revisión de arquitectura, componentes, dependencias, internacionalización, recursos, SEO, accesibilidad y preparación de despliegue.

> Esta auditoría es una revisión estática del repositorio remoto. No certifica build, lint, typecheck, pruebas ni despliegue.

---

## 1. Resumen ejecutivo

El repositorio es una base aprovechable para reconstruir Rem & Ram FanMade. Tiene una identidad visual consistente, componentes reutilizables, estilos globales, tipografías, carga diferida de páginas, manejo básico de errores y una interfaz bilingüe.

La estructura actual, sin embargo, sigue siendo un portafolio personal. No debe convertirse en el nuevo sitio mediante un simple cambio de textos. Es necesario reemplazar la arquitectura de navegación, los contenidos, la identidad semántica, los metadatos y los recursos audiovisuales, conservando los fundamentos visuales que sí aportan valor.

### Decisiones técnicas

1. Conservar React 18, TypeScript 5, Vite 7 y Tailwind CSS 3.
2. Mantener la dirección visual y los componentes útiles del portafolio INOCHI, adaptando la paleta y el lenguaje visual a Rem y Ram.
3. Sustituir el router artesanal por una solución de rutas explícita y probada para rutas estáticas y dinámicas. Se evaluará React Router como opción preferente, evitando seguir ampliando el interceptor global de enlaces.
4. Resolver el prerenderizado/HTML inicial por ruta mediante una prueba de concepto compatible con Vite 7 y React 18 antes de decidir plugin o estrategia definitiva.
5. Mantener el contenido en archivos versionados; no introducir base de datos, CMS ni backend.
6. Retirar Supabase si la comprobación final de imports y configuración confirma que no se utiliza.
7. Retirar del sitio los recursos heredados de Homura y la imagen de perfil del portafolio; no reutilizarlos para Rem/Ram.
8. No desplegar ni conectar el dominio durante la Fase 0.

---

## 2. Estado del repositorio y límites de la revisión

### Árbol

El árbol recursivo de la rama devolvió 62 entradas y no indicó truncamiento. Se identificaron:

- Configuración raíz: `package.json`, `package-lock.json`, Vite, TypeScript, Tailwind, PostCSS, ESLint y Git ignore.
- Documentación: `README.md` y `docs/PLAN_TECNICO_REM_RAM_FANMADE.md`.
- Código: `src/App.tsx`, componentes, páginas, router, i18n, estilos y punto de entrada.
- Recursos: una imagen JPEG y un vídeo MP4, además de archivos LEEME.
- Automatización existente: Dependabot y un workflow de calidad de GitHub Actions.

No aparecen en el árbol revisado:
- `wrangler.toml` o `wrangler.jsonc`.
- `_redirects`, `_routes.json` ni configuración equivalente de Cloudflare.
- Directorio `functions/` de Cloudflare Pages.
- Directorio `functions/` o `workers/` de backend.
- `robots.txt` ni `sitemap.xml`.
- Suite de pruebas o configuración de runner de tests.
- Archivos `.env` o ejemplos de variables de entorno.

La ausencia en el repositorio no demuestra que no exista configuración en el panel de Cloudflare. Ese estado debe revisarse con acceso a la cuenta antes de desplegar.

### Ramas

- La rama de trabajo contiene el commit de documentación `0ea8e229...`.
- El HEAD observado de `main` es `9508abbf...`.
- No se han editado archivos de aplicación ni se ha realizado despliegue durante esta auditoría.
- La consulta del endpoint de protección de rama devolvió 403 por permisos de la integración; por tanto, esta revisión no vuelve a certificar desde ese endpoint la configuración de protección. Se mantiene la regla operativa de no tocar `main`.

---

## 3. Inventario técnico

| Área | Estado observado | Tratamiento |
|---|---|---|
| React | React/React DOM 18.3 | Conservar |
| TypeScript | 5.x, modo strict activado | Conservar y ampliar tipos |
| Vite | 7.x | Conservar |
| Tailwind | 3.4.x | Conservar y adaptar tokens |
| Iconos | Lucide React | Conservar |
| Router | Implementación propia en App.tsx | Reemplazar/refactorizar |
| Carga de páginas | React.lazy + Suspense | Conservar por ruta |
| Idiomas | Español e inglés | Extender a japonés |
| Contenido | JSX y traducciones acoplados a UI | Separar en módulos de contenido |
| SEO | Metadatos generales en index.html y cambio de title | Rediseñar por ruta |
| Backend | No se observa uso en los módulos revisados | No añadir backend |
| Tests | No se observa runner ni suite | Incorporar pruebas en fases posteriores |
| Cloudflare | Sin configuración versionada en el árbol | Inspección de cuenta pendiente |

### Dependencias

`package.json` declara:
- `react`, `react-dom`.
- `lucide-react`.
- `@supabase/supabase-js`.
- Vite, TypeScript, Tailwind, ESLint y plugins asociados.

Scripts disponibles:
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run preview`
- `npm run typecheck`

**Supabase:** no se observó importación de cliente ni uso de API de Supabase en los módulos de aplicación inspeccionados. La dependencia está declarada directamente, aunque el alcance aprobado no necesita backend. Antes de eliminarla durante la Fase 1, hacer una búsqueda completa de `@supabase`, `createClient`, `SUPABASE_` y referencias asociadas en todos los archivos y lockfile. Si no existe uso, quitar dependencia y actualizar `package-lock.json`.

**Pruebas:** no hay scripts `test` o `test:e2e` en el package.json revisado. La estrategia de pruebas se debe incorporar de forma deliberada, sin añadir varias herramientas redundantes.

---

## 4. Hallazgos de arquitectura y navegación

### 4.1 Router actual — prioridad alta

`src/App.tsx` mantiene un objeto de rutas estáticas y un listener global de clics que intercepta enlaces internos.

Limitaciones observadas:
- El mapa solo cubre las rutas del portafolio.
- No existe resolución de parámetros como `:slug`.
- El handler construye la navegación con `url.pathname`, por lo que no conserva query string ni hash al cambiar de ruta.
- La lógica de navegación está mezclada con idioma, estado offline, títulos, errores, layout y pie.
- La navegación atrás/adelante actualiza el path, pero no se observa una política centralizada de restauración de scroll/foco.
- Los enlaces a rutas nuevas no pueden resolverse hasta ampliar manualmente el mapa.
- Las rutas legales se gestionan con condiciones separadas.

**Recomendación:** adoptar un router explícito (evaluar React Router compatible con React 18) con configuración central de rutas, layouts, rutas de detalle y página 404. Eliminar el interceptor global de enlaces una vez migrados los enlaces internos a navegación declarativa. Probar query params, hash, recarga directa, historial y enlaces externos.

### 4.2 Acceso directo y hosting

El sitio es una SPA servida desde Vite. No hay configuración de hosting versionada para el fallback de rutas. La recarga directa de rutas profundas dependerá de la configuración de Cloudflare.

**Recomendación:** definir fallback/rewrite en el destino de prueba y comprobar que:
- Las rutas válidas cargan su página.
- Los recursos inexistentes no devuelven HTML de la app como si fueran imágenes.
- La ruta 404 tiene respuesta y contenido adecuados.
- Los parámetros de búsqueda y filtros se conservan.
- No se rompen los assets con rutas profundas.

### 4.3 Prerenderizado y SEO — prioridad alta

`index.html` contiene título, descripción, autor, Open Graph, Twitter card y favicon del portafolio. `App.tsx` actualiza el título, pero no se observa un sistema de metadatos por ruta para descripción, canonical, Open Graph o hreflang.

No se observa prerenderizado ni generación de HTML por página.

**Recomendación:** crear una prueba de concepto de prerenderizado estático para las rutas públicas con el router elegido. Verificar el HTML generado por cada ruta y el soporte de rutas dinámicas. Seleccionar una estrategia compatible con Vite 7 y React 18 a partir de esa prueba. No asumir que cambiar document.title en cliente resuelve SEO. No migrar a Astro sin una justificación técnica demostrada y autorización.

---

## 5. Componentes y reutilización

| Archivo actual | Diagnóstico | Acción propuesta |
|---|---|---|
| `src/components/Navbar.tsx` | Navegación del portafolio, ocho destinos, menú móvil y selector de idioma | Adaptar a 11 secciones, búsqueda y rutas activas; revisar foco y teclado |
| `src/components/Footer.tsx` | Pie reutilizable, pero marca y textos personales | Rehacer con créditos, aviso fanmade, derechos, privacidad y navegación |
| `src/components/Hero.tsx` | Hero INOCHI con avatar, CTAs y consola | Rediseñar para Rem y Ram conservando composición y jerarquía |
| `src/components/VideoBackground.tsx` | Carga automática de vídeo Homura y póster personal | Retirar del shell; crear ambiente estático optimizado, sin autoplay |
| `src/components/PageFrame.tsx` | Wrapper de página con volver al inicio | Evolucionar a PageShell/PageHeader, breadcrumbs y metadatos |
| `src/components/SectionHeading.tsx` | Encabezado de sección reutilizable | Conservar y adaptar colores/estados |
| `src/components/BackToTop.tsx` | Control de volver arriba | Conservar si las pruebas de accesibilidad pasan |
| `src/components/ErrorPage.tsx` | 403/404/500/503 con referencias INOCHI y CTA a proyectos | Adaptar a marca fanmade y ruta 404 |
| `src/components/LegalPage.tsx` | Términos y privacidad del portafolio | Reescribir según el tratamiento real de datos y derechos del fan site |
| `src/components/Avatar.tsx` | Imagen de perfil personal | Retirar; sustituir por componente de retrato de personaje solo con medios autorizados |
| `src/components/About.tsx` | Biografía e intereses personales | Sustituir por contenido de Acerca de o retirarlo |
| `src/components/Stack.tsx` | Áreas de Discord | Retirar/reutilizar patrones visuales |
| `src/components/Status.tsx` | Estado de aprendizaje personal | Retirar/reutilizar patrones visuales |
| `src/components/Hours.tsx` | Horarios personales | Retirar |
| `src/components/Contact.tsx` | Canales personales directos | Sustituir por contacto del proyecto; revisar y eliminar destinos personales heredados |
| `src/pages/HomePage.tsx` | Inicio del portafolio y bloque de Homura | Reconstruir como portada fanmade |
| `src/pages/AboutPage.tsx` | Wrapper de About | Convertir en Acerca de |
| `src/pages/StackPage.tsx` | Wrapper de Stack | Retirar |
| `src/pages/ProjectsPage.tsx` | Presenta el propio portafolio como proyecto | Sustituir por sección Galería/colecciones o retirar |
| `src/pages/JourneyPage.tsx` | Trayectoria personal | Sustituir por Cronología |
| `src/pages/StatusPage.tsx` | Estado personal | Retirar |
| `src/pages/HoursPage.tsx` | Horarios personales | Retirar |
| `src/pages/ContactPage.tsx` | Contacto personal | Reemplazar por contacto editorial del proyecto |
| `src/pages/LegalRoutePage.tsx` | Wrapper legal | Adaptar a derechos/privacidad |
| `src/i18n/LangContext.tsx` | Contexto simple es/en con cookie | Ampliar locale es/en/ja y alinear con rutas localizadas |
| `src/i18n/LanguageToggle.tsx` | Selector es/en | Ampliar cuando cada idioma esté realmente traducido |
| `src/i18n/translations.ts` | Gran bloque de textos personales es/en | Reemplazar por diccionarios modulares es/en/ja |
| `src/index.css` | Sistema visual INOCHI, fondo oscuro, superficies, motion y utilidades | Conservar estructura; adaptar tokens y revisar contraste |
| `tailwind.config.js` | Tokens night/arcane/silver/steel | Redefinir acentos Rem/Ram y mantener neutros |
| `src/router/useNavigate.ts` | Helper de history API | Retirar si se adopta router; no duplicar navegación |
| `src/main.tsx` | Punto de entrada simple | Conservar, adaptar proveedores |
| `vite.config.ts` | Alias y plugin React | Conservar; incorporar solo la solución SEO validada |
| `tsconfig*.json` | Alias y strict en app | Conservar y endurecer según migración |
| `eslint.config.js` | ESLint 9 + TS/React hooks | Conservar y ampliar reglas |
| `package.json` / `package-lock.json` | Dependencias y scripts de portafolio | Retirar dependencias sin uso y agregar solo lo necesario |
| `index.html` | Metadatos, iconos y marca INOCHI | Reescribir para Rem & Ram FanMade |
| `README.md` | Documentación del portafolio y Cloudflare Pages | Reemplazar por documentación del fan site |
| `.github/workflows/quality.yml` | Workflow lint/typecheck/build en GitHub Actions | No usar como validación del proyecto según la decisión del propietario |
| `.github/dependabot.yml` | Actualizaciones semanales | Puede conservarse; no es parte de la validación |
| `.gitignore` | Ignora node_modules, dist y archivos env | Conservar y revisar |
| `public/images/images_(1).jpeg` | Avatar/póster del portafolio; procedencia no verificada aquí | No reutilizar; retirar cuando se haga el cambio de assets |
| `public/videos/homura.mp4` | Vídeo de Homura de aproximadamente 2.36 MB según tamaño del árbol | Retirar del producto Rem/Ram |
| `public/images/LEEME.txt`, `public/videos/LEEME.txt` | Instrucciones de assets del portafolio | Eliminar/reemplazar por guía de medios y licencias |

La tabla indica la acción prevista, no cambios ya ejecutados.

---

## 6. Internacionalización y persistencia

El contexto actual define `Lang = 'es' | 'en'`. La selección se conserva con una cookie propia `inochi-language` de un año. Los diccionarios están agrupados en un único archivo `translations.ts`.

Cambios necesarios:
- Definir `es`, `en` y `ja` como locales admitidos.
- Español en raíz; rutas localizadas para idiomas secundarios, por ejemplo `/en/...` y `/ja/...`.
- Diccionarios separados por dominio/sección para evitar un único archivo inmanejable.
- Publicar idioma secundario solo cuando su contenido esté completo.
- Canonical y hreflang por traducción realmente disponible.
- Resolver fallback sin servir rutas vacías.
- Preferencia local de idioma sin necesidad de cookie; preferir almacenamiento local o la URL como fuente de verdad y documentar el comportamiento.

---

## 7. Identidad visual y medios

### Elementos reutilizables

- Tipografías cargadas actualmente desde Google Fonts: Space Grotesk, Outfit e IBM Plex Mono.
- Sistema de fondos grafito/oscuros y superficies translúcidas.
- Componentes glass, jerarquías de encabezados, líneas de sección y animaciones discretas.
- Focus-visible, skip link y soporte CSS para `prefers-reduced-motion`.

### Elementos a adaptar

- Los acentos morados deben dejar de dominar y pasar a un sistema controlado con azul Rem, rosa/coral Ram y neutros grafito.
- Conservar la composición y personalidad INOCHI, no su identidad personal ni los elementos específicos de Homura.
- Revisar los overrides CSS acumulados y unificar tokens duplicados durante la migración, sin hacer un rediseño indiscriminado.
- Revisar contraste real de texto pequeño, botones, estados y superficies; no declarar WCAG AA solo por existir focus-visible.

### Medios

- `VideoBackground.tsx` usa `/videos/homura.mp4`, con reproducción automática y preload condicionado a movimiento permitido.
- La imagen `/images/images_(1).jpeg` funciona como avatar y póster.
- Los archivos LEEME los describen como avatar y vídeo de Homura.
- No se dispone en este análisis de prueba de licencia/autorización para reutilizarlos en el nuevo sitio.

Acción: quitar el vídeo de la carga inicial, retirar esos recursos del producto nuevo y crear un registro de procedencia/licencia para cada imagen o vídeo futuro. Preferir imágenes estáticas optimizadas; no usar autoplay de fondo.

---

## 8. Accesibilidad y experiencia

### Aspectos positivos observados

- Skip link en `index.html`.
- Foco visible global en CSS.
- Navegación con `aria-label`, `aria-expanded` y `aria-controls`.
- Botones con nombres accesibles en varios controles.
- Respeto por `prefers-reduced-motion`.
- Estructura de encabezados y landmarks en páginas inspeccionadas.

### Pendientes de verificación

- Contraste WCAG 2.2 AA de todos los tokens y estados.
- Gestión del foco al abrir/cerrar el menú móvil y selector de idioma.
- Cierre del menú móvil con Escape y restauración de foco.
- Semántica y accesibilidad del buscador, filtros, modal/visor de galería y controles de spoiler.
- Alt text, captions y transcripciones para medios.
- Pruebas con teclado y lector de pantalla.
- Zoom y reflow a 320 CSS px.
- Tamaño mínimo de objetivos interactivos conforme a WCAG 2.2.
- Comportamiento sin animaciones y sin JavaScript cuando corresponda.

No se ha realizado una auditoría automatizada ni manual completa WCAG en navegador; el objetivo AA sigue pendiente de pruebas.

---

## 9. Privacidad, SEO y derechos

### Privacidad

El sitio actual declara una cookie de preferencia de idioma y no declara analítica propia en el texto de privacidad. La nueva web no necesita cuentas, formularios, analítica ni trackers. Debe evitar añadirlos por defecto. Los embeds de terceros deberán cargarse bajo interacción o reemplazarse por enlaces.

La política de privacidad del portafolio no se puede reutilizar literalmente: deberá describir el comportamiento real de Rem & Ram FanMade.

### SEO

Pendiente implementar:
- Metadatos únicos por ruta.
- Canonical y Open Graph.
- Sitemap y robots.txt.
- hreflang para idiomas publicados.
- Prerenderizado o HTML inicial específico por ruta.
- 404 con respuesta adecuada en hosting.
- Datos estructurados únicamente cuando sean verificables.

### Derechos

- El repositorio actual no declara una licencia de código abierto en README.
- Los recursos existentes tienen procedencia que debe verificarse.
- El fan site debe declararse no oficial y no afiliado, sin presentar el aviso como sustituto de permisos.
- No publicar fanarts ni material promocional sin comprobar derechos, permiso/licencia y atribución.
- Las fuentes de información canónica y los créditos de medios deben registrarse junto a cada entrada.

---

## 10. Cloudflare y despliegue

En el árbol no hay configuración explícita de Wrangler ni de Cloudflare Pages. El README heredado describe un build Vite a `dist` y rama de producción `main`, pero ese README es documentación del portafolio y no constituye evidencia suficiente del estado actual de la cuenta Cloudflare.

Pendiente antes del despliegue:
1. Identificar el proyecto Cloudflare asociado al repositorio.
2. Confirmar si usa Pages o Workers Static Assets.
3. Confirmar comando de build, directorio de salida, rama y variables.
4. Confirmar el fallback SPA/404.
5. Verificar compatibilidad con prerenderizado y rutas de idiomas.
6. Realizar despliegue de prueba solo con autorización.
7. Probar la URL desplegada y revisar logs reales de Cloudflare.
8. No conectar `rem-ram.me` ni cambiar producción sin autorización explícita.

El workflow `.github/workflows/quality.yml` ejecuta lint, typecheck y build en GitHub Actions para push/PR hacia `main`. Por decisión del propietario, no se usará como evidencia de validación. La calidad deberá comprobarse en el entorno de desarrollo y el despliegue en Cloudflare cuando corresponda.

---

## 11. Verificación de entorno y pruebas

En el entorno de herramientas disponible se comprobó:
- Node.js `v22.16.0`.
- npm `10.9.2`.
- No hay carpeta `node_modules` disponible.
- La clonación directa desde GitHub falló porque el entorno no pudo resolver `github.com` (sin conectividad DNS).

Por ello, en esta Fase 0 **no se ejecutaron**:
- `npm ci`
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- pruebas unitarias, integración o E2E
- despliegue o validación en Cloudflare

No se afirma que el proyecto compile correctamente ni que el despliegue esté probado. Los comandos están declarados en package.json, pero su resultado debe verificarse en un entorno con acceso al repositorio y dependencias.

---

## 12. Mapa de migración recomendado

### Fase 1 — Shell, marca y router

Orden sugerido:
1. `package.json` / `package-lock.json`: auditoría final y limpieza de dependencias sin uso.
2. `index.html`: marca, descripción, iconos, metadatos base y fuentes.
3. `tailwind.config.js` y `src/index.css`: tokens Rem/Ram y sistema visual.
4. `src/App.tsx` + `src/router/*`: router explícito, layouts y metadatos por ruta.
5. `src/components/Navbar.tsx`, `Footer.tsx`, `PageFrame.tsx`, `ErrorPage.tsx`, `BackToTop.tsx`: shell público.
6. `src/components/VideoBackground.tsx` y `Avatar.tsx`: retirar/reemplazar recursos heredados.
7. `src/i18n/*`: locales y rutas.
8. `public/images/*`, `public/videos/*`: retirar assets heredados cuando existan reemplazos autorizados.
9. `README.md`: documentar la nueva web.
10. Prueba de prerenderizado y navegación directa antes de implementar todas las páginas.

### Fase 2 — Tipos y datos

Crear módulos de tipos, validadores y contenido para personajes, universo, cronología, favoritos, galería, multimedia, noticias, comunidad y guía. Separar datos de componentes. Añadir referencias, créditos, adaptaciones y spoilers en el modelo.

### Fase 3 — Secciones

Implementar las once secciones con páginas de índice y detalle cuando corresponda. No marcar como completa una sección si solo tiene placeholders.

### Fase 4 — Funcionalidades globales

Búsqueda local, filtros, spoilers, selector de idioma y referencias. Pruebas de teclado y estados vacíos/error.

### Fase 5 — Calidad y SEO

Prerenderizado, metadatos, sitemap, robots, hreflang, tests, responsive, accesibilidad, rendimiento y revisión de derechos.

### Fase 6 — Cloudflare

Confirmar configuración real, desplegar en entorno de prueba autorizado y probar rutas directas, 404, assets y metadatos. Producción y dominio quedan sujetos a autorización.

---

## 13. Riesgos y decisiones pendientes

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Router propio insuficiente para rutas dinámicas y filtros | Alto | Router declarativo y pruebas de navegación |
| SPA sin prerenderizado | Alto para SEO | Prueba técnica de prerenderizado por ruta |
| Medios heredados sin autorización documentada | Alto | Retirar y crear inventario de derechos |
| Dependencia Supabase no utilizada | Medio | Buscar imports y configuración antes de retirar |
| Traducciones monolíticas y solo es/en | Medio | Diccionarios modulares y locales publicados gradualmente |
| Cloudflare no documentado en el repositorio | Alto para despliegue | Inspeccionar proyecto y configuración en cuenta |
| No hay tests ni runner configurado | Medio | Incorporar suite mínima por fases |
| CSS con varias capas de overrides | Medio | Consolidar tokens durante la adaptación, con pruebas visuales |

### Decisiones que no bloquean la Fase 1

- Contenido exacto de personajes secundarios y artículos.
- Herramienta final de prerenderizado, que se decide tras la prueba de concepto.
- Idiomas secundarios: preparar infraestructura, pero publicar solo traducciones completas.
- Contacto público definitivo del proyecto.
- Selección de imágenes y vídeos autorizados.

---

## 14. Resultado de la Fase 0

**Auditoría estática e inventario: completados.**  
**Mapa de migración: definido.**  
**Build/typecheck/lint: no ejecutados por limitación de conectividad y ausencia de dependencias.**  
**Cloudflare: pendiente de inspección de cuenta.**  
**Código de aplicación: sin cambios en esta fase.**

La siguiente acción autorizada es comenzar la Fase 1 en `feat/rem-ram-fanmade-rebuild`, siguiendo el orden de migración y validando cada cambio. No tocar `main`, no desplegar producción ni conectar el dominio.
