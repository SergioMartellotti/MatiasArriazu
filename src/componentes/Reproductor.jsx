import { useEffect, useMemo, useRef, useState } from 'react';
import Icono from './Icono.jsx';
import { EnlaceYouTube, Miniatura, VideoIncrustado } from './Video.jsx';
import { buscarVideo, categorias, creditos, tituloCompleto, videos } from '../datos/videos.js';
import { buscarProyecto } from '../datos/proyectos.js';
import { enlace, reemplazarParams } from '../ruta.js';
import { desplazamiento } from '../movimiento.js';

const normalizar = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const textoBuscable = (v) => normalizar([v.titulo, v.serie, v.con, v.autor, v.canal].filter(Boolean).join(' '));
const pestanas = [{ id: 'todos', nombre: 'Todos' }, ...categorias];

// Un video grande a la vez (como en la web de Berta Rojas) y, al lado, la lista completa
// para elegir sin tener que pasar de a uno.
export default function Reproductor({ params }) {
  const pedido = params.get('v');
  const inicialC = params.get('c');
  const [categoria, setCategoria] = useState(categorias.some((c) => c.id === inicialC) ? inicialC : 'todos');
  const [busqueda, setBusqueda] = useState('');
  const [actualId, setActualId] = useState(buscarVideo(pedido) ? pedido : null);
  const [reproduciendo, setReproduciendo] = useState(Boolean(buscarVideo(pedido)));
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

  // Si llega otro video por enlace (por ejemplo con «atrás»), lo muestra.
  useEffect(() => {
    if (pedido && buscarVideo(pedido) && pedido !== actualId) {
      setActualId(pedido);
      setReproduciendo(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pedido]);

  // Lleva a la vista el elemento activo de la lista.
  useEffect(() => {
    const lista = listaRef.current;
    const el = lista?.querySelector('[aria-current="true"]');
    if (!el) return;
    const arriba = el.getBoundingClientRect().top - lista.getBoundingClientRect().top + lista.scrollTop;
    if (arriba < lista.scrollTop || arriba > lista.scrollTop + lista.clientHeight - el.offsetHeight) {
      lista.scrollTo({ top: arriba - 12, behavior: desplazamiento() });
    }
  }, [actual.id]);

  const recorrido = filtrados.some((v) => v.id === actual.id) ? filtrados : videos;
  const pos = recorrido.findIndex((v) => v.id === actual.id);
  const previo = recorrido[(pos - 1 + recorrido.length) % recorrido.length];
  const proximo = recorrido[(pos + 1) % recorrido.length];

  const elegir = (v) => {
    setActualId(v.id);
    setReproduciendo(true);
    // En el teléfono la lista queda debajo del video: si no se ve, sube hasta él.
    const caja = escenario.current.getBoundingClientRect();
    if (caja.top < 0 || caja.top > window.innerHeight * 0.5) escenario.current.scrollIntoView({ behavior: desplazamiento(), block: 'start' });
  };

  const proyecto = actual.proyecto && buscarProyecto(actual.proyecto);
  const datos = [categorias.find((c) => c.id === actual.categoria)?.nombre, actual.canal && `canal de ${actual.canal}`].filter(Boolean).join(', ');

  return (
    <div className="reproductor">
      <div className="escenario" ref={escenario}>
        <VideoIncrustado
          video={actual}
          reproducir={reproduciendo}
          onReproducir={() => setReproduciendo(true)}
          onDetener={() => setReproduciendo(false)}
          medidas="(max-width: 1080px) 100vw, 880px"
        />

        <div className="escenario-ficha">
          <div>
            <h2 className="escenario-titulo">{actual.titulo}</h2>
            <p className="escenario-creditos">{creditos(actual)}</p>
            {actual.bajada && <p className="escenario-bajada">{actual.bajada}</p>}
            <p className="escenario-datos">{datos}</p>
          </div>
          <div className="escenario-acciones">
            <EnlaceYouTube video={actual} />
            {proyecto && <a className="enlace" href={enlace(`proyectos/${proyecto.id}`)}><span>Ver el proyecto</span></a>}
          </div>
        </div>

        <div className="escenario-pasos">
          <button type="button" className="paso" onClick={() => elegir(previo)}>
            <Icono nombre="izquierda" tam={22} />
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
            <Icono nombre="derecha" tam={22} />
          </button>
        </div>
      </div>

      <div className="reproductor-barra">
        <div className="pestanas" role="group" aria-label="Filtrar por tipo de video">
          {pestanas.map((c) => (
            <button key={c.id} type="button" className="pestana" aria-pressed={categoria === c.id} onClick={() => setCategoria(c.id)}>
              {c.nombre}
            </button>
          ))}
        </div>
        <label className="buscador">
          <Icono nombre="buscar" tam={20} />
          <span className="visualmente-oculto">Buscar videos</span>
          {/* Con Enter el foco pasa al primer resultado; en el celular, además, se cierra el teclado y se ve la lista. */}
          <input
            type="search"
            enterKeyHint="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && listaRef.current?.querySelector('.indice-item')?.focus()}
            placeholder="Buscar obra, tema o músico"
          />
        </label>
      </div>

      <aside className="indice" aria-label="Lista de videos">
        <p className="visualmente-oculto" aria-live="polite">{filtrados.length === 1 ? '1 video' : `${filtrados.length} videos`}</p>
        {filtrados.length === 0 ? (
          <div className="indice-vacio">
            <p>No hay videos con «{busqueda}».</p>
            <button type="button" className="boton" onClick={() => { setBusqueda(''); setCategoria('todos'); }}>Ver todos los videos</button>
          </div>
        ) : (
          <ol className="indice-lista" ref={listaRef}>
            {filtrados.map((v) => (
              <li key={v.id}>
                <button type="button" className="indice-item" aria-current={v.id === actual.id ? 'true' : undefined} onClick={() => elegir(v)}>
                  <Miniatura video={v} medidas="136px" />
                  <span className="indice-texto">
                    <span className="indice-titulo">{tituloCompleto(v)}</span>
                    <span className="indice-creditos">{creditos(v)}</span>
                    {v.duracion && <span className="indice-duracion">{v.duracion}</span>}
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
