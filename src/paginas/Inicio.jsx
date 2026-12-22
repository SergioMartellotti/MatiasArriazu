import Carrusel from '../componentes/Carrusel.jsx';
import { Evento } from '../componentes/Calendario.jsx';
import { Miniatura, TarjetaVideo } from '../componentes/Video.jsx';
import { proximas } from '../datos/agenda.js';
import { proyectos } from '../datos/proyectos.js';
import { discos } from '../datos/discos.js';
import { buscarVideo, miniatura, videos } from '../datos/videos.js';
import { enlace } from '../ruta.js';
import { fotoWebp, Tapa } from './comun.jsx';

const diapositivas = [
  {
    id: 'portada',
    tipo: 'foto',
    foto: fotoWebp('portada-youtube'),
    // En el celular parado va un recorte vertical de la misma foto, centrado en la cara.
    fotoMovil: fotoWebp('portada-youtube-movil'),
    posicion: '50% 35%',
    posicionMovil: '50% 30%',
    titulo: 'Matías Arriazu',
    texto: 'Guitarrista de ocho cuerdas, compositor y arreglador. Del folklore del litoral al jazz, con la improvisación como lugar de encuentro.',
    botones: [
      { texto: 'Ver la agenda', href: enlace('agenda'), principal: true },
      { texto: 'Ver videos', href: enlace('videos') },
    ],
  },
  {
    id: 'armonia',
    tipo: 'ocre',
    antetitulo: 'Armonía en casa',
    imagen: miniatura('-nbyJFT9Jvc', 'maxresdefault'),
    titulo: 'Escala octafónica',
    texto: 'Episodio 3 de la serie en la que Matías explica, con la guitarra en la mano, recursos de armonía para tocar, arreglar y componer.',
    botones: [
      { texto: 'Ver el episodio', href: enlace('videos', { v: '-nbyJFT9Jvc' }), principal: true },
      { texto: 'Cursos de armonía', href: enlace('cursos') },
    ],
  },
  {
    id: 'malena-azul',
    tipo: 'retrato',
    foto: fotoWebp('duo-malena-azul'),
    alt: 'Malena Azul y Matías Arriazu sentados en el umbral de una puerta pintada, cada uno con su instrumento.',
    posicion: '50% 53%',
    posicionMovil: '50% 46%',
    antetitulo: 'Dúo',
    titulo: 'Malena Azul y Matías Arriazu',
    texto: 'Folklore argentino a dúo, con mucho espacio para improvisar: El Zapateo, La trampera, Milonga negra, Malambo trunco.',
    botones: [
      { texto: 'Ver el dúo', href: enlace('proyectos/malena-azul'), principal: true },
      { texto: 'Próximas fechas', href: enlace('agenda') },
    ],
  },
];

function Encabezado({ titulo, href, accion }) {
  return (
    <div className="seccion-cabeza">
      <h2>{titulo}</h2>
      {href && <a className="enlace-simple" href={href}>{accion}</a>}
    </div>
  );
}

export default function Inicio() {
  const fechas = proximas().slice(0, 3);
  const episodios = videos.filter((v) => v.serie).sort((a, b) => a.episodio - b.episodio);
  // El primero es de Matías solo: en el celular se ve solo ese (el proyecto que se ve es el dúo).
  const ultimos = ['JAR52TtbAZA', 'UZFsxPRUotg', 'Km0iPusm6O8', 'TnQp72yFmW4'].map(buscarVideo);

  return (
    <>
      <Carrusel diapositivas={diapositivas} />

      <section className="franja franja-papel presentacion">
        <div className="presentacion-foto">
          <img {...fotoWebp('retrato-pared-verde')} sizes="(max-width: 860px) 100vw, 42vw" alt="Matías Arriazu de pie junto a una pared de molduras verdes, con su guitarra de ocho cuerdas apoyada al lado." loading="lazy" />
        </div>
        <div className="presentacion-texto">
          <h2>Nació en Formosa y toca la guitarra de ocho cuerdas</h2>
          <p className="entrada">
            Matías Arriazu es guitarrista, compositor y arreglador, y uno de los referentes actuales de su instrumento. Viene del folklore, pasó por Río de Janeiro y hoy vive en Buenos Aires.
          </p>
          <p>
            Compartió escenario con Mercedes Sosa, Liliana Herrero, Teresa Parodi, Juan Falú y Yamandu Costa. Grabó con Grazie Wirtti un disco dirigido por Egberto Gismonti para Carmo y ECM.
          </p>
          <blockquote className="cita">
            <p>«Los sentimientos no tienen género.»</p>
          </blockquote>
          <a className="boton boton-tinta" href={enlace('biografia')}>Leer la biografía</a>
        </div>
      </section>

      <section className="franja franja-papel franja-pegada">
        <div className="contenedor">
          <Encabezado titulo="Próximas fechas" href={enlace('agenda')} accion="Ver la agenda completa" />
          <div className="lista-eventos">
            {fechas.map((e) => <Evento key={e.id} e={e} compacto />)}
          </div>
        </div>
      </section>

      <section className="franja franja-ocre armonia-portada">
        <div className="contenedor armonia-grilla">
          <div className="armonia-texto">
            <p className="marca-serie">Armonía en casa</p>
            <h2>La armonía, explicada en la guitarra</h2>
            <p>
              En su canal, Matías desarma un recurso por episodio: arpegios extendidos, la búsqueda de las fundamentales, la escala octafónica. Además dicta cursos de armonía e improvisación.
            </p>
            <div className="botonera">
              <a className="boton boton-tinta" href={enlace('cursos')}>Ver los cursos</a>
              <a className="boton boton-borde-tinta" href={enlace('videos', { c: 'armonia' })}>Todos los episodios</a>
            </div>
          </div>
          <ol className="episodios">
            {episodios.map((v) => (
              <li key={v.id}>
                <a href={enlace('videos', { v: v.id })} className="episodio">
                  <Miniatura video={v} />
                  <span className="episodio-numero">Episodio {v.episodio}</span>
                  <span className="episodio-titulo">{v.titulo}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="franja franja-tinta">
        <div className="contenedor">
          <Encabezado titulo="Proyectos" href={enlace('proyectos')} accion="Ver todos los proyectos" />
          <ul className="grilla-proyectos">
            {proyectos.map((p) => (
              <li key={p.id}>
                <a className="tarjeta-proyecto" href={enlace(`proyectos/${p.id}`)}>
                  <Miniatura video={{ id: p.imagen }} />
                  <span className="tarjeta-proyecto-nombre">{p.nombre}</span>
                  <span className="tarjeta-proyecto-corto">{p.corto}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="franja franja-tinta franja-pegada">
        <div className="contenedor">
          <Encabezado titulo="Videos" href={enlace('videos')} accion={`Ver los ${videos.length} videos`} />
          <ul className="grilla-videos">
            {ultimos.map((v) => (
              <li key={v.id}><TarjetaVideo video={v} /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="franja franja-papel">
        <div className="contenedor">
          <Encabezado titulo="Discos" href={enlace('discos')} accion="Ver la discografía" />
          <ul className="grilla-discos">
            {discos.map((d) => (
              <li key={d.id}>
                <a href={enlace('discos')} className="disco-mini">
                  <Tapa disco={d} />
                  <span className="disco-titulo">{d.titulo}</span>
                  <span className="disco-de">{d.de}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
