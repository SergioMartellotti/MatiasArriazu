// Agenda de conciertos y cursos.
//
// IMPORTANTE: las fechas marcadas con `ejemplo: true` son de muestra, para ver cómo funciona el calendario.
// Hay que reemplazarlas por las fechas reales de Matías (o borrarlas). Mientras haya alguna, la página
// de agenda y el inicio muestran un aviso. Las de ejemplo que ya pasaron no se muestran.
// Las dos fechas de 2022 son reales (Palacio Libertad, ex CCK) y quedan en el historial.
//
// Para sumar una fecha: copiar un bloque y cambiar los datos. El orden no importa, el sitio las ordena.
//   fecha: 'AAAA-MM-DD'
//   tipo: 'concierto' | 'curso'
//   titulo, ciudad
// Opcionales (si no van, se borra el campo):
//   hora: '21:00'   si falta, dice «hora a confirmar»
//   lugar           si falta, dice «lugar a confirmar»
//   detalle: una línea más de texto
//   entradas: enlace para comprar o reservar
//   enlace: una nota sobre la fecha
//   online: true si es por videollamada (no muestra «Cómo llegar»)
//   huso: solo si la hora no es la de la Argentina (por ejemplo '+01:00')

export const tipos = {
  concierto: 'Concierto',
  curso: 'Curso',
};

// Filtros de la agenda: por tipo de fecha. `vacio` y `proximos` arman los mensajes cuando no hay nada.
export const filtrosAgenda = [
  { id: 'todos', nombre: 'Todo', vacio: 'fechas', proximos: 'próximas fechas' },
  { id: 'concierto', nombre: 'Conciertos', vacio: 'conciertos', proximos: 'próximos conciertos' },
  { id: 'curso', nombre: 'Cursos', vacio: 'cursos', proximos: 'próximos cursos' },
];

const cargadas = [
  {
    fecha: '2026-12-18', hora: '19:00', tipo: 'curso',
    titulo: 'Armonía e improvisación: última clase del año',
    lugar: 'Clase abierta por videollamada', ciudad: 'En línea', online: true, ejemplo: true,
  },
  {
    fecha: '2026-12-20', hora: '21:00', tipo: 'concierto',
    titulo: 'Guitarra de 8 cuerdas, solo',
    lugar: 'Teatro de la ciudad', ciudad: 'Formosa', ejemplo: true,
  },
  {
    fecha: '2027-01-09', hora: '21:30', tipo: 'concierto',
    titulo: 'Malena Azul y Matías Arriazu',
    lugar: 'Club de música', ciudad: 'Buenos Aires', ejemplo: true,
  },
  {
    fecha: '2027-01-16', hora: '22:00', tipo: 'concierto',
    titulo: 'Malena Azul y Matías Arriazu',
    lugar: 'Centro cultural', ciudad: 'Resistencia, Chaco', ejemplo: true,
  },
  {
    fecha: '2027-01-17', hora: '21:30', tipo: 'concierto',
    titulo: 'Malena Azul y Matías Arriazu',
    lugar: 'Anfiteatro', ciudad: 'Corrientes', ejemplo: true,
  },
  {
    fecha: '2027-01-23', hora: '21:00', tipo: 'concierto',
    titulo: 'Guitarra de 8 cuerdas, solo',
    lugar: 'Sala de conciertos', ciudad: 'Rosario, Santa Fe', ejemplo: true,
  },
  {
    fecha: '2027-02-06', hora: '21:00', tipo: 'concierto',
    titulo: 'Malena Azul y Matías Arriazu',
    lugar: 'Sala de conciertos', ciudad: 'Montevideo, Uruguay', ejemplo: true,
  },
  {
    fecha: '2027-02-20', hora: '21:00', tipo: 'concierto',
    titulo: 'Cecilia Pahl: Estampas argentinas',
    lugar: 'Teatro', ciudad: 'San Miguel de Tucumán', ejemplo: true,
  },
  {
    fecha: '2027-03-04', hora: '19:00', tipo: 'curso',
    titulo: 'Curso de rearmonización: primera clase',
    lugar: 'Por videollamada', ciudad: 'En línea', online: true, ejemplo: true,
  },
  {
    fecha: '2027-03-12', hora: '21:00', tipo: 'concierto',
    titulo: 'Malena Azul y Matías Arriazu: gira por el sur',
    lugar: 'Centro cultural', ciudad: 'San Carlos de Bariloche', ejemplo: true,
  },
  {
    fecha: '2027-03-13', hora: '21:00', tipo: 'concierto',
    titulo: 'Malena Azul y Matías Arriazu: gira por el sur',
    lugar: 'Sala de conciertos', ciudad: 'Neuquén', ejemplo: true,
  },
  {
    fecha: '2027-03-14', hora: '20:30', tipo: 'concierto',
    titulo: 'Malena Azul y Matías Arriazu: gira por el sur',
    lugar: 'Teatro', ciudad: 'Puerto Madryn, Chubut', ejemplo: true,
  },
  {
    fecha: '2027-04-10', hora: '21:00', tipo: 'concierto',
    titulo: 'Guitarra de 8 cuerdas, solo',
    lugar: 'Sala de conciertos', ciudad: 'Córdoba', ejemplo: true,
  },

  // Fechas reales, ya pasadas
  {
    fecha: '2022-06-04', hora: '20:00', tipo: 'concierto',
    titulo: 'Guitarras argentinas: Dellamea, Arriazu y Snajer',
    detalle: 'Con Cecilia Pahl y Verónica Condomí como invitadas.',
    lugar: 'Auditorio Nacional, Palacio Libertad (ex CCK)', ciudad: 'Buenos Aires',
    enlace: 'https://palaciolibertad.gob.ar/events/guitarras-argentinas-marcelo-dellamea-matias-arriazu-y-ernesto-snajer/',
  },
  {
    fecha: '2022-02-05', hora: '20:00', tipo: 'concierto',
    titulo: 'Cecilia Pahl presenta Estampas argentinas',
    detalle: 'Con Matías Arriazu y Ernesto Snajer: Ginastera, López Buchardo, Guastavino, Gilardi.',
    lugar: 'Sala Argentina, Palacio Libertad (ex CCK)', ciudad: 'Buenos Aires',
    enlace: 'https://palaciolibertad.gob.ar/events/cecilia-pahl-presenta-estampas-argentinas/',
  },
];

