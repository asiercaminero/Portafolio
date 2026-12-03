# Sistema de diseño · referencia Dala

El portafolio es **un escenario negro**: texto blanco flotando en el vacío, un único violeta para la acción principal, chispas ámbar para las etiquetas y una nube de triángulos de colores como imagen de marca. No hay bordes, tarjetas ni sombras: la jerarquía la dan la escala y el espacio.

## 1. Orden del contenido

Todo el portafolio vive en **una sola página**, hacia abajo. El menú (Proyectos, Concursos, Competencias, Sobre mí y el botón Contacto) baja a cada sección y marca la que está en pantalla. Solo cada proyecto tiene página propia. Las rutas antiguas (`/proyectos`, `/reconocimientos`, `/competencias`, `/sobre-mi`, `/formacion`, `/trayectoria`, `/contacto`) redirigen a su sección.

1. Apertura: «Proyectos que vuelan, ruedan y compiten», sin datos personales.
2. Banda con los nombres de los proyectos.
3. Proyectos: lista a lo ancho con líneas finas, nombre grande, una frase y dos datos clave en monoespaciada.
4. Concursos: cifras con contador y un panel por concurso, con el reconocimiento en ámbar. Siempre «en equipo».
5. Competencias: etiquetas agrupadas con un punto de color por nivel.
6. Sobre mí: párrafo, formación, idiomas y trayectoria.
7. Contacto con formulario.

Página de proyecto: apertura con 4 datos clave → «En breve» → galería → ficha técnica → concursos → «Más detalles del proyecto», plegado.

## 2. Color

| Nombre | Valor | Uso |
|---|---|---|
| Vacío | `#000000` | Fondo de todas las secciones |
| Hueso | `#ffffff` | Titulares y texto principal |
| Ceniza | `#9a9a9a` | Navegación inactiva, etiquetas secundarias |
| Niebla | `#bdbdbd` | Texto de apoyo |
| Iris | `#8052ff` | Solo el botón principal de cada vista  |
| Chispa | `#ffb829` | Etiquetas, números de paso y premios |
| Verde | `#15846e` | Final del degradado del logotipo |

Partículas: violeta, ámbar, verde azulado, magenta y azul.

## 3. Tipografía

Una sola familia: **Geist** (sustituto de PP Neue Montreal). Los titulares van siempre en 400 con interletraje negativo; nunca en negrita.

| Clase | Tamaño / interlineado | Uso |
|---|---|---|
| `t-display` | 56–120 px / 0,92, −0,045 em | Apertura y nombres de proyecto |
| `t-heading-lg` | 44–78 px / 1, −0,04 em | Títulos de sección, premios |
| `t-heading` | 32–48 px / 1,08 | Títulos de bloque |
| `t-subheading` | 26–36 px / 1,15 | Entradillas y nombres en listas |
| `t-title` | 22–27 px / 1,15 | Subtítulos y valores |
| `t-body` | 18 px / 1,55, peso 300 | Texto |
| `t-small` | 15 px / 1,5, peso 300 | Notas |
| `t-label` | 12 px, 600, mayúsculas | Etiquetas ámbar o ceniza |
| `t-nav` | 13 px, 500, mayúsculas | Navegación y botones |

Desviación: el texto va en peso 300 en lugar de 200 para que se lea bien sobre negro.

Excepción: **Geist Mono** solo para los datos de las fichas técnicas (componentes, KV, amperios, celdas).

## 4. Componentes

| Componente | Descripción |
|---|---|
| `SiteHeader` | Transparente sobre el vacío; se oculta al bajar y vuelve al subir. Logotipo con triángulo violeta → verde, enlaces en ceniza y botón violeta «Contacto». |
| `ProjectList` | Lista de proyectos con líneas finas (blanco al 12 %). Variante con miniatura sobre placa, en prueba. |
| `AwardShowcase` | Un panel por concurso (fondo blanco al 5 %, 24 px de radio): reconocimiento en ámbar, premio, texto, enlace al proyecto y a la prensa. |
| `Chips` / competencias | Etiquetas en píldora con fondo blanco al 7 %; un punto de color indica el nivel (ámbar práctica, niebla básico, ceniza en formación). |
| Detalle plegado | `<details>` con línea fina arriba y abajo y un «+» ámbar que gira al abrir. |
| `StatRow` / `AwardList` | Cifras con contador y concursos con el premio en ámbar. |
| `Gallery` | Imágenes con 24 px de radio; los recortes, sobre la placa de estudio. Visor a pantalla completa. |
| `DroneSpecSheet` / `RobotSpecSheet` | Fichas técnicas tipo hoja de ingeniería: única excepción a «sin bordes», con líneas divisorias finas (blanco al 12 %). Datos en monoespaciada, valores clave en ámbar. En móvil, cada especificación muestra sus dos valores debajo. |
| `Constellation` | Nube de triángulos que se forma al cargar, gira despacio y se aparta del cursor. |

## 5. Movimiento

Titulares que aparecen palabra a palabra, apariciones con desenfoque, contadores, bandas infinitas, piezas flotantes con parallax, párrafo que se ilumina con el scroll, barra violeta de progreso y transición entre páginas. Todo se desactiva con «reducir movimiento».

## 6. Imágenes

Solo material real. Las piezas recortadas van sobre una placa gris claro (`.plate`, #ededed → #d3d3d3), sin halos, luces ni reflejos: las fotos se hicieron sobre fondo claro y así los drones negros y el metacrilato del robot conservan la silueta. Se exportan en WebP calidad 92 con un enfoque suave y se sirven con calidad 90. Las piezas flotan en vertical sin girar y en píxeles enteros, para que la GPU no las reescale; solo se inclinan al pasar el ratón. Sin fotografía, se muestra solo la nube de partículas.
