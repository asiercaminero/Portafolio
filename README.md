# Asier Caminero · Portafolio

Portafolio personal construido con **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Motion** y **Lucide**.
Todo el contenido vive en archivos TypeScript dentro de `src/content/`: la web genera las tarjetas, las páginas de detalle, la trayectoria y el sitemap a partir de ellos.

---

## 1. Instalación

Requisitos: Node.js 20 o superior.

```bash
npm install
```

## 2. Desarrollo

```bash
npm run dev
```

Abre http://localhost:3000.

## 3. Producción

```bash
npm run build      # compila y prerenderiza todas las páginas
npm start          # sirve la versión compilada
```

Comprobaciones:

```bash
npm run typecheck  # TypeScript
npm run lint       # ESLint
```

## 4. Despliegue

### Vercel (recomendado)
1. Sube el proyecto a un repositorio de GitHub.
2. En vercel.com → *Add New Project* → importa el repositorio. Vercel detecta Next.js automáticamente.
3. En *Environment Variables* añade `NEXT_PUBLIC_SITE_URL` con la URL final (por ejemplo `https://tu-dominio.vercel.app`). Se usa para el sitemap, los metadatos y Open Graph.

### Netlify
1. Importa el repositorio en app.netlify.com.
2. Netlify instala automáticamente su adaptador para Next.js. Comando de build: `npm run build`.
3. Añade también la variable `NEXT_PUBLIC_SITE_URL`.

---

## 5. Estructura

```
originales/                 Fotos originales sin tocar (no se publican)
public/
  images/
    projects/<slug>/        Fotos de cada proyecto (WebP optimizado)
    awards/<id>/            Fotos de cada premio
    interests/mountain/     Fotos de montaña
    interests/alpinism/     Fotos de alpinismo
  videos/fpv/<slug>/        Vídeos de vuelo de cada dron
scripts/optimize-images.mjs Conversión de originales a WebP
src/
  app/                      Páginas (rutas en castellano)
  components/               Componentes reutilizables
  content/                  ← TODO EL CONTENIDO
    profile.ts              Datos personales, textos «Sobre mí», idiomas, contacto
    projects/*.ts           Un archivo por proyecto + index.ts
    achievements.ts         Premios y reconocimientos
    education.ts            Formación y experiencia laboral
    skills.ts               Competencias
    timeline.ts             Hitos extra de la trayectoria
    interests.ts            Intereses personales
    types.ts                Tipos de todos los campos
  lib/                      Configuración del sitio y resolución de imágenes
```

---

## 6. Añadir un proyecto nuevo

1. Copia `src/content/projects/esp32-robot.ts` como `src/content/projects/mi-proyecto.ts`.
2. Cambia `slug` (será la URL `/proyectos/mi-proyecto`), título, textos, `date` (formato ISO: `2027`, `2027-03` o `2027-03-15`) y `dateLabel`.
3. Impórtalo en `src/content/projects/index.ts` y añádelo a la lista `all`.
4. Crea la carpeta `public/images/projects/mi-proyecto/` y copia allí sus fotos (ver punto 8).

Eso es todo: aparecerá automáticamente en Proyectos, en la página de inicio (si `featured: true`), en la Trayectoria, y en el sitemap. Su número (01, 02…) se asigna por orden cronológico.

Campos disponibles (todos los opcionales se ocultan si no tienen contenido): `facts`, `cover`, `gallery`, `videos`, `skills`, `technologies`, `contribution`, `sections`, `process`, `challenges`, `learnings`, `awards`, `links`, `related`, `modules`. Consulta `src/content/types.ts`.

`category` admite `innovacion`, `drones` o `robotica`. Para crear una categoría nueva, añádela al tipo `ProjectCategory` en `types.ts` y a `categories` en `projects/index.ts` (y, si quieres, un motivo gráfico en `components/projects/ProjectPlate.tsx`).

## 7. Modificar la información personal

Edita `src/content/profile.ts`: nombre, edad, titular, presentación, párrafos de «Sobre mí», valores e idiomas.

### Contacto y redes
En el mismo archivo, rellena `contact` (`email`, `linkedin`, `github`, `instagram`, `youtube`). En cuanto haya al menos un dato:
- se publica la página `/contacto`,
- aparece en el menú, en el pie y en el sitemap.

Mientras esté todo vacío, no se muestra nada.

## 8. Fotografías y vídeos

### Fotos
1. Copia las fotos originales en `originales/` respetando la misma estructura que `public/images/`.
   Ejemplo: `originales/projects/fpv-drone-01/frontal.jpg`.
2. Ejecuta:
   ```bash
   npm run images
   ```
   Se generan versiones WebP optimizadas (máx. 2400 px, sin deformar, orientación corregida) en `public/images/...`. Los originales no se modifican.
