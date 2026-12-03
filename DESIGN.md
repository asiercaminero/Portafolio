# Sistema de diseño · referencia FigureAI

El portafolio se plantea como **un catálogo de laboratorio**: amplios campos blancos, texto negro exacto y capítulos negros a sangre. Todo sale de una sola referencia (FigureAI) y no se mezcla con sistemas anteriores. No hay ilustraciones generativas, colores saturados, degradados ni sombras.

## 1. Color

| Nombre | Valor | Uso |
|---|---|---|
| Blanco laboratorio | `#ffffff` | Lienzo, superficies claras, texto sobre negro |
| Negro Figure | `#0c0c0c` | Texto, botón relleno, controles subrayados |
| Negro absoluto | `#000000` | Capítulos de proyecto a sangre y paneles de apertura sin foto |
| Gris máquina | `#6d6d6d` | Cifras técnicas, etiquetas, metadatos y navegación inactiva |
| Gris calibración | `#cecece` | Reglas de 1 px y separadores de navegación |

Dentro de un capítulo negro (`.media`), los metadatos pasan a gris calibración y las reglas a gris máquina. Nunca se usa gris máquina para texto largo sobre negro.

## 2. Tipografía

| Clase | Familia | Tamaño / interlineado | Uso |
|---|---|---|---|
| `t-display` | Space Grotesk 400, mayúsculas | 122 px / 1, −1,22 px | Nombre de la portada y títulos de página |
| `t-stat` | Space Grotesk 400 | 52 px / 1,11 | Cifras del raíl técnico y títulos de sección |
| `t-media` | Space Grotesk 400, mayúsculas | 28 px / 1,11 | Títulos sobre capítulos negros y filas destacadas |
| `t-nav` | Space Grotesk 400, mayúsculas | 14 px / 1, +0,28 px | Navegación, etiquetas y fechas |
| `t-heading` | Inter 400 | 22 px / 1,1 | Encabezados editoriales en minúscula |
| `t-body-lg` | Inter 400 | 17 px / 1,6 | Párrafos explicativos |
| `t-body` | Inter 400 | 16 px / 1,5 | Texto general |
| `t-button` | Inter 500 | 14 px / 1,2 | Botones y controles subrayados |

Space Grotesk sustituye a PP Neue Machina e Inter a Neue Haas Grotesk. Nunca se usa negrita en los titulares.

## 3. Formas y ritmo

- Botón: negro, **24 px de radio**, 32 px de relleno lateral, sin relleno vertical. Al pasar el ratón se vacía.
- Control secundario: solo texto con un subrayado de 1 px.
- Imágenes, capítulos e inputs: **0 px** de radio. Sin tarjetas flotantes.
- Campos de formulario: transparentes, con una sola línea negra inferior.
- Ritmo base de 4 px; 20 px entre elementos, 32 px de relleno y 40 px entre grupos.

## 4. Componentes

| Componente | Descripción |
|---|---|
| `SiteHeader` | 98 px de alto, blanco translúcido con desenfoque de 16 px. Nombre a la izquierda y seis enlaces técnicos separados por reglas de 1 px. En móvil, botón «Menú». |
| Hero | Pieza real del proyecto (modelo del badén de Electrobump) sobre blanco a la izquierda y nombre a 122 px a la derecha, con texto de 16 px debajo. |
| `SpecRail` | Seis filas alineadas a la derecha: cifra en Machina gris y etiqueta pequeña, separadas por reglas de 1 px. Solo cifras reales. |
| `ProjectChapter` | Capítulo a sangre. Con fotografía recortada (fondo transparente), la pieza se presenta sobre blanco a la derecha y el texto a la izquierda, como en un catálogo. Con fotografía completa, la foto ocupa un capítulo negro. Sin fotografía, queda en negro con el número del proyecto. |
| `AwardRows` | Concursos como filas de especificación: año y lugar, nombre del concurso y premio alineado a la derecha. |
| `ContactSection` | Correo como control subrayado y formulario mínimo que abre la aplicación de correo. |
| Pie | Matriz de navegación: secciones, proyectos y contacto en grupos separados 40 px. |

## 5. Imágenes

La fotografía es el sistema gráfico principal y funciona como prueba, no como decoración. Solo se usa material real: los drones y el robot se muestran con sus fotos recortadas sobre blanco (`cutout: true` en el contenido), también en el visor; un proyecto sin fotos queda en negro. Nunca se inventan imágenes.

## 6. Movimiento y accesibilidad

- Motion: aparición con opacidad y 12 px, y transición de opacidad entre páginas. Todo se desactiva con «reducir movimiento».
- HTML semántico, enlace «Saltar al contenido», foco visible de 1 px y navegación completa por teclado.
