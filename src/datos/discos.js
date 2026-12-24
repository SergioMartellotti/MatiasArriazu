// Discos. Las tapas salen de los videos de «disco completo» en YouTube (`video`).
// Cuando Matías mande las tapas en alta, guardarlas en public/img/ y poner `tapa: 'img/archivo.jpg'`.
// `archivo`: cuál de las miniaturas de YouTube trae la tapa entera. `zoom`: cuánto agrandarla para que llene el cuadrado.
// Año y sello quedan vacíos hasta confirmarlos con él.

export const discos = [
  {
    id: 'petei-po',
    titulo: 'Peteî po',
    de: 'Matías Arriazu',
    video: 'QDfEwGOQ3vI',
    archivo: 'sddefault',
    zoom: 1.4,
    texto: 'Su disco con la guitarra de ocho cuerdas al frente.',
  },
  {
    id: 'cacador',
    titulo: 'Caçador de infância',
    de: 'Grazie Wirtti y Matías Arriazu',
    sello: 'Carmo / ECM',
    video: '_meHVrPYJyQ',
    archivo: 'maxresdefault',
    texto: 'Dirigido por Egberto Gismonti y grabado en Alemania.',
  },
  {
    id: 'de-dos-argentinos',
    titulo: 'De dos argentinos',
    de: 'Ernesto Snajer y Matías Arriazu',
    video: '9te6_dGq7Oc',
    archivo: 'sddefault',
    zoom: 1.01,
    texto: 'Dos guitarras sobre el folklore argentino.',
  },
  {
    id: 'estampas',
    titulo: 'Estampas argentinas',
    de: 'Cecilia Pahl con Matías Arriazu y Ernesto Snajer',
    video: 'R4vbMWaKq-k',
    archivo: 'maxresdefault',
    texto: 'Canciones de Ginastera, López Buchardo, Guastavino y Gilardi.',
  },
];

// Discos de otros músicos en los que toca Matías (datos de Discogs, diciembre de 2026).
// En la página salen ordenados del más nuevo al más viejo. Para sumar uno, copiar un bloque.
//   en: el papel o el tema en el que toca   formato: solo si no es CD
export const participaciones = [
  { anio: 2022, artista: 'Raphael Gimenes', titulo: 'A Tongue Full of Suns', en: 'En «The Painter»', sello: 'One World Records', formato: 'Vinilo' },
  { anio: 2016, artista: 'Grazie Wirtti', titulo: 'Tunguele', en: 'En «Memórias de Valparaíso»', sello: 'Edición independiente' },
  { anio: 2013, artista: 'Grupo LiberTango', titulo: 'Tangos hermanos', en: 'En «Si Buenos Aires no fuera así»', sello: 'Mills' },
  { anio: 2010, artista: 'Varios artistas', titulo: 'Un tributo a Os Mutantes: El justiciero cha cha cha', en: 'En «Beija-me, amor»', sello: 'UltraPop / Allegro' },
  { anio: 2009, artista: 'Carlos Aguirre', titulo: 'La música del agua', en: 'En «Leyenda»', sello: 'Shagrada Medra' },
  { anio: 2008, artista: 'Liliana Herrero', titulo: 'Igual a mi corazón', en: 'Guitarra y voz', sello: 'Sony Music' },
  { anio: 2006, artista: 'Teresa Parodi y Liliana Herrero', titulo: 'Música en el Salón Blanco', en: 'Guitarra', sello: 'Canal 7', formato: 'DVD' },
];
