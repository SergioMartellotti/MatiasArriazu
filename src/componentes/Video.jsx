import { useState } from 'react';
import Icono from './Icono.jsx';
import { creditos, enYouTube, miniatura, tituloCompleto } from '../datos/videos.js';
import { enlace } from '../ruta.js';

const urlIframe = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;

// Miniatura que respeta los videos verticales (shorts): fondo desenfocado y el cuadro al centro.
export function Miniatura({ video, calidad = 'hqdefault', className = '' }) {
  const src = miniatura(video.id, calidad);
  return (
    <span className={`miniatura ${video.vertical ? 'es-vertical' : ''} ${className}`}>
      {video.vertical && <img className="miniatura-fondo" src={miniatura(video.id)} alt="" loading="lazy" />}
      <img
        className="miniatura-img"
        src={src}
        alt=""
        loading="lazy"
        onError={(e) => {
          if (!e.currentTarget.src.includes('hqdefault')) e.currentTarget.src = miniatura(video.id);
        }}
        onLoad={(e) => {
          // Cuando no existe la versión en alta, YouTube devuelve un cuadrito gris de 120 px.
          if (e.currentTarget.naturalWidth <= 120 && !e.currentTarget.src.includes('hqdefault')) {
            e.currentTarget.src = miniatura(video.id);
          }
        }}
      />
    </span>
  );
}

// Video que se carga recién al tocar «reproducir» (la página no baja YouTube hasta que hace falta).
export function VideoIncrustado({ video, reproducir = false, onReproducir, className = '' }) {
  const [local, setLocal] = useState(false);
  const activo = reproducir || local;
  const titulo = tituloCompleto(video);
  return (
    <div className={`video ${video.vertical ? 'video-vertical' : ''} ${className}`}>
      {activo ? (
        <>
          {video.vertical && <img className="video-fondo" src={miniatura(video.id)} alt="" />}
          <iframe
            key={video.id}
            src={urlIframe(video.id)}
            title={titulo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </>
      ) : (
        <button
          type="button"
          className="video-portada"
          onClick={() => (onReproducir ? onReproducir() : setLocal(true))}
          aria-label={`Reproducir ${titulo}`}
        >
          <Miniatura video={video} calidad={video.vertical ? 'hqdefault' : 'maxresdefault'} />
          <span className="video-play">
            <Icono nombre="reproducir" tam={30} />
          </span>
        </button>
      )}
    </div>
  );
}

// Tarjeta chica que lleva al reproductor de la página de videos.
export function TarjetaVideo({ video, conCreditos = true }) {
  return (
    <a className="tarjeta-video" href={enlace('videos', { v: video.id })}>
      <Miniatura video={video} />
      <span className="tarjeta-video-texto">
        <span className="tarjeta-video-titulo">{tituloCompleto(video)}</span>
        {conCreditos && <span className="tarjeta-video-creditos">{creditos(video)}</span>}
      </span>
    </a>
  );
}

// Una fila de texto (sin miniatura): para listas largas, como «Más videos» en Proyectos.
export function FilaVideo({ video }) {
  return (
    <a className="fila-video" href={enlace('videos', { v: video.id })}>
      <span className="fila-video-icono" aria-hidden="true"><Icono nombre="reproducir" tam={13} /></span>
      <span className="fila-video-titulo">
        {tituloCompleto(video)}
        {video.autor && <span className="fila-video-autor">, de {video.autor}</span>}
      </span>
      {video.duracion && <span className="fila-video-duracion">{video.duracion}</span>}
    </a>
  );
}

export function EnlaceYouTube({ video, children = 'Ver en YouTube' }) {
  return (
    <a className="enlace-externo" href={enYouTube(video)} target="_blank" rel="noreferrer">
      {children}
      <Icono nombre="externo" tam={16} />
    </a>
  );
}
