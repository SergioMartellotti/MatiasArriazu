import { useEffect } from 'react';
import Calendario from '../componentes/Calendario.jsx';
import Reproductor from '../componentes/Reproductor.jsx';
import { Cabecera } from '../componentes/Marco.jsx';
import { EnlaceYouTube, FilaVideo, VideoIncrustado } from '../componentes/Video.jsx';
import { proyectos } from '../datos/proyectos.js';
import { discos, participaciones } from '../datos/discos.js';
import { buscarVideo, videos } from '../datos/videos.js';
import { enlace } from '../ruta.js';
import { Tapa } from './comun.jsx';

export function Agenda() {
  return (
    <>
      <Cabecera titulo="Agenda" bajada="Conciertos, giras y cursos. Tocá una fecha del calendario para ver el detalle." />
      <section className="franja franja-papel">
        <div className="contenedor">
          <Calendario />
        </div>
      </section>
    </>
  );
}

export function Videos({ params }) {
  return (
    <>
      <Cabecera titulo="Videos" bajada={`${videos.length} videos: Armonía en casa, guitarra sola, dúos y tríos, microclases y charlas. Elegí cualquiera de la lista.`} />
      <section className="franja franja-tinta franja-pegada-arriba">
        <div className="contenedor contenedor-ancho">
          <Reproductor params={params} />
        </div>
      </section>
    </>
  );
}

export function Proyectos({ sub }) {
  // Si llega con #/proyectos/nombre, baja hasta esa ficha.
  useEffect(() => {
    if (!sub) return;
    const el = document.getElementById(`proyecto-${sub}`);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }, [sub]);

  return (
    <>
      <Cabecera titulo="Proyectos" bajada="Dúos, tríos y encuentros con músicos de la Argentina y del Brasil.">
        <nav aria-label="Proyectos" className="indice-proyectos">
          {proyectos.map((p) => (
            <a key={p.id} href={enlace(`proyectos/${p.id}`)}>{p.nombre}</a>
          ))}
        </nav>
      </Cabecera>
      <div className="franja franja-papel">
        <div className="contenedor proyectos">
          {proyectos.map((p) => {
            const suyos = videos.filter((v) => v.proyecto === p.id);
            const principal = buscarVideo(p.imagen) || suyos[0];
            const resto = suyos.filter((v) => v.id !== principal?.id);
            return (
              <section key={p.id} id={`proyecto-${p.id}`} className="proyecto" aria-labelledby={`titulo-${p.id}`}>
                <div className="proyecto-video">
                  {principal && <VideoIncrustado video={principal} />}
                  {principal && <p className="proyecto-video-nota">{principal.titulo}{principal.autor ? `, de ${principal.autor}` : ''}</p>}
                </div>
                <div className="proyecto-texto">
                  <h2 id={`titulo-${p.id}`}>{p.nombre}</h2>
                  <p className="proyecto-corto">{p.corto}</p>
                  {p.texto.map((t) => <p key={t}>{t}</p>)}
                  {resto.length > 0 && (
                    <>
                      <h3>Más videos</h3>
                      <ul className="lista-videos">
                        {resto.map((v) => (
                          <li key={v.id}><FilaVideo video={v} /></li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}

export function Discos() {
  return (
    <>
      <Cabecera titulo="Discos" bajada="Discos propios y compartidos. Cada uno se puede escuchar completo." />
      <section className="franja franja-papel">
        <div className="contenedor">
          <ul className="discos">
            {discos.map((d) => {
              const v = { id: d.video, titulo: d.titulo };
              return (
                <li key={d.id} className="disco">
                  <Tapa disco={d} />
                  <div className="disco-info">
                    <h2>{d.titulo}</h2>
                    <p className="disco-de">{d.de}</p>
                    {d.sello && <p className="disco-sello">{d.sello}</p>}
                    <p>{d.texto}</p>
                    <EnlaceYouTube video={v}>Escuchar en YouTube</EnlaceYouTube>
                  </div>
                </li>
              );
            })}
          </ul>

          <section className="participaciones" aria-labelledby="participo-en">
            <h2 id="participo-en" className="titulo-seccion">Participó en</h2>
            <p className="participaciones-bajada">Discos de otros músicos en los que toca Matías.</p>
            <ol className="lista-participaciones">
              {[...participaciones].sort((a, b) => b.anio - a.anio).map((p) => (
                <li key={`${p.anio}-${p.titulo}`} className="participacion">
                  <span className="participacion-anio">{p.anio}</span>
                  <span className="participacion-datos">
                    <cite className="participacion-titulo">{p.titulo}</cite>
                    <span className="participacion-artista">{p.artista}</span>
                    <span className="participacion-detalle">
                      {[p.en, p.sello, p.formato].filter(Boolean).join('. ')}.
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <div className="nota-libro">
            <p>¿Buscás el libro de armonía y los e-books de Matías?</p>
            <a className="boton boton-tinta" href={enlace('cursos')}>Ir a cursos y material</a>
          </div>
        </div>
      </section>
    </>
  );
}

