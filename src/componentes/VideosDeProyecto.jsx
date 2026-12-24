import { useRef, useState } from 'react';
import Icono from './Icono.jsx';
import { VideoIncrustado } from './Video.jsx';
import { desplazamiento } from '../movimiento.js';

// El video de un proyecto y la lista de los demás: al tocar uno se ve acá mismo, sin salir de la página.
// `children` es el texto de la ficha, que va entre el video y la lista.
export default function VideosDeProyecto({ videos, medidas, children }) {
  const [elegido, setElegido] = useState(videos[0]);
  const [reproduciendo, setReproduciendo] = useState(false);
  const pantalla = useRef(null);

  const elegir = (v) => {
    setElegido(v);
    setReproduciendo(true);
    // En el teléfono la lista queda debajo del video: si no se ve, sube hasta él.
    if (pantalla.current.getBoundingClientRect().top < 0) {
      pantalla.current.scrollIntoView({ block: 'start', behavior: desplazamiento() });
    }
  };

  return (
    <>
      <div className="proyecto-video" ref={pantalla}>
        <VideoIncrustado
          video={elegido}
          medidas={medidas}
          reproducir={reproduciendo}
          onReproducir={() => setReproduciendo(true)}
          onDetener={() => setReproduciendo(false)}
        />
      </div>
      {children}
      {videos.length > 1 && (
        <ul className="lista-videos">
          {videos.map((v) => (
            <li key={v.id}>
              <button type="button" className="fila-video" aria-current={v.id === elegido.id ? 'true' : undefined} onClick={() => elegir(v)}>
                <Icono nombre="reproducir" tam={18} />
                <span>
                  <cite>{v.titulo}</cite>
                  {v.autor && <span className="fila-video-autor">, de {v.autor}</span>}
                </span>
                {v.duracion && <span className="fila-video-duracion">{v.duracion}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
