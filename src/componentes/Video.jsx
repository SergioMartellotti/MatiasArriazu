import { useEffect, useId, useState } from 'react';
import Icono from './Icono.jsx';
import { creditos, enYouTube, imagenDe, imagenes, imagenesVerticales, miniatura, tituloCompleto } from '../datos/videos.js';
import { enlace } from '../ruta.js';

const urlIframe = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;

// Si falta un tamaño, YouTube devuelve un cuadrito gris de 120 × 90. Se nota por la proporción:
// ahí queda la miniatura común, que siempre está.
const revisar = (e) => {
  const img = e.currentTarget;
  const pedida = img.currentSrc;
  const esperaba = /\/oar/.test(pedida) ? 9 / 16 : /\/(mq|maxres)/.test(pedida) ? 16 / 9 : null;
  if (!esperaba || Math.abs(img.naturalWidth / img.naturalHeight - esperaba) < 0.1) return;
  img.removeAttribute('srcset');
  img.src = miniatura(pedida.split(/\/vi(?:_webp)?\//)[1].split('/')[0]);
};

// La imagen de un video, recortada a 16:9. `parada` la muestra en 9:16 (para los shorts).
// `medidas` es el ancho con que se ve (como el atributo sizes): con eso el navegador elige el tamaño justo.
// `marca` suma el triángulo de reproducir en la esquina.
// Un short en 16:9 sale de su miniatura apaisada, que alcanza para la lista; con `grande` usa la vertical, más nítida.
export function Miniatura({ video, medidas = '320px', className = '', marca = false, parada = false, grande = false }) {
  const recorte = video.vertical && !parada && grande;
  const forma = parada ? 'miniatura-parada' : recorte ? 'miniatura-recorte' : video.vertical ? 'miniatura-de-vertical' : '';
  return (
    <span className={`miniatura ${forma} ${className}`}>
      <img
        className="miniatura-img"
        src={imagenDe(video, parada || recorte ? 'oar' : 'hq')}
        srcSet={parada ? imagenesVerticales(video) : recorte ? undefined : imagenes(video)}
        sizes={medidas}
        alt=""
        loading="lazy"
        decoding="async"
        onLoad={revisar}
      />
      {marca && <span className="marca-video"><Icono nombre="reproducir" tam={18} /></span>}
    </span>
  );
}

const AVISO = 'video-empieza';

// Video que se carga recién al tocar «reproducir» (la página no baja YouTube hasta que hace falta).
// `video.imagen` cambia la foto de espera por la de otro video. Suena uno por vez: cuando empieza uno, avisa, y el que estaba sonando vuelve a mostrar su imagen.
export function VideoIncrustado({ video, reproducir = false, onReproducir, onDetener, parada = false, medidas = '(max-width: 860px) 100vw, 840px', className = '' }) {
  const [local, setLocal] = useState(false);
  const yo = useId();
  const activo = reproducir || local;
  const titulo = tituloCompleto(video);

  useEffect(() => {
    if (!activo) return undefined;
    window.dispatchEvent(new CustomEvent(AVISO, { detail: yo }));
    const parar = (e) => {
      if (e.detail === yo) return;
      setLocal(false);
      onDetener?.();
    };
    window.addEventListener(AVISO, parar);
    return () => window.removeEventListener(AVISO, parar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activo, yo]);

  return (
    <div className={`video ${parada ? 'video-parado' : ''} ${className}`}>
      {activo ? (
        <iframe
          key={video.id}
          src={urlIframe(video.id)}
          title={titulo}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="video-portada"
          onClick={() => (onReproducir ? onReproducir() : setLocal(true))}
          aria-label={`Reproducir ${titulo}`}
        >
          <Miniatura video={video.imagen ?? video} parada={parada} medidas={medidas} grande />
          {/* Abajo a la izquierda y no en el centro: así no tapa las caras ni los títulos de sus miniaturas. */}
          <span className="video-play">
            <Icono nombre="reproducir" tam={24} />
            {video.duracion && <span className="video-duracion">{video.duracion}</span>}
          </span>
        </button>
      )}
    </div>
  );
}

// Tarjeta que lleva al reproductor de la página de videos.
export function TarjetaVideo({ video, medidas, parada = false }) {
  return (
    <a className="tarjeta-video" href={enlace('videos', { v: video.id })}>
      <Miniatura video={video} medidas={medidas} parada={parada} marca />
      <span className="tarjeta-titulo">{tituloCompleto(video)}</span>
      <span className="tarjeta-detalle">{creditos(video)}</span>
    </a>
  );
}

export function EnlaceYouTube({ video, children = 'Ver en YouTube' }) {
  return (
    <a className="enlace" href={enYouTube(video)} target="_blank" rel="noreferrer">
      <span>{children}</span>
      <Icono nombre="externo" tam={16} />
    </a>
  );
}