3. Listo. **Las imágenes de cada carpeta se cargan solas**:
   - Una foto cuyo nombre empiece por `portada` (p. ej. `portada.webp`) se usa como portada; si no hay, se usa la primera.
   - El texto alternativo se genera a partir del nombre del archivo (`vista-lateral.webp` → «Primer dron FPV: vista lateral»), así que usa nombres descriptivos. Si quieres un texto alternativo, pie de foto o crédito más detallado, declara la imagen en el campo `gallery` del proyecto:
     ```ts
     gallery: [
       { src: "/images/projects/fpv-drone-01/portada.webp", alt: "Dron rojo y negro sobre fondo gris", caption: "Montaje terminado" },
     ],
     ```
   - Los nombres con un número delante (`01-frontal.webp`, `02-lateral.webp`) se ordenan por ese número y el número no aparece en el texto alternativo.

Lo mismo funciona en `public/images/awards/making-cities-2030/`, `public/images/awards/youlead/`, `public/images/interests/mountain/` y `public/images/interests/alpinism/`.

Mientras una carpeta esté vacía, la web muestra una ilustración técnica abstracta (nunca una foto inventada) o, directamente, oculta la galería.

### Vídeos
- **Archivo propio**: copia el `.mp4` o `.webm` en `public/videos/fpv/<slug>/` (por ejemplo `public/videos/fpv/fpv-drone-02/vuelo-montana.mp4`). Aparece automáticamente en el proyecto. Comprime los vídeos antes (idealmente menos de 20 MB).
- **YouTube / Vimeo / enlace**: añádelo al campo `videos` del proyecto:
  ```ts
  videos: [
    { kind: "youtube", id: "ID_DEL_VIDEO", title: "Título del vuelo", date: "Mes y año" },
    { kind: "vimeo", id: "ID_DE_VIMEO", title: "Título" },
    { kind: "link", href: "https://…", title: "Vuelo completo", platform: "Instagram" },
  ],
  ```
Si no hay vídeos, la sección no se muestra.

## 9. Añadir experiencia laboral o prácticas

En `src/content/education.ts`, añade una entrada a `experience`:

```ts
export const experience: Experience[] = [
  {
    id: "practicas-empresa",
    role: "Técnico en prácticas",
    company: "Nombre de la empresa",
    place: "Barakaldo",
    period: "Marzo – junio de 2027",
    date: "2027-03",
    description: ["Qué hice y qué aprendí."],
  },
];
```

Aparecerá en Formación y en la Trayectoria. Para un nuevo estudio o certificado, añade un objeto a `education`.

## 10. Añadir un reconocimiento

En `src/content/achievements.ts` añade un objeto con `id`, `title`, `year`, `date`, `place`, `organization`, `recognition`, `prize` (opcional), `description`, `project` (slug relacionado) y `links` (solo publicaciones verificadas). Para enlazarlo desde un proyecto, añade su `id` al campo `awards` del proyecto. Las fotos van en `public/images/awards/<id>/`.

Se mostrará en la página de Reconocimientos, en el proyecto relacionado y en la Trayectoria.

## 11. Intereses personales

La página de intereses está retirada para que el portafolio se centre en proyectos y concursos. Los datos siguen en `src/content/interests.ts`; para recuperarla habría que volver a crear `src/app/intereses/page.tsx` y añadirla al menú en `src/lib/site.ts`. Para la montaña,

```ts
entries: [{ title: "Nombre de la ascensión o ruta", date: "Mes y año", text: "…" }],
```

## 12. Colores y tipografías

- **Colores**: todas las variables están al principio de `src/app/globals.css` (bloques `:root, .light` y `.dark`). Paleta monocroma: blanco `#ffffff`, negro `#0c0c0c`, gris máquina `#6d6d6d` y reglas en gris calibración `#cecece`. Los capítulos negros usan la clase `dark` en la propia sección. El campo `accent` de cada proyecto vale `var(--fg)`.
- **Tipografía**: Space Grotesk (variable `--font-tech`) para titulares en mayúsculas, cifras y navegación; Inter (variable `--font-body`) para el texto. Ambas en `src/app/layout.tsx` con `next/font/google`, en peso 400.
- **Tema por defecto**: claro. Se cambia en `themeScript` (`src/components/layout/theme.tsx`).

Consulta `DESIGN.md` para el sistema visual completo.

---

## Fuentes utilizadas para verificar Electrobump

- Web original del proyecto: https://electrobump.netlify.app/ (también son de ahí los bocetos y el modelo del badén).
- Artículo sobre BBVA Making Cities 2030 (contenido patrocinado por BBVA en elDiario.es, 27/02/2024), que menciona el premio a la creatividad y originalidad del proyecto de badenes de La Salle.

No se encontró ninguna publicación oficial verificable sobre YouLead/EDEM para este proyecto; cuando la tengas, añádela en `links` dentro de `achievements.ts`.
