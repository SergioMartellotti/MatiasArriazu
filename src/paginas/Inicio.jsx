import Carrusel from '../componentes/Carrusel.jsx';
import { FilaFecha, SinFechas, hayEjemplos } from '../componentes/Calendario.jsx';
import { Miniatura, TarjetaVideo } from '../componentes/Video.jsx';
import { proximas } from '../datos/agenda.js';
import { proyectos } from '../datos/proyectos.js';
import { discos } from '../datos/discos.js';
import { entrevista } from '../datos/sitio.js';
import { buscarVideo, imagenDe, videos } from '../datos/videos.js';
import { enlace } from '../ruta.js';
import { conCursivas, fotoWebp, Tapa } from './comun.jsx';

const diapositivas = [
  {
    id: 'portada',
    tipo: 'foto',
    foto: fotoWebp('portada-youtube'),
    // En el celular parado va un recorte vertical de la misma foto, centrado en la cara.
    fotoMovil: fotoWebp('portada-youtube-movil'),
    // Un poco más grande que la pantalla y corrida a la derecha, para que el nombre no le tape la cara.
    ancho: '113%',
    posicion: '0% 35%',
    posicionMovil: '50% 30%',
    titulo: 'Matías Arriazu',
    texto: 'Guitarrista de ocho cuerdas, compositor y arreglador. Folklore argentino, jazz y música del Brasil.',
    principal: { texto: 'Ver la agenda', href: enlace('agenda') },
    secundario: { texto: 'Ver videos', href: enlace('videos') },
  },
  {
    id: 'armonia',
    tipo: 'ocre',
    imagen: imagenDe(buscarVideo('-nbyJFT9Jvc'), 'maxres'),
    titulo: 'Escala octafónica',
    texto: conCursivas('Episodio 3 de *Armonía en casa*, la serie en la que Matías explica, con la guitarra en la mano, recursos de armonía para tocar, arreglar y componer.'),
    principal: { texto: 'Ver el episodio', href: enlace('videos', { v: '-nbyJFT9Jvc' }) },
    secundario: { texto: 'Cursos de armonía', href: enlace('cursos') },
  },
  {
    id: 'malena-azul',
    tipo: 'retrato',
    foto: fotoWebp('duo-malena-azul'),
    alt: 'Malena Azul y Matías Arriazu sentados en el umbral de una puerta pintada, cada uno con su instrumento.',
    posicion: '50% 53%',
    posicionMovil: '50% 46%',
    titulo: 'Malena Azul y Matías Arriazu',
    texto: conCursivas('Folklore argentino a dúo: *El Zapateo*, *La trampera*, *Milonga negra*, *Malambo trunco*.'),
    principal: { texto: 'Conocer el dúo', href: enlace('proyectos/malena-azul') },
    secundario: { texto: 'Próximas fechas', href: enlace('agenda') },
  },
];

// Un video de Matías solo y tres shorts: folklore, Brasil y jazz. En el celular queda solo el primero.
const solo = buscarVideo('JAR52TtbAZA');
const cortos = ['DfySSb2dKos', 'E-PCgj5zprI', 'cK1b0HBz4S0'].map(buscarVideo);
const episodios = videos.filter((v) => v.serie).sort((a, b) => a.episodio - b.episodio);

function Cabeza({ titulo, href, accion }) {
  return (
    <div className="seccion-cabeza">
      <h2>{titulo}</h2>
      <a className="enlace" href={href}><span>{accion}</span></a>
    </div>
  );
}

export default function Inicio() {
  const fechas = proximas().slice(0, 4);

  return (
    <>
      <Carrusel diapositivas={diapositivas} />

      <section className="franja-papel presentacion">
        <div className="presentacion-foto">
          <img {...fotoWebp('retrato-pared-verde')} sizes="(max-width: 860px) 100vw, 56vw" alt="Matías Arriazu de pie junto a una pared de molduras verdes, con su guitarra de ocho cuerdas apoyada al lado." loading="lazy" />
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
            <footer>En una entrevista de {entrevista.medio}, {entrevista.fecha}.</footer>
          </blockquote>
          <a className="boton" href={enlace('biografia')}>Leer la biografía</a>
        </div>
      </section>

      <section className="franja franja-papel fechas">
        <div className="fechas-cabeza">
          <h2>Próximas fechas</h2>
          {hayEjemplos && <p className="marca-ejemplo">Son fechas de ejemplo, hasta cargar las reales.</p>}
          <a className="enlace" href={enlace('agenda')}><span>Ver la agenda completa</span></a>
        </div>
        {fechas.length ? (
          <ul className="lista-fechas">
            {fechas.map((e) => <li key={e.id}><FilaFecha e={e} /></li>)}
          </ul>
        ) : (
          <SinFechas />
        )}
      </section>

      <section className="franja franja-ocre armonia-portada">
        <div className="armonia-cabeza">
          <h2>Armonía en casa</h2>
          <div>
            <p>
              En su canal, Matías desarma un recurso por episodio: arpegios extendidos, la búsqueda de las fundamentales, la escala octafónica. Además dicta cursos de armonía e improvisación.
            </p>
            <div className="acciones">
              <a className="boton" href={enlace('cursos')}>Ver los cursos</a>
              <a className="enlace" href={enlace('videos', { c: 'armonia' })}><span>Todos los episodios</span></a>
            </div>
          </div>
        </div>
        <ol className="episodios">
          {episodios.map((v) => (
            <li key={v.id}>
              <a href={enlace('videos', { v: v.id })} className="episodio">
                <Miniatura video={v} medidas="(max-width: 600px) 92vw, 440px" />
                <span className="episodio-titulo">{v.titulo}</span>
                <span className="episodio-numero">Episodio {v.episodio}, {v.duracion} minutos</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="franja franja-petroleo">
        <Cabeza titulo="Proyectos" href={enlace('proyectos')} accion="Ver los proyectos" />
        <ul className="grilla-proyectos">
          {proyectos.map((p) => (
            <li key={p.id}>
              <a className="tarjeta-proyecto" href={enlace(`proyectos/${p.id}`)}>
                <Miniatura video={buscarVideo(p.imagen)} medidas="(max-width: 600px) 92vw, (max-width: 1080px) 46vw, 440px" />
                <span className="tarjeta-proyecto-nombre">{p.nombre}</span>
                <span className="tarjeta-proyecto-corto">{p.corto}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="franja franja-tinta">
        <Cabeza titulo="Videos" href={enlace('videos')} accion={`Ver los ${videos.length} videos`} />
        <ul className="mosaico">
          <li><TarjetaVideo video={solo} medidas="(max-width: 1080px) 92vw, 640px" /></li>
          {cortos.map((v) => <li key={v.id}><TarjetaVideo video={v} parada medidas="(max-width: 1080px) 30vw, 210px" /></li>)}
        </ul>
      </section>

      <section className="franja franja-papel">
        <Cabeza titulo="Discos" href={enlace('discos')} accion="Ver la discografía" />
        <ul className="grilla-discos">
          {discos.map((d) => (
            <li key={d.id}>
              <a href={enlace(`discos/${d.id}`)} className="disco-mini">
                <Tapa disco={d} />
                <cite className="disco-titulo">{d.titulo}</cite>
                <span className="disco-de">{d.de}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
