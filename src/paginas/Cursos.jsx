import { Cabecera } from '../componentes/Marco.jsx';
import { EnlaceYouTube, VideoIncrustado } from '../componentes/Video.jsx';
import { cursos, material } from '../datos/cursos.js';
import { videos } from '../datos/videos.js';
import { enlace } from '../ruta.js';

export default function Cursos() {
  const episodios = videos.filter((v) => v.serie).sort((a, b) => a.episodio - b.episodio);
  const microclases = videos.filter((v) => v.categoria === 'microclases' && v.vertical);

  return (
    <>
      <Cabecera titulo="Cursos" bajada="Armonía e improvisación para guitarristas y músicos de cualquier instrumento.">
        <div className="botonera">
          <a className="boton boton-principal" href={enlace('contacto', { motivo: 'cursos' })}>Consultar por un curso</a>
        </div>
      </Cabecera>

      <section className="franja franja-ocre">
        <div className="contenedor">
          <div className="armonia-cabeza">
            <p className="marca-serie">Armonía en casa</p>
            <h2>Un recurso por episodio, explicado en la guitarra</h2>
            <p>La serie gratuita del canal de Matías. Es una buena forma de conocer cómo enseña antes de anotarse en un curso.</p>
          </div>
          <ol className="episodios-grandes">
            {episodios.map((v) => (
              <li key={v.id} className="episodio-grande">
                <VideoIncrustado video={v} />
                <p className="episodio-numero">Episodio {v.episodio}</p>
                <h3>{v.titulo}</h3>
                {v.bajada && <p className="episodio-bajada">{v.bajada}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="franja franja-papel">
        <div className="contenedor">
          <h2 className="titulo-seccion">Cursos</h2>
          <div className="cursos">
            {cursos.map((c) => (
              <article key={c.id} className="curso">
                <p className={`curso-estado ${c.estado === 'Próximamente' ? 'proximo' : ''}`}>{c.estado}</p>
                <h3>{c.nombre}</h3>
                <p>{c.texto}</p>
                <h4>Qué se trabaja</h4>
                <ul className="curso-temas">
                  {c.temas.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <p className="curso-detalles">{c.detalles}</p>
                <div className="curso-acciones">
                  <a className="boton boton-tinta" href={enlace('contacto', { motivo: 'cursos', curso: c.id })}>
                    {c.estado === 'Próximamente' ? 'Avisarme cuando abra' : 'Quiero anotarme'}
                  </a>
                  <EnlaceYouTube video={{ id: c.video, vertical: c.id === 'armonia-improvisacion' }}>Ver la presentación</EnlaceYouTube>
                </div>
              </article>
            ))}
            <article className="curso curso-material">
              <h3>{material.nombre}</h3>
              <p>{material.texto}</p>
              <p className="curso-detalles">{material.detalles}</p>
              <div className="curso-acciones">
                <a className="boton boton-tinta" href={enlace('contacto', { motivo: 'material' })}>Pedir el material</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="franja franja-tinta">
        <div className="contenedor">
          <div className="seccion-cabeza">
            <h2>Microclases</h2>
            <a className="enlace-simple" href={enlace('videos', { c: 'microclases' })}>Verlas en la lista de videos</a>
          </div>
          <p className="seccion-bajada">Un minuto, un recurso. Ejercicios cortos para practicar en casa.</p>
          <ul className="grilla-verticales">
            {microclases.map((v) => (
              <li key={v.id}>
                <VideoIncrustado video={v} />
                <p className="vertical-titulo">{v.titulo}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
