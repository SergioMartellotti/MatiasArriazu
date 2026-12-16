// Proyectos y formaciones. `imagen` es el video de YouTube cuya miniatura ilustra la ficha
// (se puede reemplazar por una foto propia: poner `foto: 'img/archivo.jpg'` dentro de public/).
// Los videos de cada proyecto salen solos de videos.js (los que tienen `proyecto` igual al id).

export const proyectos = [
  {
    id: 'malena-azul',
    nombre: 'Malena Azul y Matías Arriazu',
    corto: 'Dúo con Malena Azul',
    imagen: 'UZFsxPRUotg',
    texto: [
      'Un dúo que recorre el folklore argentino con mucho espacio para la improvisación: El Zapateo de Ernesto Snajer, La trampera, Milonga negra, Malambo trunco.',
      'Se presentaron, entre otros lugares, en el ciclo En Casa de Americas Society.',
    ],
  },
  {
    id: 'guitarras-argentinas',
    nombre: 'Guitarras argentinas',
    corto: 'Con Marcelo Dellamea y Ernesto Snajer',
    imagen: 'C6rWzRUY3WE',
    texto: [
      'Marcelo Dellamea, Matías Arriazu y Ernesto Snajer son guitarristas de tres generaciones distintas. Juntos tocan chamamés, chacareras, zambas, tangos, milongas, huaynos y vidalas, desde la improvisación y sin perder el sonido de las raíces.',
      'En 2022 presentaron el concierto en el Auditorio Nacional del ex CCK, hoy Palacio Libertad, con Cecilia Pahl y Verónica Condomí como invitadas.',
    ],
  },
  {
    id: 'cecilia-pahl',
    nombre: 'Cecilia Pahl',
    corto: 'Canciones a dúo y Estampas argentinas',
    imagen: 'Hc_pLx_UpKs',
    texto: [
      'Una larga sociedad con la cantante Cecilia Pahl: Pliegos, Agua de mi sed y Cancioncitá de Sebastián Macchi, a guitarra y voz.',
      'En Estampas argentinas, junto a Ernesto Snajer, releen el repertorio académico argentino: Ginastera, López Buchardo, Guastavino y Gilardi.',
    ],
  },
  {
    id: 'trio',
    nombre: 'Mariano «Tiki» Cantero',
    corto: 'Dúo y trío',
    imagen: 'ZdZEBhV0gnk',
    texto: [
      'Con Tiki Cantero toca a dúo (Peteî po, Nitsuga Mangoré, Llegada) y formó su trío, primero con el contrabajista Flavio Romero.',
      'Hoy el trío suma a Federico Arreseygor. «Es un trío de los tres», dice Matías: empezó tocando su música y ahora cada uno trae temas propios.',
    ],
  },
  {
    id: 'ernesto-snajer',
    nombre: 'Ernesto Snajer',
    corto: 'De dos argentinos',
    imagen: 'u0Rt674Juxw',
    texto: [
      'Dos guitarras y un disco, De dos argentinos. Tocaron juntos en La Sala Federal y en el programa Notas de paso.',
    ],
  },
  {
    id: 'grazie-wirtti',
    nombre: 'Grazie Wirtti',
    corto: 'Caçador de infância',
    imagen: '_meHVrPYJyQ',
    texto: [
      'El dúo nació en Río de Janeiro con la cantora y compositora Grazie Wirtti. Su primer disco tuvo producción de Yamandu Costa y la participación de Milton Nascimento.',
      'Egberto Gismonti los escuchó en las redes, los invitó a su concierto en el CCK de Buenos Aires y después dirigió Caçador de infância, grabado en Alemania y editado por Carmo y ECM.',
    ],
  },
];

export const buscarProyecto = (id) => proyectos.find((p) => p.id === id);

// Con quién más compartió escenario (biografía).
export const escenarios = {
  argentina: ['Mercedes Sosa', 'Liliana Herrero', 'Teresa Parodi', 'Juan Falú', 'Nini Flores', 'Quique Sinesi'],
  brasil: ['Egberto Gismonti', 'Yamandu Costa', 'Arismar do Espírito Santo', 'Chico Batera', 'Rogério Souza'],
};
