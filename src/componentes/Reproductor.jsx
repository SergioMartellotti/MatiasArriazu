import { useEffect, useMemo, useRef, useState } from 'react';
import Icono from './Icono.jsx';
import { EnlaceYouTube, Miniatura, VideoIncrustado } from './Video.jsx';
import { buscarVideo, categorias, creditos, tituloCompleto, videos } from '../datos/videos.js';
import { buscarProyecto } from '../datos/proyectos.js';
import { enlace, reemplazarParams } from '../ruta.js';

const normalizar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const textoBuscable = (v) => normalizar([v.titulo, v.serie, v.con, v.autor, v.canal].filter(Boolean).join(' '));

// Un video grande a la vez (como en la web de Berta Rojas) y, al lado, la lista completa
// para elegir sin tener que pasar de a uno.
export default function Reproductor({ params }) {
  const inicialV = params.get('v');
  const inicialC = params.get('c');
  const [categoria, setCategoria] = useState(categorias.some((c) => c.id === inicialC) ? inicialC : 'todos');
  const [busqueda, setBusqueda] = useState('');
  const [actualId, setActualId] = useState(buscarVideo(inicialV) ? inicialV : null);
  const [reproduciendo, setReproduciendo] = useState(Boolean(inicialV && buscarVideo(inicialV)));
  const escenario = useRef(null);
  const listaRef = useRef(null);

  const filtrados = useMemo(() => {
    const q = normalizar(busqueda.trim());
    return videos.filter((v) => (categoria === 'todos' || v.categoria === categoria) && (!q || textoBuscable(v).includes(q)));
  }, [categoria, busqueda]);

  const actual = buscarVideo(actualId) || filtrados[0] || videos[0];

  // Mantiene la dirección actualizada para poder compartir el video.
  useEffect(() => {
    reemplazarParams('videos', { v: actualId, c: categoria === 'todos' ? '' : categoria });
  }, [actualId, categoria]);

  // Si llega otro video por enlace (por ejemplo desde Proyectos), lo muestra.
  useEffect(() => {
    if (inicialV && buscarVideo(inicialV) && inicialV !== actualId) {
      setActualId(inicialV);
      setReproduciendo(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inicialV]);

  // Lleva a la vista el elemento activo de la lista.
  useEffect(() => {
    const el = listaRef.current?.querySelector('[aria-current="true"]');
    if (el) {
      const lista = listaRef.current;
      const arriba = el.offsetTop - lista.offsetTop;
      if (arriba < lista.scrollTop || arriba > lista.scrollTop + lista.clientHeight - el.offsetHeight) {
        lista.scrollTo({ top: arriba - 12, behavior: 'smooth' });
      }
    }
  }, [actual.id]);

  const recorrido = filtrados.some((v) => v.id === actual.id) ? filtrados : videos;
  const pos = recorrido.findIndex((v) => v.id === actual.id);
  const previo = recorrido[(pos - 1 + recorrido.length) % recorrido.length];
  const proximo = recorrido[(pos + 1) % recorrido.length];

  const elegir = (v, { mover = false } = {}) => {
    setActualId(v.id);
    setReproduciendo(true);
    if (mover) {
      const caja = escenario.current?.getBoundingClientRect();
      if (caja && (caja.top < 0 || caja.top > window.innerHeight * 0.5)) {
        escenario.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const proyecto = actual.proyecto && buscarProyecto(actual.proyecto);
  const nombreCategoria = categorias.find((c) => c.id === actual.categoria)?.nombre;

  return (
    <div className="reproductor">
      <div className="escenario" ref={escenario}>
        <VideoIncrustado video={actual} reproducir={reproduciendo} onReproducir={() => setReproduciendo(true)} className="escenario-video" />

        <div className="escenario-ficha">
          <p className="escenario-categoria">{nombreCategoria}</p>
          <h2 className="escenario-titulo">{actual.titulo}</h2>
          <p className="escenario-creditos">
            {creditos(actual)}
            {actual.canal && <span className="escenario-canal"> En el canal de {actual.canal}.</span>}
          </p>
          {actual.bajada && <p className="escenario-bajada">{actual.bajada}</p>}
          <div className="escenario-acciones">
            <EnlaceYouTube video={actual} />
            {proyecto && (
              <a className="enlace-simple" href={enlace(`proyectos/${proyecto.id}`)}>
                Proyecto: {proyecto.nombre}
              </a>
            )}
          </div>
        </div>

        <div className="escenario-pasos">
          <button type="button" className="paso" onClick={() => elegir(previo)}>
            <Icono nombre="izquierda" tam={20} />
            <span>
              <span className="paso-rotulo">Anterior</span>
              <span className="paso-titulo">{tituloCompleto(previo)}</span>
            </span>
          </button>
          <button type="button" className="paso paso-siguiente" onClick={() => elegir(proximo)}>
            <span>
              <span className="paso-rotulo">Siguiente</span>
              <span className="paso-titulo">{tituloCompleto(proximo)}</span>
            </span>
            <Icono nombre="derecha" tam={20} />
          </button>
        </div>
      </div>

      <aside className="indice" aria-label="Lista de videos">
        <div className="indice-filtros">
          <div className="chips" role="group" aria-label="Filtrar por tipo de video">
            {[{ id: 'todos', nombre: 'Todos' }, ...categorias].map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={categoria === c.id} onClick={() => setCategoria(c.id)}>
                {c.nombre}
              </button>
            ))}
          </div>
          <label className="buscador">
            <Icono nombre="buscar" tam={18} />
            <span className="visualmente-oculto">Buscar videos</span>
            <input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar por obra, tema o músico" />
          </label>
          <p className="indice-cuenta" aria-live="polite">
            {filtrados.length === 1 ? '1 video' : `${filtrados.length} videos`}
          </p>
        </div>

        {filtrados.length === 0 ? (
          <div className="indice-vacio">
            <p>No hay videos con «{busqueda}».</p>
            <button type="button" className="boton boton-borde" onClick={() => { setBusqueda(''); setCategoria('todos'); }}>
              Ver todos los videos
            </button>
          </div>
        ) : (
          <ol className="indice-lista" ref={listaRef}>
            {filtrados.map((v) => (
              <li key={v.id}>
                <button
                  type="button"
                  className="indice-item"
                  aria-current={v.id === actual.id ? 'true' : undefined}
                  onClick={() => elegir(v, { mover: true })}
                >
                  <Miniatura video={v} className="indice-miniatura" />
                  <span className="indice-texto">
                    <span className="indice-titulo">{tituloCompleto(v)}</span>
                    <span className="indice-creditos">{creditos(v)}</span>
                    {v.id === actual.id ? (
                      <span className="indice-estado">{reproduciendo ? 'Reproduciendo' : 'Elegido'}</span>
                    ) : (
                      v.duracion && <span className="indice-duracion">{v.duracion}</span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </aside>
    </div>
  );
}
