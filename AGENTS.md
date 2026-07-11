# Contexto para agentes — punto.dev.solution

## Propósito del proyecto

Este repositorio contiene la landing page corporativa de **punto.dev.solution**. Presenta servicios de desarrollo de software empresarial para plataformas web, móviles y de escritorio, con enfoque en instituciones financieras y entidades gubernamentales.

La interfaz actual aún conserva la marca temporal **P.dev** en textos, metadatos y algunos datos de contacto. Al preparar el sitio para producción, reemplázala de forma consistente por la marca, dominio y datos oficiales de `punto.dev.solution`.

## Stack y comandos

- Next.js 13.5 con App Router, React 18 y TypeScript.
- Tailwind CSS 3 para estilos.
- Lucide React para iconos.
- Radix UI y componentes shadcn-ui disponibles en `components/ui/`.
- Netlify configurado en `netlify.toml`.
- El servidor de desarrollo y producción usa el puerto `4000`.

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

`npm run typecheck` debe ejecutarse después de cambios relevantes de TypeScript. El script `lint` está definido como `next lint`.

## Estructura importante

- `app/page.tsx`: compone la página única y el orden de sus secciones.
- `app/layout.tsx`: metadatos, fuente global y `LanguageProvider`.
- `app/globals.css`: tema visual oscuro, imagen de fondo, animaciones y clases compartidas.
- `components/`: navegación, secciones de la landing, footer y consentimiento de cookies.
- `components/ui/`: biblioteca de componentes reutilizables; no modificar masivamente sin necesidad.
- `constants/translations.ts`: fuente central de todos los textos en inglés y español.
- `context/language-context.tsx`: selección de idioma; persiste la preferencia en `localStorage` bajo `language-preference`.
- `public/company/image-company-in.jpg`: imagen de fondo actual.

## Comportamiento actual y pendientes conocidos

- La web es una landing informativa, no una aplicación con backend.
- El formulario de contacto de `components/contact-section.tsx` no envía datos: actualmente solo evita el envío nativo. Antes de producción, conectar un endpoint, Netlify Forms o un proveedor de correo.
- Los enlaces externos en `navbar.tsx` y `contact-section.tsx` usan `https://www.google.com` como marcador temporal. Sustituirlos por enlaces reales.
- El correo, teléfono y ubicación visibles son datos de ejemplo, aunque la ubicación indica La Paz, Bolivia.
- El aviso de cookies guarda `cookie-consent` en `localStorage`. Sus opciones aceptar/rechazar funcionan; el botón de personalización todavía no tiene comportamiento.
- El contenido de casos de éxito, precios y cronología debe validarse con la información corporativa antes de publicar.
- Los metadatos de `app/layout.tsx` usan `P.dev` y `https://pdev.dev`; actualizarlos junto con la marca.

## Convenciones de trabajo

- Mantener los textos en ambos idiomas dentro de `constants/translations.ts`; no dejar cadenas de interfaz duplicadas dentro de los componentes salvo que sea inevitable.
- Conservar el diseño responsivo y el estilo oscuro existente al añadir o modificar secciones.
- Usar los alias `@/` para importaciones internas cuando corresponda.
- Preferir componentes existentes de `components/ui/` antes de introducir una nueva dependencia de interfaz.
- No añadir secretos al repositorio. El archivo `.env` existe, pero cualquier variable sensible debe documentarse con un ejemplo seguro, por ejemplo `.env.example`.
- Antes de publicar, revisar enlaces, accesibilidad, SEO, datos legales, formulario de contacto y consentimiento de cookies.

## Despliegue

Netlify está configurado para ejecutar `npx next build` con `@netlify/plugin-nextjs`. Verificar el build con `npm run build` antes de desplegar y configurar en Netlify las variables de entorno que se incorporen en el futuro.