// ---- utilidades de fecha (sin librerías) ----

export const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

export const aFecha = (iso) => {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d);
};

export const claveDia = (fecha) =>
  `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`;

export const hoyClave = () => claveDia(new Date());

// Completa los ceros que falten ('2027-1-9', '9:30'), para que una fecha cargada a las apuradas igual caiga en su día.
// El identificador sale de los datos: así no hay que inventar uno por fecha.
const dosCifras = (n) => String(n).padStart(2, '0');
const prolija = (e) => {
  const fecha = claveDia(aFecha(e.fecha));
  const [h, m = 0] = (e.hora ?? '').split(':');
  const hora = h && `${dosCifras(h)}:${dosCifras(m)}`;
  const ciudad = e.ciudad.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return { ...e, fecha, hora, id: [fecha, hora.replace(':', ''), ciudad].filter(Boolean).join('-') };
};

// Las fechas de ejemplo no pasan al historial: ahí van solo conciertos que existieron.
export const agenda = cargadas.map(prolija).filter((e) => !(e.ejemplo && e.fecha < hoyClave()));

export const ordenadas = (lista) => [...lista].sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));

export const proximas = (lista = agenda) => ordenadas(lista.filter((e) => e.fecha >= hoyClave()));
export const pasadas = (lista = agenda) => ordenadas(lista.filter((e) => e.fecha < hoyClave())).reverse();

export const pasaFiltro = (evento, filtro) => filtro === 'todos' || evento.tipo === filtro;

// Enlace de Google Maps para «Cómo llegar».
export const mapa = (e) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.lugar}, ${e.ciudad}`)}`;

// «Teatro, 21:00 h». Si de una fecha que viene falta algún dato, lo dice en lugar de callarlo.
export const lugarYHora = (e) => {
  const pasado = e.fecha < hoyClave();
  if (!pasado && !e.lugar && !e.hora) return 'Lugar y hora a confirmar';
  return [
    e.lugar || (!pasado && 'Lugar a confirmar'),
    pasado && !e.online && e.ciudad,
    e.hora ? `${e.hora} h${e.online ? ' de la Argentina' : ''}` : !pasado && 'hora a confirmar',
  ].filter(Boolean).join(', ');
};

// Archivo .ics para agendar la fecha en el calendario del teléfono o la computadora.
const enUtc = (fecha) => fecha.toISOString().replace(/[-:]|\.\d{3}/g, '');
const limpio = (texto) => texto.replace(/([\\;,])/g, '\\$1'); // en un .ics, coma y punto y coma separan datos
const renglon = (texto) => texto.match(/.{1,60}/gu).join('\r\n '); // y las líneas largas se cortan

// Con hora, dos horas de duración; sin hora confirmada, el día entero.
const horario = (e) => {
  if (!e.hora) {
    const siguiente = aFecha(e.fecha);
    siguiente.setDate(siguiente.getDate() + 1);
    const [desde, hasta] = [e.fecha, claveDia(siguiente)].map((d) => d.replaceAll('-', ''));
    return [`DTSTART;VALUE=DATE:${desde}`, `DTEND;VALUE=DATE:${hasta}`];
  }
  const inicio = new Date(`${e.fecha}T${e.hora}:00${e.huso ?? '-03:00'}`);
  const fin = new Date(inicio.getTime() + 2 * 60 * 60 * 1000);
  return [`DTSTART:${enUtc(inicio)}`, `DTEND:${enUtc(fin)}`];
};

export const textoIcs = (e) =>
  [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Matias Arriazu//Agenda//ES',
    'BEGIN:VEVENT',
    `UID:${e.id}@matiasarriazu`,
    `DTSTAMP:${enUtc(new Date())}`,
    ...horario(e),
    `SUMMARY:${limpio(e.titulo)}`,
    `LOCATION:${limpio([e.lugar, !e.online && e.ciudad].filter(Boolean).join(', '))}`,
    'END:VEVENT', 'END:VCALENDAR', '',
  ].map((l) => (l ? renglon(l) : l)).join('\r\n');

export const descargarIcs = (e) => {
  const url = URL.createObjectURL(new Blob([textoIcs(e)], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `matias-arriazu-${e.fecha}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
