# Sistema de diseño · «Dossier técnico»

El portafolio se lee como **la documentación de un laboratorio de robótica**: lienzo blanco, texto negro exacto y titulares técnicos en mayúsculas. Los proyectos aparecen como **capítulos negros a sangre**, con la lámina o la foto ocupando todo el ancho. No hay color: la jerarquía la dan la escala, las reglas de 1 px y el cambio blanco/negro.

Reglas duras: **sin colores saturados, sin degradados, sin sombras, sin tarjetas flotantes**. Las imágenes van con esquinas rectas.

## 1. Color

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#ffffff` blanco laboratorio | Lienzo |
| `--bg-3` | `#f2f2f2` | Fondo de láminas y de la ilustración del hero |
| `--fg` | `#0c0c0c` negro Figure | Texto, botón relleno, marca |
| `--fg-3` | `#6d6d6d` gris máquina | Etiquetas, datos secundarios, navegación inactiva |
| `--line` | `#cecece` gris calibración | Reglas de 1 px |

Los **capítulos negros** (`#000`) se crean poniendo la clase `dark` en la sección: las variables cambian solas a texto blanco y reglas oscuras. El mismo bloque sirve de tema oscuro opcional (botón de la cabecera).

## 2. Tipografía

- **Space Grotesk** (`font-display`, sustituto de PP Neue Machina): titulares en mayúsculas (`.display`), cifras de la ficha técnica y navegación (`.label`). Siempre peso 400.
- **Inter** (sustituto de Neue Haas Grotesk): texto de lectura a 16–17 px con interlineado 1,5–1,6 y botones en peso 500.

## 3. Formas

- Botones: radio de **24 px**, relleno negro, 32 px de padding lateral. Al pasar el ratón se vacían.
- Imágenes y láminas: **0 px** de radio, a sangre en la portada.
- Filas de datos separadas por reglas de 1 px.

## 4. Componentes

| Componente | Descripción |
|---|---|
| `SiteHeader` | Transparente; al hacer scroll, blanco translúcido con desenfoque de 16 px y regla inferior. Marca escalonada, enlaces técnicos en mayúsculas y botón «Índice». |
| Hero | Ilustración generativa (nube de puntos monocroma) a la izquierda, nombre gigante a la derecha. |
| Ficha técnica | Filas con etiqueta a la izquierda y cifra alineada a la derecha, separadas por reglas. Solo cifras reales. |
| Capítulos de proyecto | Lámina o foto a sangre sobre negro; debajo, número, categoría, título, resumen y enlace. |
| Concursos | Filas con año y lugar, nombre del concurso en grande y reconocimiento alineado a la derecha. |
| `ProjectPlate` | Lámina sin foto: motivo técnico de trazo fino. Es claramente una ilustración. |
| `Constellation` | Nube de triángulos de trazo fino en canvas que sigue el tema (`var(--fg)`, grises). Decorativa. |

## 5. Composición de la portada

Hero → ficha técnica → proyectos en capítulos negros → concursos → pie. La información personal (sobre mí, intereses) queda fuera de la portada.

## 6. Movimiento y accesibilidad

- Motion (`motion/react`): aparición con opacidad y 18 px, titulares palabra a palabra, contadores en la ficha técnica.
- Todo se desactiva con «reducir movimiento».
- HTML semántico, enlace «Saltar al contenido», foco visible de 1 px y navegación completa por teclado. Las ilustraciones son `aria-hidden`.
