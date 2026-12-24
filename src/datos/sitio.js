// Datos generales del sitio.

export const sitio = {
  nombre: 'Matías Arriazu',
  // Falta el correo de Matías: mientras esté vacío, el formulario de contacto avisa y ofrece Instagram.
  correo: '',
  // Falta: número de WhatsApp para consultas por cursos (formato internacional sin +, por ejemplo 5491112345678).
  whatsapp: '',
  redes: [
    { id: 'youtube', nombre: 'YouTube', usuario: '@matiasarriazu', url: 'https://www.youtube.com/@matiasarriazu' },
    { id: 'instagram', nombre: 'Instagram', usuario: '@matias.arriazu', url: 'https://www.instagram.com/matias.arriazu/' },
  ],
};

// Entrevista citada en la biografía.
export const entrevista = {
  medio: 'Ñe’ẽ Porã',
  autor: 'Paulo Ferreyra',
  fecha: 'febrero de 2025',
  url: 'https://www.xn--eepora-vwa.com.ar/2025/02/matias-arriazu-el-lenguaje-de-la-musica.html',
};

// Páginas del menú inferior. Las que tienen `movil: true` tienen botón propio en el teléfono;
// las demás quedan en «Más».
export const paginas = [
  { id: '', nombre: 'Inicio', icono: 'inicio', movil: true },
  { id: 'biografia', nombre: 'Biografía', icono: 'persona' },
  { id: 'agenda', nombre: 'Agenda', icono: 'calendario', movil: true },
  { id: 'videos', nombre: 'Videos', icono: 'play', movil: true },
  { id: 'proyectos', nombre: 'Proyectos', icono: 'grupo' },
  { id: 'discos', nombre: 'Discos', icono: 'disco' },
  { id: 'cursos', nombre: 'Cursos', icono: 'libro', movil: true },
  { id: 'contacto', nombre: 'Contacto', icono: 'sobre' },
];
