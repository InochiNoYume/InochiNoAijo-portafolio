# InochiNoAijo — Personal Portfolio

[Español](#español) · [English](#english)

---

## Español

Portafolio personal de InochiNoAijo. Un espacio para presentar intereses, aprendizaje y actividad relacionada con Discord, bots, comunidades digitales y tecnología.

### Tecnologías

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- ESLint
- GitHub Actions
- Cloudflare Pages

### Requisitos

- Node.js 22 (la misma versión utilizada por la integración continua).
- npm.

### Instalación y desarrollo

```bash
git clone https://github.com/InochiNoYume/InochiNoAijo-portafolio.git
cd InochiNoAijo-portafolio
npm ci
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir el sitio.

### Comprobaciones

```bash
npm run lint
npm run typecheck
npm run build
```

El resultado de producción se genera en `dist/`. Para previsualizarlo localmente:

```bash
npm run preview
```

### Despliegue en Cloudflare Pages

Configuración del proyecto:

- Framework: Vite
- Comando de compilación: `npm run build`
- Directorio de salida: `dist`
- Rama de producción: `main`

Los cambios enviados a `main` ejecutan el flujo de calidad de GitHub Actions. La publicación en Cloudflare depende de la integración configurada en la cuenta del propietario.

### Idiomas

La interfaz está disponible en español e inglés. La preferencia se conserva mediante una cookie del navegador.

### Contenido audiovisual y recursos de terceros

El vídeo de Homura y cualquier personaje, música, animación o material perteneciente a *Puella Magi Madoka Magica* son propiedad de sus respectivos titulares. Este portafolio no reclama su autoría, licencia ni afiliación. El aviso incluido en el sitio no sustituye una autorización de uso cuando sea necesaria.

Los nombres, marcas y servicios de terceros pertenecen a sus respectivos propietarios.

### Licencia

Este repositorio no declara actualmente una licencia de código abierto. No se debe asumir que el código, los diseños o los recursos pueden reutilizarse o redistribuirse libremente. Los recursos de terceros conservan sus propias condiciones y derechos.

---

## English

Personal portfolio of InochiNoAijo. A space to present interests, learning, and activity related to Discord, bots, digital communities, and technology.

### Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- ESLint
- GitHub Actions
- Cloudflare Pages

### Requirements

- Node.js 22 (the version used by continuous integration).
- npm.

### Install and run locally

```bash
git clone https://github.com/InochiNoYume/InochiNoAijo-portafolio.git
cd InochiNoAijo-portafolio
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

### Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

The production build is generated in `dist/`. Preview it locally with:

```bash
npm run preview
```

### Cloudflare Pages deployment

Project settings:

- Framework: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

Pushes to `main` trigger the GitHub Actions quality workflow. Cloudflare deployment depends on the integration configured in the repository owner's account.

### Languages

The interface is available in Spanish and English. The selected language is persisted using a browser cookie.

### Audiovisual content and third-party assets

The Homura video and any characters, music, animation, or material from *Puella Magi Madoka Magica* belong to their respective rights holders. This portfolio does not claim authorship, a license, or affiliation. The notice included on the website does not replace permission where permission is required.

Third-party names, trademarks, and services remain the property of their respective owners.

### License

This repository does not currently declare an open-source license. Do not assume that its code, designs, or assets may be freely reused or redistributed. Third-party assets remain subject to their own rights and terms.
