import { useState } from 'react';
import Calendario from '../componentes/Calendario.jsx';
import Icono from '../componentes/Icono.jsx';
import Reproductor from '../componentes/Reproductor.jsx';
import VideosDeProyecto from '../componentes/VideosDeProyecto.jsx';
import { Cabecera } from '../componentes/Marco.jsx';
import { EnlaceYouTube, VideoIncrustado } from '../componentes/Video.jsx';
import { proyectos } from '../datos/proyectos.js';
import { discos, participaciones } from '../datos/discos.js';
import { buscarVideo, videos } from '../datos/videos.js';
import { enlace } from '../ruta.js';
import { conCursivas, fotoWebp, Tapa } from './comun.jsx';

export function Agenda({ params }) {
  return (
    <>
      <Cabecera titulo="Agenda" bajada="Conciertos, giras y cursos. Tocá una fecha del calendario para ver el detalle." />
      <section className="franja franja-papel">
        <Calendario params={params} />
      </section>
    </>
  );
}

export function Videos({ params }) {
  return (
    <>
      <Cabecera titulo="Videos" />
      <section className="franja franja-tinta franja-reproductor">
        <Reproductor params={params} />
      </section>
    </>
  );
}

// El video que ilustra la ficha va primero; después, los demás en el orden de videos.js.
const videosDe = (p) => {
  const primero = buscarVideo(p.imagen);
  return [primero, ...videos.filter((v) => v.proyecto === p.id && v.id !== primero.id)];
};

function Proyecto({ p, principal = false }) {
  return (
    <section id={`proyectos-${p.id}`} className={`proyecto ${principal ? 'proyecto-principal' : ''}`} aria-labelledby={`titulo-${p.id}`}>
      <div className="proyecto-titulo">
        <h2 id={`titulo-${p.id}`}>{p.nombre}</h2>
        {!principal && <p>{p.corto}</p>}
      </div>
      <VideosDeProyecto videos={videosDe(p)} medidas={principal ? '(max-width: 860px) 92vw, 980px' : '(max-width: 860px) 92vw, 760px'}>
        <div className="proyecto-texto">
          {p.texto.map((t) => <p key={t}>{conCursivas(t)}</p>)}
        </div>
      </VideosDeProyecto>
      {principal && (
        <img
          className="proyecto-foto"
          {...fotoWebp('duo-malena-azul')}
          sizes="380px"
          alt="Malena Azul y Matías Arriazu sentados en el umbral de una puerta pintada, cada uno con su instrumento."
          loading="lazy"
        />
      )}
    </section>
  );
}

export function Proyectos() {
  return (
    <>
      <Cabecera titulo="Proyectos" bajada="Dúos, tríos y encuentros con músicos de la Argentina y del Brasil.">
        <nav aria-label="Proyectos" className="indice-proyectos">
          {proyectos.map((p) => (
            <a key={p.id} className="enlace" href={enlace(`proyectos/${p.id}`)}><span>{p.breve ?? p.nombre}</span></a>
          ))}
        </nav>
      </Cabecera>
      <div className="franja franja-papel proyectos">
        {proyectos.map((p, i) => <Proyecto key={p.id} p={p} principal={i === 0} />)}
      </div>
    </>
  );
}

// Un disco: la tapa y, al tocar «Escuchar», el video del disco completo ahí mismo.
function Disco({ d }) {
  const [abierto, setAbierto] = useState(false);
  const video = { id: d.video, titulo: d.titulo };
  return (
    <li id={`discos-${d.id}`} className="disco">
      <Tapa disco={d} />
      <div className="disco-info">
        <h2><cite>{d.titulo}</cite></h2>
        <p className="disco-de">{d.de}</p>
        <p className="disco-texto">{d.texto}{d.sello && ` Editado por ${d.sello}.`}</p>
        <div className="acciones">
          <button type="button" className="boton" aria-expanded={abierto} onClick={() => setAbierto((a) => !a)}>
            <Icono nombre={abierto ? 'cerrar' : 'reproducir'} tam={20} /> {abierto ? 'Cerrar' : 'Escuchar'}
          </button>
          <EnlaceYouTube video={video}>YouTube</EnlaceYouTube>
        </div>
      </div>
      {abierto && <VideoIncrustado video={video} reproducir onDetener={() => setAbierto(false)} className="disco-video" />}
    </li>
  );
}

export function Discos() {
  return (
    <>
      <Cabecera titulo="Discos" bajada="Discos propios y compartidos. Cada uno se puede escuchar completo." />
      <section className="franja franja-papel">
        <ul className="discos">
          {discos.map((d) => <Disco key={d.id} d={d} />)}
        </ul>

        <section className="participaciones" aria-labelledby="participo-en">
          <div className="participaciones-cabeza">
            <h2 id="participo-en">Participó en</h2>
            <p>Discos de otros músicos en los que toca Matías.</p>
          </div>
          <ol className="lista-participaciones">
            {[...participaciones].sort((a, b) => b.anio - a.anio).map((p) => (
              <li key={`${p.anio}-${p.titulo}`} className="participacion">
                <span className="participacion-anio">{p.anio}</span>
                <span>
                  <cite className="participacion-titulo">{p.titulo}</cite>
                  <span className="participacion-artista">{p.artista}</span>
                </span>
                <span className="participacion-detalle">
                  {[p.en, p.sello, p.formato].filter(Boolean).join('. ')}.
                </span>
              </li>
            ))}
          </ol>
        </section>
      </section>

      <section className="franja franja-ocre nota-libro">
        <h2>¿Buscás el libro de armonía y los <span className="junto">e-books</span> de Matías?</h2>
        <a className="boton" href={enlace('cursos/material')}>Ir a cursos y material</a>
      </section>
    </>
  );
}
