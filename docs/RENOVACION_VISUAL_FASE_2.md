# Renovación visual — Fase 2

## Dirección de arte
- Base oscura azul petróleo/grafito, acentos azul hielo para Rem y rosa suave para Ram.
- Tipografía: Space Grotesk para titulares, Outfit para lectura e IBM Plex Mono para metadatos.
- Composición industrial/celestial: retícula técnica, líneas finas, índices, sellos, órbitas, superficies translúcidas y luces ambientales.
- Evitar plantilla SaaS/dashboard, cuadrículas monótonas y decoración que compita con el contenido.
- La portada usa una composición abstracta original en CSS mientras se obtienen imágenes autorizadas; no simula ser ilustración oficial.

## Cambios incorporados
- Reescritura de `src/index.css`: retirada de reglas violetas heredadas, selectores del antiguo portafolio y referencia rota a `/images/images_(1).jpeg`.
- Nueva portada con capas ambientales, partículas CSS deterministas, órbitas, composición asimétrica Rem/Ram y tarjetas de navegación con microinteracciones.
- Navegación rediseñada con monograma, barra compacta, enlaces activos y menú móvil.
- Plantilla interior renovada con cabecera editorial, numeración, paneles de contenido y nota editorial.
- Respeto a `prefers-reduced-motion`, responsive y foco visible.
- Conservación de React, Tailwind, Lucide y tipografías heredadas útiles; no se añadieron dependencias.

## Assets
La estructura y las instrucciones están en `public/images/`. Las carpetas no contienen imágenes finales; se deben integrar solo recursos originales o autorizados, con créditos verificables.

## Pendiente
- Integrar retratos/ilustraciones autorizados para Rem y Ram y fondos de las 11 secciones.
- Sustituir placeholders abstractos por assets definitivos una vez aprobada su procedencia.
- Desarrollar contenido real y componentes globales (búsqueda, spoilers, filtros, fuentes).
- Revisar navegación, contraste, teclado y comportamiento en dispositivos reales.
- Ejecutar lint, typecheck y build desde entorno Node/Cloudflare. No usar GitHub Actions como validación.
- No desplegar a producción ni conectar dominio sin autorización.
