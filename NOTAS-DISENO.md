# Matías Arriazu: notas de diseño

Sitio en React + Vite, con páginas por hash (`#/agenda`, `#/videos?v=CÓDIGO`, `#/proyectos/malena-azul`).
Para verlo: `npm run dev` dentro de la carpeta (o la configuración `matias-arriazu` de `webs/.claude/launch.json`,
puerto 5350). La versión compilada se ve con `matias-arriazu-publicado`, puerto 4350, después de `npm run build`.

## De dónde sale la estética

Matías ya tiene una identidad propia en sus miniaturas de **Armonía en casa**: fondo ocre, títulos en azul petróleo
con una serif gruesa, «ARMONÍA EN CASA» en mayúsculas espaciadas, partituras de fondo y su firma «MA».
El sitio parte de ahí en lugar de inventar otra:

| Color | Uso |
| --- | --- |
| Ocre `#e9ad45` | la diapositiva y la franja de Armonía en casa, botones principales, fechas en el calendario |
| Ocre hondo `#96631a` | números de los cursos en la agenda (el ocre común no se lee sobre papel) |
| Azul petróleo `#1b4e5f` | títulos sobre fondo claro y ocre, días de curso |
| Tinta `#0f222a` | portada, videos, pie y menú (sus fotos son oscuras) |
| Papel `#f2eadb` | páginas de lectura: biografía, agenda, discos, contacto |

- **Besley** (serif de tipo Clarendon, como los afiches de peñas) para títulos y fechas; **Figtree** para el texto.
- **La marca del sitio son las ocho cuerdas:** ocho líneas, de la más gruesa a la más fina, que salen del título de
  cada página y llegan hasta el borde de la pantalla. Van solo en los títulos, menos en Biografía, que lleva
  foto. Vibran una vez al entrar y al pasarles el mouse. Es un solo componente (`src/componentes/Cuerdas.jsx`).
- Una sola grilla: el encabezado, las franjas y el pie empiezan y terminan en la misma línea en todos los tamaños.
- Un solo tipo de botón y un solo tipo de enlace (texto subrayado).
- Distinto de los otros sitios de `webs/`: Esteban usa verde y Playfair; Amalia, la portada en dos mitades.

## Qué se tomó de cada referencia

- **Yamandu Costa:** el carrusel de portada (con barra de progreso, flechas y pausa) y las pestañas por página.
  El inicio repite su recorrido: presentación, próximas fechas, discos, videos.
- **Berta Rojas:** el menú fijo abajo. El pie tiene margen inferior del alto del menú, así que el menú nunca lo tapa.
  En el teléfono quedan cuatro secciones y «Más», que abre todas.
- **Berta Rojas, videos:** un video grande por vez, pero con la **lista completa al lado** (filtros por tipo y buscador),
  y los botones «Anterior» y «Siguiente» muestran el título del video al que llevan.
- **Marco Pereira:** la idea de dar lugar propio a cursos y libros. Su web es linda pero tiene páginas vacías
  (Cursos no carga nada): acá cada sección tiene contenido real o un aviso claro de lo que falta.

## Páginas

1. **Inicio:** carrusel (portada, Armonía en casa, dúo con Malena Azul), presentación, próximas fechas, Armonía en
   casa, proyectos, videos y discos. Guitarras argentinas salió del carrusel porque hoy no está activo. En el celular
   el inicio se acorta: tres fechas, un episodio de Armonía en casa, el primer proyecto con foto y los demás en lista,
   y un solo video (de Matías solo, para no repetir el dúo).
2. **Biografía:** texto armado con la nota de Ñe’ẽ Porã (Paulo Ferreyra, 2025) y la de formosa.gob.ar, con cita,
   datos y una «biografía breve» con botón para copiarla (para programas y prensa).
3. **Agenda:** calendario mensual + lista, filtro por tipo (todo, conciertos, cursos), botón «Agendar» (descarga un
   .ics), «Cómo llegar» (Google Maps) y fechas anteriores. Cada fecha tiene su enlace (`#/agenda?dia=2027-01-09`), y
   las del inicio llevan ahí. Si no hay ninguna fecha por venir, dice que Matías las anuncia en Instagram.
4. **Videos:** 59 videos en cinco grupos: Armonía en casa, dúos/tríos/encuentros, guitarra sola, microclases, charlas.
   Los shorts se ven en vertical. YouTube se carga recién al tocar «reproducir» y suena un video por vez en todo el
   sitio. La lista muestra unos 7 videos y el resto se recorre con la barra. En el buscador, Enter pasa al primer
   resultado (en el celular, además, cierra el teclado).
5. **Proyectos:** Malena Azul, Guitarras argentinas (Dellamea y Snajer), Cecilia Pahl, Tiki Cantero (dúo y trío),
   Ernesto Snajer, Grazie Wirtti. Cada uno con su video y, debajo, los demás como lista de texto (sin imágenes): al
   tocar uno se ve ahí mismo, sin salir de la página.
