# Salvador Andrade — Portfolio 2027

Portafolio estático, sin dependencias de JavaScript ni compilación. HTML, CSS y JavaScript nativo. Identidad editorial azul, negro, blanco y neutros. Samsung-Bold para titulares y marca, Arial/sistema para texto corrido. Coloca tu archivo original `Samsung-Bold.ttf` en `assets/fonts/`. El proyecto funciona con una fuente de respaldo si no se instala.

## Ejecutar
- Abrir `index.html` o ejecutar `python -m http.server 8000` en esta carpeta y visitar `http://localhost:8000`.
- Para publicar en Netlify, Vercel o GitHub Pages, subir el contenido de esta carpeta. No requiere build; usar la raíz como directorio de publicación.

## Archivos
- `index.html`: contenido en español; traducciones completas en atributos `data-en`.
- `assets/css/style.css`: diseño responsive, tema claro/oscuro, animaciones y accesibilidad.
- `assets/js/theme-init.js`: restauración de tema y respaldo de carga.
- `assets/js/main.js`: idioma, tema, filtros, navegación móvil, progreso y apariciones al desplazarse.
- `assets/img/`: retratos originales convertidos a WebP y favicon vectorial.
- `assets/documents/`: CV original conservado sin modificaciones.

## Antes de publicar
- Revisar el CV original: incluye datos de contacto personales y el título Junior Backend Developer; puede reemplazarse por una versión pública Full Stack JR en la misma ruta.
- El contenido no afirma una fecha de graduación: el CV y la información reciente no coinciden en ese punto. Confirmar antes de añadirla.
- GitHub se tomó del CV original. El correo y el WhatsApp del footer fueron proporcionados por el titular. Verificar que se desea publicar ambos datos antes de desplegar.
- Los reconocimientos de Platzi/Udemy/AWS, publicaciones y testimonios de la versión previa se omitieron porque no tienen respaldo verificable en el material suministrado. Los proyectos anteriores se conservaron identificados como tales.
- Cubo Pago se presenta como evaluación, no como integración desplegada. Las ilustraciones CSS de proyectos no son capturas reales.
- No se incluye el historial `.git` del archivo original. Para actualizar el repositorio, copiar estos archivos, revisar cambios y hacer commit.

## Identidad 2027
- Fondo `#09090B`, secundario `#101014`, superficie `#18181B`, bordes `#27272A`, texto `#FAFAFA`, neutro `#A1A1AA`, primario `#2563EB`, interacción `#60A5FA`.
- Se conservan la estructura, filtros, traducciones, menú responsive y CV. Los años de experiencia y certificaciones permanecen sin cambios.
- Los módulos JS y CSS antiguos no enlazados desde index.html se conservan como referencia y no se cargan.

## Actualización final 2027
- Nueva frase profesional y sección de Vibe Coding con agentes de programación; filtro IA y agentes, traducciones ES/EN.
- Footer responsive con enlaces de contacto, navegación, información legal desplegable y derechos de autor.
- Copyright dinámico: año mínimo 2027 y actualización automática al año local cuando sea posterior. Sin JavaScript, se muestra 2027.
- Los textos legales son informativos y se basan en esta versión estática; revisar antes de publicar si se añaden analítica, cookies, formularios u otros servicios.
- Los nombres de agentes se incluyen como herramientas seleccionadas, sin atribuir certificaciones ni niveles de dominio.
