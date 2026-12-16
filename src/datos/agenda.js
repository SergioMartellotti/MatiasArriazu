// Agenda de conciertos y cursos.
//
// IMPORTANTE: las fechas marcadas con `ejemplo: true` son de muestra, para ver cómo funciona el calendario.
// Hay que reemplazarlas por las fechas reales de Matías (o borrarlas). Mientras haya alguna, la página
// de agenda muestra un aviso y cada fecha lleva la marca «Fecha de ejemplo».
// Las dos fechas de 2022 son reales (Palacio Libertad, ex CCK) y quedan en el historial.
//
// Campos:
//   fecha: 'AAAA-MM-DD'   hora: '21:00'
//   tipo: 'concierto' | 'curso'
//   proyecto: id de proyectos.js, o 'solo' o 'cursos'
//   entradas: enlace para comprar o reservar (opcional)
//   online: true si es por videollamada (no muestra «Cómo llegar»)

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

export const agenda = [
  {
    id: 'curso-cierre-2026',
    fecha: '2026-12-18', hora: '19:00', tipo: 'curso', proyecto: 'cursos',
    titulo: 'Armonía e improvisación: última clase del año',
    lugar: 'Clase abierta por videollamada', ciudad: 'En línea', online: true, ejemplo: true,
  },
  {
    id: 'solo-formosa',
    fecha: '2026-12-20', hora: '21:00', tipo: 'concierto', proyecto: 'solo',
    titulo: 'Guitarra de 8 cuerdas, solo',
    lugar: 'Teatro de la ciudad', ciudad: 'Formosa', ejemplo: true,
  },
  {
    id: 'malena-caba-ene',
    fecha: '2027-01-09', hora: '21:30', tipo: 'concierto', proyecto: 'malena-azul',
    titulo: 'Malena Azul y Matías Arriazu',
    lugar: 'Club de música', ciudad: 'Buenos Aires', ejemplo: true,
  },
  {
    id: 'malena-resistencia',
    fecha: '2027-01-16', hora: '22:00', tipo: 'concierto', proyecto: 'malena-azul',
    titulo: 'Malena Azul y Matías Arriazu',
    lugar: 'Centro cultural', ciudad: 'Resistencia, Chaco', ejemplo: true,
  },
  {
    id: 'malena-corrientes',
    fecha: '2027-01-17', hora: '21:30', tipo: 'concierto', proyecto: 'malena-azul',
    titulo: 'Malena Azul y Matías Arriazu',
    lugar: 'Anfiteatro', ciudad: 'Corrientes', ejemplo: true,
  },
  {
    id: 'solo-rosario',
    fecha: '2027-01-23', hora: '21:00', tipo: 'concierto', proyecto: 'solo',
    titulo: 'Guitarra de 8 cuerdas, solo',
    lugar: 'Sala de conciertos', ciudad: 'Rosario, Santa Fe', ejemplo: true,
  },
  {
    id: 'malena-montevideo',
    fecha: '2027-02-06', hora: '21:00', tipo: 'concierto', proyecto: 'malena-azul',
    titulo: 'Malena Azul y Matías Arriazu',
    lugar: 'Sala de conciertos', ciudad: 'Montevideo, Uruguay', ejemplo: true,
  },
  {
    id: 'pahl-tucuman',
    fecha: '2027-02-20', hora: '21:00', tipo: 'concierto', proyecto: 'cecilia-pahl',
    titulo: 'Cecilia Pahl: Estampas argentinas',
    lugar: 'Teatro', ciudad: 'San Miguel de Tucumán', ejemplo: true,
  },
  {
    id: 'rearmonizacion-inicio',
    fecha: '2027-03-04', hora: '19:00', tipo: 'curso', proyecto: 'cursos',
    titulo: 'Curso de rearmonización: primera clase',
    lugar: 'Por videollamada', ciudad: 'En línea', online: true, ejemplo: true,
  },
  {
    id: 'malena-bariloche',
    fecha: '2027-03-12', hora: '21:00', tipo: 'concierto', proyecto: 'malena-azul',
    titulo: 'Malena Azul y Matías Arriazu: gira por el sur',
    lugar: 'Centro cultural', ciudad: 'San Carlos de Bariloche', ejemplo: true,
  },
  {
    id: 'malena-neuquen',
    fecha: '2027-03-13', hora: '21:00', tipo: 'concierto', proyecto: 'malena-azul',
    titulo: 'Malena Azul y Matías Arriazu: gira por el sur',
    lugar: 'Sala de conciertos', ciudad: 'Neuquén', ejemplo: true,
  },
  {
    id: 'malena-madryn',
    fecha: '2027-03-14', hora: '20:30', tipo: 'concierto', proyecto: 'malena-azul',
    titulo: 'Malena Azul y Matías Arriazu: gira por el sur',
    lugar: 'Teatro', ciudad: 'Puerto Madryn, Chubut', ejemplo: true,
  },
  {
    id: 'solo-cordoba',
    fecha: '2027-04-10', hora: '21:00', tipo: 'concierto', proyecto: 'solo',
    titulo: 'Guitarra de 8 cuerdas, solo',
    lugar: 'Sala de conciertos', ciudad: 'Córdoba', ejemplo: true,
  },

  // Fechas reales, ya pasadas
  {
    id: 'guitarras-argentinas-cck-2022',
    fecha: '2022-06-04', hora: '20:00', tipo: 'concierto', proyecto: 'guitarras-argentinas',
    titulo: 'Guitarras argentinas: Dellamea, Arriazu y Snajer',
    detalle: 'Con Cecilia Pahl y Verónica Condomí como invitadas.',
    lugar: 'Auditorio Nacional, Palacio Libertad (ex CCK)', ciudad: 'Buenos Aires',
    enlace: 'https://palaciolibertad.gob.ar/events/guitarras-argentinas-marcelo-dellamea-matias-arriazu-y-ernesto-snajer/',
  },
  {
    id: 'estampas-cck-2022',
    fecha: '2022-02-05', hora: '20:00', tipo: 'concierto', proyecto: 'cecilia-pahl',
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

export const ordenadas = (lista) => [...lista].sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));

export const proximas = (lista = agenda) => ordenadas(lista.filter((e) => e.fecha >= hoyClave()));
export const pasadas = (lista = agenda) => ordenadas(lista.filter((e) => e.fecha < hoyClave())).reverse();

export const pasaFiltro = (evento, filtro) => filtro === 'todos' || evento.tipo === filtro;

// Enlace de Google Maps para «Cómo llegar».
export const mapa = (e) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.lugar}, ${e.ciudad}`)}`;

// Archivo .ics para agendar la fecha en el calendario del teléfono o la computadora.
export const descargarIcs = (e) => {
  const [h, min] = (e.hora || '21:00').split(':').map(Number);
  const inicio = aFecha(e.fecha);
  inicio.setHours(h, min);
  const fin = new Date(inicio.getTime() + 2 * 60 * 60 * 1000);
  const f = (d) => `${claveDia(d).replaceAll('-', '')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
  const texto = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Matias Arriazu//Agenda//ES',
    'BEGIN:VEVENT',
    `UID:${e.id}@matiasarriazu`,
    `DTSTART:${f(inicio)}`,
    `DTEND:${f(fin)}`,
    `SUMMARY:${e.titulo}`,
    `LOCATION:${e.lugar}, ${e.ciudad}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${e.id}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