6. **Discos:** Peteî po, Caçador de infância, De dos argentinos, Estampas argentinas. «Escuchar» reproduce el disco en
   el lugar. Abajo, «Participó en»: una lista corta, sin tapas, con los discos de otros músicos (datos de Discogs:
   Liliana Herrero, Carlos Aguirre, Teresa Parodi, Grazie Wirtti, Raphael Gimenes, LiberTango, tributo a Os Mutantes).
7. **Cursos:** primero los dos cursos, después el libro y los e-books, Armonía en casa y las microclases en una tira
   que se desliza (en el celular, solo dos). Lo que se vende va arriba y lo gratuito, después.
   La modalidad y las fechas salen de las descripciones de sus propios videos (`smyFpxF9jZs`, febrero de 2026, e
   `Iwpvuj-ZGOE`, noviembre de 2026). Antes decían «Inscripción abierta» y «Próximamente», pero las ediciones que
   anunció eran en marzo y en noviembre de 2026: ahora dicen «Próxima edición a confirmar» y el botón, «Avisarme
   cuando abra».
8. **Contacto:** formulario que arma un correo según el motivo (contrataciones, cursos, material, prensa, otro).
   Revisa nombre, correo (con formato válido) y mensaje, marca el error al lado de cada campo y lleva el foco al
   primero. Mientras falte el correo de Matías, un aviso arriba lo dice.
9. **Página no encontrada:** una dirección que no existe (un enlace viejo o mal copiado) muestra un aviso y la lista
   de secciones, en vez de mostrar el inicio sin explicar nada.

## La portada, por tamaño de pantalla

- Texto e imagen van juntos dentro del ancho máximo (1360 px): en monitores grandes no se separan.
- La foto de la portada va a un 113 % del ancho, corrida a la derecha y un poco aclarada (es muy oscura), para que el
  nombre no le tape la cara. **El nombre va siempre en dos renglones:** en uno le cruzaba la cara.
- La diapositiva del dúo lleva la foto de fondo a pantalla completa en todos los tamaños.
- Celular parado con poca altura (con la barra del navegador a la vista): las fotos suben, para que los nombres queden
  debajo de las caras.
- Celular acostado: el texto a la izquierda, la foto a la derecha fundida con el fondo, y los controles en el mismo
  renglón que los botones. En los más angostos (hasta 620 px acostados) se oculta el segundo enlace, porque no entra.

## Textura del ocre y animación

- **Textura:** el ocre (portada, Armonía en casa, Cursos, aviso del libro) lleva una rugosidad. Elegida: **Afiche,
  intensidad tenue** (más suave que «suave»). La botonera quedó apagada (`MOSTRAR_OPCIONES = false` en
  `src/opciones.js`); poniéndola en `true` vuelve el botón con las seis texturas y cuatro intensidades.
  Las texturas son SVG en `src/assets/texturas/`.
- **Al desplazarse:** los bloques suben un poco y se aclaran al entrar en pantalla, escalonados cuando entran juntos.
  Si se arrastra la barra y se llega de golpe, lo que ya quedó en la mitad de arriba aparece sin esperar turno.
  Qué se anima está en `src/aparecer.js`.
- Con «reducir movimiento» del sistema no se anima nada: ni los bloques, ni las cuerdas, ni el carrusel, ni los
  desplazamientos (`src/movimiento.js`).

## Dónde se cambia cada cosa

- `src/datos/agenda.js`: fechas. **Las próximas son de ejemplo** (`ejemplo: true`): el sitio lo avisa en la agenda.
  Para sumar una, copiar un bloque. Obligatorios: fecha, tipo, título y ciudad. Si faltan la hora o el lugar, el sitio
  dice «a confirmar». No hace falta ordenarlas ni inventar un identificador.
- `src/datos/cursos.js`: cuando abra la inscripción de un curso, `abierto: true` cambia el botón a «Quiero anotarme».
- `src/datos/videos.js`: videos (una línea por video). Arriba está explicado qué hacen `cuadro`, `tope` y `sinWebp`,
  para las miniaturas que salen oscuras o que YouTube no tiene en grande.
- `src/datos/discos.js` (también `participaciones`): `archivo` y `zoom` dicen qué miniatura de YouTube trae la tapa
  entera y cuánto agrandarla.
- `src/datos/proyectos.js` y `sitio.js`: el resto del contenido.
- Fotos en `public/img/`, en webp y en varios anchos: `portada-youtube-*` (la portada de su canal; en el celular
  parado va `portada-youtube-movil-*`, un recorte vertical centrado en la cara), `retrato-pared-verde-*` (la foto del
  Palacio Libertad) y `duo-malena-azul-*` (el dúo, para el carrusel). Los originales en jpg están en
  `material/fotos-originales/` (no se suben). Para cambiar una foto: reemplazar el original, volver a generar los
  webp con esos mismos anchos (están en `fotoWebp`, `src/paginas/comun.jsx`) y, si es la portada, revisar la
  precarga de `index.html`.
