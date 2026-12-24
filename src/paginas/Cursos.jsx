import { Cabecera } from '../componentes/Marco.jsx';
import Tira from '../componentes/Tira.jsx';
import { VideoIncrustado } from '../componentes/Video.jsx';
import { cursos, material } from '../datos/cursos.js';
import { videos } from '../datos/videos.js';
import { enlace } from '../ruta.js';

const episodios = videos.filter((v) => v.serie).sort((a, b) => a.episodio - b.episodio);
const microclases = videos.filter((v) => v.categoria === 'microclases' && v.vertical);

function Curso({ c }) {
  return (
    <article id={`cursos-${c.id}`} className="curso">
      <VideoIncrustado video={c.presentacion} medidas="(max-width: 860px) 92vw, 650px" />
      <h2>{c.nombre}</h2>
      <p>{c.texto}</p>
      <ul className="curso-temas">
        {c.temas.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <p className="curso-detalles">{c.detalles}</p>
      <div className="acciones">
        <a className="boton" href={enlace('contacto', { motivo: 'cursos', curso: c.id })}>
          {c.abierto ? 'Quiero anotarme' : 'Avisarme cuando abra'}
        </a>
        <p className="curso-estado">{c.estado}</p>
      </div>
    </article>
  );
}

export default function Cursos() {
  return (
    <>
      <Cabecera titulo="Cursos" bajada="Armonía e improvisación para guitarristas y músicos de cualquier instrumento." tono="ocre" />

      <section className="franja franja-papel" aria-label="Cursos y material">
        <div className="cursos">
          {cursos.map((c) => <Curso key={c.id} c={c} />)}
        </div>
        <article id="cursos-material" className="curso-material">
          <h2>{material.nombre}</h2>
          <div>
            <p>{material.texto}</p>
            <p className="curso-detalles">{material.detalles}</p>
          </div>
          <a className="boton" href={enlace('contacto', { motivo: 'material' })}>Pedir el material</a>
        </article>
      </section>

      <section className="franja franja-ocre">
        <div className="armonia-cabeza">
          <h2>Armonía en casa</h2>
          <p>La serie gratuita del canal de Matías: un recurso por episodio, explicado en la guitarra. Es una buena forma de conocer cómo enseña antes de anotarse en un curso.</p>
        </div>
        <ol className="episodios">
          {episodios.map((v) => (
            <li key={v.id} className="episodio">
              <VideoIncrustado video={v} medidas="(max-width: 860px) 92vw, 440px" />
              <h3 className="episodio-titulo">{v.titulo}</h3>
              <p className="episodio-numero">Episodio {v.episodio}{v.bajada && `. ${v.bajada}`}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="franja franja-tinta microclases">
        <div className="seccion-cabeza">
          <h2>Microclases</h2>
          <a className="enlace" href={enlace('videos', { c: 'microclases' })}><span>Verlas en la lista de videos</span></a>
        </div>
        <Tira texto="Ejercicios de un minuto para practicar en casa.">
          {microclases.map((v) => (
            <li key={v.id}>
              <VideoIncrustado video={v} parada medidas="(max-width: 600px) 46vw, 260px" />
              <p className="tarjeta-titulo">{v.titulo}</p>
            </li>
          ))}
        </Tira>
      </section>
    </>
  );
}
