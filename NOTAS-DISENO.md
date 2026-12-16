# Matías Arriazu: notas de diseño

Sitio en React + Vite, con páginas por hash (`#/agenda`, `#/videos?v=CÓDIGO`, `#/proyectos/malena-azul`).
Para verlo: `npm run dev` dentro de la carpeta (o la configuración `matias-arriazu` de `webs/.claude/launch.json`, puerto 5350).

## De dónde sale la estética

Matías ya tiene una identidad propia en sus miniaturas de **Armonía en casa**: fondo ocre, títulos en azul petróleo
con una serif gruesa, «ARMONÍA EN CASA» en mayúsculas espaciadas, partituras de fondo y su firma «MA».
El sitio parte de ahí en lugar de inventar otra:

| Color | Uso |
| --- | --- |
| Ocre `#e9ad45` | la diapositiva y la franja de Armonía en casa, botones principales, fechas en el calendario |
| Azul petróleo `#1b4e5f` | títulos sobre fondo claro y ocre, días de curso |
| Tinta `#0f222a` | portada, videos, pie y menú (sus fotos son oscuras) |
| Papel `#f2eadb` | páginas de lectura: biografía, agenda, discos, contacto |

- **Besley** (serif de tipo Clarendon, como los afiches de peñas) para títulos y fechas; **Figtree** para el texto.
- Distinto de los otros sitios de `webs/`: Esteban usa verde y Playfair; Amalia, la portada en dos mitades.

## Qué se tomó de cada referencia

- **Yamandu Costa:** el carrusel de portada (con barra de progreso, contador, flechas y pausa) y las pestañas por página.
  El inicio repite su recorrido: presentación, próximas fechas, discos, videos.
- **Berta Rojas:** el menú fijo abajo. El pie tiene margen inferior del alto del menú, así que el menú nunca lo tapa.
  En el teléfono quedan cuatro secciones y «Más», que abre todas.
- **Berta Rojas, videos:** un video grande por vez, pero con la **lista completa al lado** (filtros por tipo y buscador),
  y los botones «Anterior» y «Siguiente» muestran el título del video al que llevan.
- **Marco Pereira:** la idea de dar lugar propio a cursos y libros. Su web es linda pero tiene páginas vacías
  (Cursos no carga nada): acá cada sección tiene contenido real o un aviso claro de lo que falta.

## Páginas

1. **Inicio:** carrusel (portada, Armonía en casa, dúo con Malena Azul), presentación, próximas fechas, Armonía en
   casa, proyectos, videos y discos. En el carrusel, texto e imagen van juntos dentro de un ancho máximo (1360 px):
   en monitores grandes no se separan. La diapositiva del dúo lleva la foto de fondo a pantalla completa en todos los
   tamaños. Guitarras argentinas salió del carrusel porque hoy no está activo. En el celular el inicio se acorta:
   un episodio de Armonía en casa, el primer proyecto con foto y los demás en lista, y un solo video (de Matías solo,
   para no repetir el dúo).
2. **Biografía:** texto armado con la nota de Ñe’ẽ Porã (Paulo Ferreyra, 2025) y la de formosa.gob.ar, con cita,
   datos y una «biografía breve» con botón para copiarla (para programas y prensa).
3. **Agenda:** calendario mensual + lista, filtro por tipo (todo, conciertos, cursos), botón «Agendar» (descarga un
   .ics), «Cómo llegar» (Google Maps) y fechas anteriores.
4. **Videos:** 59 videos en cinco grupos: Armonía en casa, dúos/tríos/encuentros, guitarra sola, microclases, charlas.
   Los shorts se ven en vertical. YouTube se carga recién al tocar «reproducir». La lista muestra unos 7 videos y el
   resto se recorre con la barra.
5. **Proyectos:** Malena Azul, Guitarras argentinas (Dellamea y Snajer), Cecilia Pahl, Tiki Cantero (dúo y trío),
   Ernesto Snajer, Grazie Wirtti. Cada uno con su video y, debajo, «Más videos» como lista de texto (sin imágenes).
6. **Discos:** Peteî po, Caçador de infância, De dos argentinos, Estampas argentinas, y abajo «Participó en»: una
   lista corta, sin tapas, con los discos de otros músicos (datos de Discogs: Liliana Herrero, Carlos Aguirre,
   Teresa Parodi, Grazie Wirtti, Raphael Gimenes, LiberTango, tributo a Os Mutantes).
7. **Cursos:** los tres episodios de Armonía en casa, el curso de armonía e improvisación, el de rearmonización
   (próximamente), el libro y los e-books, y las microclases (en el celular, solo dos).
8. **Contacto:** formulario que arma un correo según el motivo (contrataciones, cursos, material, prensa).

## Textura del ocre y animación

- **Textura:** el ocre (portada, Armonía en casa, Cursos, aviso del libro) lleva una rugosidad. Elegida: **Afiche,
  intensidad tenue** (más suave que «suave»). La botonera quedó apagada (`MOSTRAR_OPCIONES = false` en
  `src/opciones.js`); poniéndola en `true` vuelve el botón con las seis texturas y cuatro intensidades.
  Las texturas son SVG en `src/assets/texturas/`.
- **Al desplazarse:** los bloques suben un poco y se aclaran al entrar en pantalla, escalonados cuando entran juntos.
  Qué se anima está en `src/aparecer.js`. Con «reducir movimiento» del sistema no se anima nada.

## Dónde se cambia cada cosa

- `src/datos/agenda.js`: fechas. **Las próximas son de ejemplo** (`ejemplo: true`): el sitio lo avisa en la agenda.
- `src/datos/videos.js`: videos (una línea por video).
- `src/datos/proyectos.js`, `discos.js` (también `participaciones`), `cursos.js`, `sitio.js`: el resto del contenido.
- Fotos en `public/img/`: `portada-youtube.jpg` (la portada de su canal), `retrato-pared-verde.jpg`
  (la foto del Palacio Libertad) y `duo-malena-azul.jpg` (el dúo, para el carrusel).

## Falta de Matías

- Fechas reales de conciertos y cursos (y enlaces de entradas).
- Correo para el formulario (`sitio.js`; mientras esté vacío, el formulario manda a Instagram) y, si quiere, WhatsApp.
- Detalles de los cursos: modalidad, días, duración, aranceles; fecha del curso de rearmonización.
- Títulos, formato y precio del libro de armonía y los e-books.
- Tapas de los discos en alta (hoy salen de YouTube), años y sellos; confirmar créditos de Peteî po.
- Más fotos propias con crédito del fotógrafo (hoy hay dos, de la misma sesión).
- Confirmar datos de la biografía: el primer disco con Grazie Wirtti (producción de Yamandu Costa) y el de Gismonti
  (Caçador de infância) aparecen mezclados en la nota de Formosa.
- Completar «Participó en» (la lista de Discogs es parcial) y confirmar el año de Tangos hermanos.
- Confirmar qué formaciones siguen activas: hoy la web toma el dúo con Malena Azul como lo actual.
- Spotify u otras plataformas, si quiere enlazarlas.
- Dominio (si va a GitHub Pages, la base ya está en `vite.config.js`).