- `public/img/compartir.jpg` (1200 × 630): la imagen que aparece al compartir el enlace en WhatsApp o redes.
- `index.html`: título, descripción, etiquetas para compartir y datos para buscadores (JSON-LD de Matías). La
  dirección publicada está escrita ahí (`sergiomartellotti.github.io/MatiasArriazu/`): con dominio propio, cambiarla.

## Rendimiento y accesibilidad

- El inicio entero, recorrido hasta el final, pesa 1,6 MB en compu y 0,7 MB en el celular. La portada y las dos letras
  se precargan desde `index.html`, para que la foto y el nombre aparezcan juntos y el nombre no cambie de forma.
- Las miniaturas grandes de YouTube y las tapas van en webp (casi la mitad de peso). Si un video no la tiene, el sitio
  pasa solo a la miniatura común.
- Contraste revisado en todas las páginas (texto chico 4,5:1, títulos 3:1), también el de los textos sobre las fotos
  de la portada, en 14 medidas de pantalla (de 360 × 560 a 1920 × 1080).
- Con el teclado, el menú fijo nunca tapa lo que está enfocado. El menú «Más» del teléfono es un `nav` y se cierra con
  Escape.
- En el celular: lo que se toca se aclara al apoyar el dedo, los campos no hacen zoom al escribir y la barra del
  navegador toma el color de la página.
- Al imprimir, se ve todo el contenido (sin la animación de aparecer ni el menú fijo).
- Probado en diciembre de 2026 con Edge (de 320 a 2560 px) y Firefox (1920 px, también arrastrando la barra). Falta
  probarlo en un teléfono de verdad.

## Qué se probó y se descartó

- El trío en el carrusel (hoy no está activo) y seis texturas para el ocre (quedó Afiche, la más tenue).
- Las seis fotos de proyectos en el celular, cuatro videos en el inicio y siete microclases: muy largo.
- Miniaturas en la lista de videos de cada proyecto: repetían lo mismo que la página de Videos.
- El contador del carrusel («1 de 3») y los rótulos chicos arriba de los títulos: no decían nada nuevo.
- El nombre en un solo renglón en la portada: le cruzaba la cara.
- En Cursos, tres tarjetas iguales: la del libro quedaba con un hueco en el medio.
- Las ocho cuerdas también en el pie, al lado del nombre: quedaban repetidas con las del título.
- Las cuerdas en Biografía, cruzándose con la foto, y que sonaran al pasarles el mouse: Sergio lo probó y lo sacó.
- En el inicio, los proyectos como lista de nombres con una sola foto grande: la foto quedaba casi cuadrada y cortaba
  mal a los músicos. Volvió la grilla de seis tarjetas con la foto entera (16:9).
- La foto de Biografía con el borde recto: Sergio prefiere el difuminado hacia el color de la franja.
- En Cursos, los fotogramas de los videos de presentación, en 4:3: cortaban la cara y la guitarra. Ahora la foto de
  espera sale de Armonía en casa (episodios 1 y 3, campo `imagen` en `cursos.js`); al darle play se ve la presentación.

## Falta de Matías

- Fechas reales de conciertos y cursos (y enlaces de entradas).
- Correo para el formulario (`sitio.js`; mientras esté vacío, el formulario manda a Instagram) y, si quiere, WhatsApp.
  En la descripción de su video de febrero de 2026 publica un correo para los cursos: preguntarle si se puede usar acá.
- Cursos: confirmar los temas (hoy son un resumen provisorio), la próxima edición de cada uno, los días y el precio.
  Del de rearmonización faltan también la modalidad y la duración.
- Títulos, formato y precio del libro de armonía y los e-books.
- Tapas de los discos en alta (hoy salen de YouTube; en Caçador de infância el video corta los nombres de abajo de
  la tapa), años y sellos; confirmar créditos de Peteî po.
- Más fotos propias con crédito del fotógrafo. **Falta el autor y el permiso de las tres fotos que usa el sitio**
  (portada del canal, retrato en el Palacio Libertad y la del dúo con Malena Azul): preguntarle a Matías quién las
  sacó y si se pueden usar, para poner el crédito.
- Confirmar datos de la biografía: el primer disco con Grazie Wirtti (producción de Yamandu Costa) y el de Gismonti
  (Caçador de infância) aparecen mezclados en la nota de Formosa.
- Completar «Participó en» (la lista de Discogs es parcial) y confirmar el año de Tangos hermanos.
- Confirmar qué formaciones siguen activas: hoy la web toma el dúo con Malena Azul como lo actual.
- Spotify u otras plataformas, si quiere enlazarlas.
- Dominio (si va a GitHub Pages, la base ya está en `vite.config.js`).
