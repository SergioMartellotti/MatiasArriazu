// Videos del sitio. Todos son de YouTube: `id` es el código que aparece en youtube.com/watch?v=CÓDIGO.
// `vertical: true` marca los shorts (se ven en formato 9:16).
// `canal` va solo cuando el video no está en el canal de Matías.
// `proyecto` lo vincula con una ficha de proyectos.js.
// Para sumar un video: copiar una línea, cambiar el id y el título. El orden de la lista es el orden en el sitio.

export const categorias = [
  { id: 'armonia', nombre: 'Armonía en casa' },
  { id: 'encuentros', nombre: 'Dúos, tríos y encuentros' },
  { id: 'solo', nombre: 'Guitarra sola' },
  { id: 'microclases', nombre: 'Microclases' },
  { id: 'charlas', nombre: 'Charlas' },
];

export const videos = [
  // Armonía en casa (la serie de su canal)
  { id: '-nbyJFT9Jvc', titulo: 'Escala octafónica', serie: 'Armonía en casa', episodio: 3, categoria: 'armonia', duracion: '6:17' },
  { id: 'B11u0tK0BdU', titulo: 'Búsqueda estadística de las fundamentales', serie: 'Armonía en casa', episodio: 2, categoria: 'armonia', duracion: '10:47', bajada: '¿Acaso la mejor técnica de rearmonización?' },
  { id: 'VXIZHzOducA', titulo: 'Arpegios extendidos', serie: 'Armonía en casa', episodio: 1, categoria: 'armonia', duracion: '9:45' },

  // Dúos, tríos y encuentros
  { id: 'UZFsxPRUotg', titulo: 'El Zapateo', con: 'Malena Azul y Matías Arriazu', autor: 'Ernesto Snajer', categoria: 'encuentros', proyecto: 'malena-azul', duracion: '1:18' },
  { id: '8V2IcVgoOX8', titulo: 'La trampera', con: 'Malena Azul y Matías Arriazu', categoria: 'encuentros', proyecto: 'malena-azul', canal: 'Americas Society' },
  { id: 'YoRSTxZEWi0', titulo: 'Malambo trunco', con: 'Malena Azul y Matías Arriazu', categoria: 'encuentros', proyecto: 'malena-azul', vertical: true },
  { id: 'jT_xfavLy1o', titulo: 'Milonga negra', con: 'Malena Azul y Matías Arriazu', categoria: 'encuentros', proyecto: 'malena-azul', vertical: true },
  { id: '22r5M-woaRg', titulo: 'Alquimista', con: 'Malena Azul, Ramiro Farb y Matías Arriazu', categoria: 'encuentros', proyecto: 'malena-azul', vertical: true },
  { id: 'C6rWzRUY3WE', titulo: 'La carpera', con: 'Arriazu, Dellamea, Snajer', categoria: 'encuentros', proyecto: 'guitarras-argentinas', canal: 'Marcelo Dellamea' },
  { id: 'LJjSaN8Ts5c', titulo: 'Mboy Tatá', con: 'Arriazu, Dellamea, Snajer', categoria: 'encuentros', proyecto: 'guitarras-argentinas', canal: 'Marcelo Dellamea' },
  { id: 'wLsE19xymYM', titulo: 'Guitarras argentinas, concierto completo', con: 'Marcelo Dellamea, Matías Arriazu y Ernesto Snajer', categoria: 'encuentros', proyecto: 'guitarras-argentinas', canal: 'Palacio Libertad' },
  { id: 'Km0iPusm6O8', titulo: 'Jujeña', con: 'Cecilia Pahl con Arriazu, Dellamea y Snajer', categoria: 'encuentros', proyecto: 'cecilia-pahl', canal: 'Cecilia Pahl' },
  { id: 'Hc_pLx_UpKs', titulo: 'Pliegos', con: 'Cecilia Pahl y Matías Arriazu', categoria: 'encuentros', proyecto: 'cecilia-pahl', canal: 'Cecilia Pahl' },
  { id: 'nZ0yyLhgKT4', titulo: 'Cancioncitá', con: 'Cecilia Pahl y Matías Arriazu', autor: 'Sebastián Macchi', categoria: 'encuentros', proyecto: 'cecilia-pahl', canal: 'Cecilia Pahl' },
  { id: 'DZIkFEnrQXo', titulo: 'Agua de mi sed', con: 'Cecilia Pahl y Matías Arriazu', categoria: 'encuentros', proyecto: 'cecilia-pahl', canal: 'Cecilia Pahl' },
  { id: '29cgiN83WXs', titulo: 'Nitsuga Mangoré', con: 'Matías Arriazu y Tiki Cantero', categoria: 'encuentros', proyecto: 'trio', canal: 'Siesta' },
  { id: 'thG8nEeuv5c', titulo: 'Peteî po', con: 'Matías Arriazu y Tiki Cantero', categoria: 'encuentros', proyecto: 'trio', canal: 'Siesta' },
  { id: 'MS8o6OM3ATA', titulo: 'Llegada', con: 'Matías Arriazu y Tiki Cantero', categoria: 'encuentros', proyecto: 'trio', canal: 'Siesta' },
  { id: 'ZdZEBhV0gnk', titulo: 'Refugio del alba', con: 'Matías Arriazu Trío', categoria: 'encuentros', proyecto: 'trio', canal: 'Siesta' },
  { id: 'u0Rt674Juxw', titulo: 'Tereré on the rocks', con: 'Ernesto Snajer y Matías Arriazu', categoria: 'encuentros', proyecto: 'ernesto-snajer', canal: 'Palacio Libertad' },
  { id: 'YS5EgquQwug', titulo: 'El zapatraca', con: 'Ernesto Snajer y Matías Arriazu', categoria: 'encuentros', proyecto: 'ernesto-snajer', canal: 'Palacio Libertad' },
  { id: '_meHVrPYJyQ', titulo: 'Caçador de infância, en vivo', con: 'Grazie Wirtti y Matías Arriazu', categoria: 'encuentros', proyecto: 'grazie-wirtti', canal: 'Grazie Wirtti' },
  { id: 'ETNBae1EPgs', titulo: 'Iararê', con: 'Egberto Gismonti, Grazie Wirtti y Matías Arriazu', categoria: 'encuentros', proyecto: 'grazie-wirtti', canal: 'Grazie Wirtti' },
  { id: 'z-eWQlTwWc4', titulo: 'Som em 4 Tempos', con: 'Matías Arriazu y Graziela Wirtti', categoria: 'encuentros', proyecto: 'grazie-wirtti', canal: 'SOMem4TEMPOS' },
  { id: 'znb2K2O1c8s', titulo: 'Chacarera del taita', con: 'Matías Arriazu y Marcelo Müller', categoria: 'encuentros', duracion: '5:41' },
  { id: 'xQBueYiAQb0', titulo: 'Zamba del arribeño', con: 'Liliana Herrero con Matías Arriazu', categoria: 'encuentros', canal: 'SMusicArgentina' },
  { id: 'XnhFgk__2Vw', titulo: 'Pedro Canoero', con: 'SurdelSur Ensamble con Teresa Parodi y Matías Arriazu', autor: 'Teresa Parodi', categoria: 'encuentros', canal: 'SurdelSur Ensamble' },
  { id: 'Vvsi6fWyDa8', titulo: 'Rúa Itaipava', con: 'Matías Arriazu y SurdelSur Ensamble', categoria: 'encuentros', canal: 'Siesta' },
  { id: 'jUvTRWKSZxs', titulo: 'Donde quiera que estés', con: 'Quique Sinesi y Matías Arriazu', categoria: 'encuentros', canal: 'Siesta' },
  { id: 'OXjnuQzO2AM', titulo: 'Malambo', con: 'Rodrigo Bauzá y Matías Arriazu', categoria: 'encuentros', canal: 'Rodrigo Bauzá' },
  { id: 'jCHv26nfBWw', titulo: 'En el Cecual', con: 'Nini Flores, Matías Arriazu y Mauricio Bernal', categoria: 'encuentros', canal: 'Arte Resistencia' },

  // Guitarra sola
  { id: 'JAR52TtbAZA', titulo: 'Danza frigia', categoria: 'solo', duracion: '2:12' },
  { id: 'TnQp72yFmW4', titulo: 'Solo sobre Spain', categoria: 'solo', duracion: '1:09' },
  { id: 'DfySSb2dKos', titulo: 'Chacarera del 55', autor: 'Hermanos Núñez', categoria: 'solo', vertical: true },
  { id: 'E-PCgj5zprI', titulo: 'Carinhoso', autor: 'Pixinguinha', categoria: 'solo', vertical: true },
  { id: '5COPzNCiCpU', titulo: 'Corralera', categoria: 'solo', vertical: true },
  { id: 'cK1b0HBz4S0', titulo: 'Darn That Dream', categoria: 'solo', vertical: true },
  { id: 'C3d6oERPVGo', titulo: 'All the Things You Are', categoria: 'solo', vertical: true },
  { id: 'Ywpk-uCO5KE', titulo: 'Cheroque', categoria: 'solo', vertical: true },
  { id: 'Wf6z_3bHKp4', titulo: 'Caracol', categoria: 'solo', vertical: true },
  { id: 'DbRfD8W0VlA', titulo: 'Plateado', categoria: 'solo', vertical: true },
  { id: 'O5oGPwMY3Pw', titulo: 'Pedacito de río', categoria: 'solo', vertical: true },
  { id: '3qVxwqu2ARo', titulo: 'Summer Indian', categoria: 'solo', vertical: true },
  { id: 'QB4ek2144Lg', titulo: 'Nineteen', categoria: 'solo', vertical: true },
  { id: 'b8xWZq6_Bhg', titulo: 'Trunca', categoria: 'solo', vertical: true },
  { id: 'lLvBFmE65Ww', titulo: 'Groove a la Sylvain Luc', categoria: 'solo', vertical: true },
  { id: 'CAHqGNXsaQE', titulo: 'Canción chiquita', categoria: 'solo', duracion: '2:10' },

  // Microclases (shorts con un recurso por video)
  { id: '1CJvIQX_Dtc', titulo: 'Repiques y variaciones de chacarera y zamba', categoria: 'microclases', duracion: '1:11' },
  { id: '8lyRzuOkDnM', titulo: 'Estructuras constantes', categoria: 'microclases', vertical: true },
  { id: 'Ij1qNDDTDt0', titulo: 'Ejercicio de modulación en 5/8', categoria: 'microclases', vertical: true },
  { id: 'iIvl_xzMEy8', titulo: 'Ejercicios de arpegios extendidos', categoria: 'microclases', vertical: true },
  { id: 'lwDiMc-y05Q', titulo: 'Arpegios extendidos', categoria: 'microclases', vertical: true },
  { id: '_4MLR3olyZA', titulo: 'Patrón sobre la escala alterada', categoria: 'microclases', vertical: true },
  { id: '3xMq6u-oDA8', titulo: 'Modo lidio', categoria: 'microclases', vertical: true },
  { id: 'pyTgmQazLjg', titulo: 'Acordes extendidos', categoria: 'microclases', vertical: true },

  // Charlas
  { id: 'ei_uMXOLBGg', titulo: 'Escalas, armonía y arreglos: cómo piensa la guitarra', con: 'Charla con Hugo Navarro', categoria: 'charlas', canal: 'Hugo Navarro' },
  { id: 'glbX6ZpI3OY', titulo: 'Notas de paso', con: 'Con Ernesto Snajer', categoria: 'charlas', canal: 'Canal á' },
  { id: 'bvvzzsW9n7Q', titulo: 'Guitarras de 8 cuerdas', con: 'Con Jesús Amaya', categoria: 'charlas', canal: 'Jesús Amaya' },
  { id: '6CmUSQMnjbs', titulo: 'Testimonios artísticos', con: 'Teatro Dante, Casilda, 2026', categoria: 'charlas', canal: 'Teatro Dante' },
];

export const buscarVideo = (id) => videos.find((v) => v.id === id);

export const miniatura = (id, calidad = 'hqdefault') => `https://i.ytimg.com/vi/${id}/${calidad}.jpg`;

export const enYouTube = (v) => (v.vertical ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`);

// Título completo para listas y lectores de pantalla.
export const tituloCompleto = (v) => (v.serie ? `${v.serie}: ${v.titulo}` : v.titulo);

export const creditos = (v) => {
  const partes = [];
  if (v.serie) partes.push(`Episodio ${v.episodio}`);
  if (v.con) partes.push(v.con);
  else if (!v.serie) partes.push('Matías Arriazu');
  if (v.autor) partes.push(`de ${v.autor}`);
  return partes.join(', ');
};
