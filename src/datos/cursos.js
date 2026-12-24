// Cursos y material de estudio.
// Modalidad, duración y fechas de las ediciones pasadas salen de las descripciones de los dos videos de presentación
// (publicados por Matías en febrero y noviembre de 2026). PROVISORIO: `temas`, próximas fechas y aranceles, a confirmar con él.
// `abierto`: ponerlo en true cuando haya inscripción; el botón pasa a decir «Quiero anotarme».
// `presentacion` es el video en el que Matías cuenta el curso (mismos campos que en videos.js). `imagen` es la foto que se
// ve antes de darle play: un fotograma de un episodio de Armonía en casa, porque los de estos dos videos salen mal cortados.

export const cursos = [
  {
    id: 'armonia-improvisacion',
    nombre: 'Armonía e improvisación',
    abierto: false,
    estado: 'Próxima edición a confirmar',
    texto: 'Cómo se construyen los acordes, cómo se encadenan y cómo se improvisa sobre ellos, con ejemplos en la guitarra.',
    temas: ['Arpegios y acordes extendidos', 'Estructuras constantes', 'Modos y escala alterada', 'Improvisación sobre folklore y standards'],
    detalles: 'Cuatro encuentros de dos horas, por Zoom. La edición anterior empezó en marzo de 2026.',
    presentacion: { id: 'smyFpxF9jZs', titulo: 'Presentación del curso de armonía e improvisación', vertical: true, duracion: '1:22', imagen: { id: 'VXIZHzOducA', cuadro: 2 } },
  },
  {
    id: 'rearmonizacion',
    nombre: 'Rearmonización',
    abierto: false,
    estado: 'Próxima edición a confirmar',
    texto: 'Un curso dedicado a cambiar la armonía de una melodía conocida sin perderla: sustituciones, fundamentales y color.',
    temas: ['Búsqueda estadística de las fundamentales', 'Escalas simétricas y octafónica', 'Sustituciones', 'Rearmonizar zambas, chacareras y standards'],
    detalles: 'Matías lo presentó en este vivo de noviembre de 2026.',
    presentacion: { id: 'Iwpvuj-ZGOE', titulo: 'Presentación del curso de rearmonización', duracion: '1:30:50', imagen: { id: '-nbyJFT9Jvc', cuadro: 2 } },
  },
];

export const material = {
  nombre: 'Libro de armonía y e-books',
  texto: 'El material escrito de Matías para estudiar por cuenta propia. Se consigue escribiéndole directamente.',
  detalles: 'Títulos, formato y precio: a confirmar.',
};
