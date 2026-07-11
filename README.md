# punto.dev.solution

Landing page corporativa para **punto.dev.solution**, orientada a presentar servicios de desarrollo de software empresarial: aplicaciones web, móviles y de escritorio. El proyecto está construido con Next.js, TypeScript y Tailwind CSS, con una interfaz oscura, responsiva y animada.

> Estado actual: la aplicación funciona como sitio informativo de una sola página. Parte del contenido visible conserva la marca provisional **P.dev** y datos de ejemplo que deberán sustituirse antes de publicar el sitio oficial.

## Características

- Diseño responsivo para escritorio y dispositivos móviles.
- Navegación con desplazamiento suave, menú móvil y menús desplegables.
- Contenido bilingüe en inglés y español; la preferencia se guarda en `localStorage`.
- Secciones de presentación, compatibilidad de plataformas, capacidades, experiencia, planes, soporte, contacto y pie de página.
- Animaciones de entrada y efectos visuales con Tailwind CSS y CSS global.
- Aviso de cookies persistente mediante `localStorage`.
- Componentes base de Radix UI/shadcn-ui disponibles para ampliar la interfaz.
- Configuración preparada para despliegue en Netlify.

## Tecnologías

- [Next.js 13](https://nextjs.org/) con App Router
- React 18 y TypeScript
- Tailwind CSS 3
- Lucide React para iconos
- Radix UI y componentes shadcn-ui
- Netlify con `@netlify/plugin-nextjs`

## Requisitos

- Node.js 18.17 o superior (se recomienda Node.js 20 LTS).
- npm (incluido con Node.js).

## Inicio rápido

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Inicia el entorno de desarrollo:

   ```bash
   npm run dev
   ```

3. Abre [http://localhost:4000](http://localhost:4000) en el navegador.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia Next.js en modo desarrollo en el puerto 4000. |
| `npm run build` | Genera la compilación optimizada para producción. |
| `npm run start` | Inicia la compilación de producción en el puerto 4000. |
| `npm run typecheck` | Verifica los tipos de TypeScript sin generar archivos. |
| `npm run lint` | Ejecuta el linter configurado para Next.js. |

## Estructura del proyecto

```text
app/
  layout.tsx              Configuración global, metadatos y proveedor de idioma
  page.tsx                Composición de la página principal
  globals.css             Estilos globales, animaciones y tema visual
components/
  *-section.tsx           Secciones de la landing page
  navbar.tsx              Navegación de escritorio y móvil
  footer.tsx              Pie de página
  cookie-consent.tsx      Aviso de consentimiento de cookies
  ui/                     Componentes reutilizables basados en shadcn-ui
constants/
  translations.ts         Textos en inglés y español
context/
  language-context.tsx    Estado y persistencia del idioma
public/company/
  image-company-in.jpg    Imagen de fondo del sitio
netlify.toml              Configuración de despliegue en Netlify
```

## Personalización antes del lanzamiento

Para adaptar el sitio a la empresa, actualiza primero estos elementos:

1. **Marca y SEO:** reemplaza `P.dev`, `pdev.dev` y los metadatos de `app/layout.tsx` por `punto.dev.solution` y el dominio definitivo.
2. **Textos:** modifica los contenidos bilingües en `constants/translations.ts`.
3. **Contacto:** sustituye correo, teléfono, ubicación y los enlaces temporales (`https://www.google.com`) presentes en componentes como `navbar.tsx` y `contact-section.tsx`.
4. **Formulario:** el formulario de contacto actualmente evita el envío; conecta una API, un proveedor de correo o un formulario de Netlify para recibir consultas.
5. **Legal y cookies:** enlaza las páginas reales de términos, privacidad y política de cookies; el botón “Personalizar” del aviso todavía no abre preferencias detalladas.
6. **Imagen corporativa:** cambia `public/company/image-company-in.jpg` por una imagen propia o ajusta el fondo en `app/globals.css`.

## Despliegue

El repositorio incluye `netlify.toml` y el plugin de Next.js para Netlify. Para publicar:

1. Sube el repositorio a tu proveedor Git.
2. Importa el proyecto en Netlify.
3. Mantén el comando de build `npx next build` y el plugin `@netlify/plugin-nextjs` definidos en `netlify.toml`.
4. Configura el dominio y las variables de entorno necesarias cuando se integre el formulario u otros servicios externos.

## Verificación

La comprobación de tipos puede ejecutarse con:

```bash
npm run typecheck
```

## Licencia

No se ha definido una licencia todavía. Añade una antes de distribuir o publicar el código como proyecto abierto.
