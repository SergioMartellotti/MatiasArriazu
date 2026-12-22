import { useCallback, useEffect, useRef, useState } from 'react';
import Icono from './Icono.jsx';

const DURACION = 7; // segundos por diapositiva
// Celular parado: ahí la portada usa el recorte vertical. Tiene que coincidir con la precarga de index.html.
const MEDIA_MOVIL = '(max-width: 860px) and (orientation: portrait)';

const prefiereQuieto = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Carrusel de portada (idea de Yamandu Costa): pasa solo, se pausa al pasar el mouse,
// al enfocarlo con teclado o con el botón de pausa; se desliza con el dedo y con las flechas.
export default function Carrusel({ diapositivas }) {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(prefiereQuieto);
  const [encima, setEncima] = useState(false);
  const inicioToque = useRef(null);
  const total = diapositivas.length;

  const ir = useCallback((i) => setActual((i + total) % total), [total]);
  const siguiente = useCallback(() => ir(actual + 1), [actual, ir]);
  const anterior = useCallback(() => ir(actual - 1), [actual, ir]);

  const detenido = pausado || encima;

  const alTeclear = (e) => {
    if (e.key === 'ArrowRight') siguiente();
    if (e.key === 'ArrowLeft') anterior();
  };

  const alTocar = (e) => {
    if (e.pointerType === 'mouse') return;
    inicioToque.current = e.clientX;
  };
  const alSoltar = (e) => {
    if (inicioToque.current == null) return;
    const dx = e.clientX - inicioToque.current;
    inicioToque.current = null;
    if (Math.abs(dx) > 50) (dx < 0 ? siguiente : anterior)();
  };

  // Precarga la imagen de la diapositiva siguiente, con el mismo srcSet que va a usar.
  useEffect(() => {
    const prox = diapositivas[(actual + 1) % total];
    if (prox?.foto) {
      const img = new Image();
      img.sizes = '100vw';
      img.srcset = prox.foto.srcSet;
      img.src = prox.foto.src;
    } else if (prox?.imagen) {
      new Image().src = prox.imagen;
    }
  }, [actual, diapositivas, total]);

  return (
    <section
      className={`carrusel sobre-${diapositivas[actual].tipo}`}
      aria-roledescription="carrusel"
      aria-label="Novedades"
      onKeyDown={alTeclear}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setEncima(true)}
      onPointerLeave={() => setEncima(false)}
      onFocus={() => setEncima(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setEncima(false)}
      onPointerDown={alTocar}
      onPointerUp={alSoltar}
    >
      <div className="carrusel-pista" aria-live={detenido ? 'polite' : 'off'}>
        {diapositivas.map((d, i) => (
          <article
            key={d.id}
            className={`diapo diapo-${d.tipo} ${i === actual ? 'activa' : ''}`}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${total}: ${d.titulo}`}
            aria-hidden={i !== actual}
            inert={i !== actual}
          >
            {d.tipo === 'foto' && (
              <picture>
                {d.fotoMovil && <source media={MEDIA_MOVIL} srcSet={d.fotoMovil.srcSet} sizes="100vw" />}
                <img
                  className="diapo-imagen"
                  src={d.foto.src}
                  srcSet={d.foto.srcSet}
                  sizes="100vw"
                  alt=""
                  style={{ '--pos': d.posicion, '--pos-movil': d.posicionMovil || d.posicion }}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                />
              </picture>
            )}
            {/* El marco junta texto e imagen en un ancho máximo: en monitores grandes no se separan. */}
            <div className="diapo-marco">
              <div className="diapo-contenido">
                {d.antetitulo && <p className="diapo-antetitulo">{d.antetitulo}</p>}
                {i === 0 ? <h1 className="diapo-titulo">{d.titulo}</h1> : <h2 className="diapo-titulo">{d.titulo}</h2>}
                {d.texto && <p className="diapo-texto">{d.texto}</p>}
                {d.botones && (
                  <div className="botonera">
                    {d.botones.map((b) => (
                      <a key={b.texto} className={`boton ${b.principal ? 'boton-principal' : 'boton-borde'}`} href={b.href}>
                        {b.texto}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              {d.tipo === 'ocre' && (
                <a className="diapo-miniatura" href={d.botones?.[0]?.href} tabIndex={-1} aria-hidden="true">
                  <img src={d.imagen} alt="" loading="lazy" />
                  <span className="diapo-play"><Icono nombre="reproducir" tam={26} /></span>
                </a>
              )}
              {d.tipo === 'retrato' && (
                <figure className="diapo-retrato">
                  <img
                    src={d.foto.src}
                    srcSet={d.foto.srcSet}
                    sizes="100vw"
                    alt={d.alt || ''}
                    style={{ '--pos': d.posicion, '--pos-movil': d.posicionMovil || d.posicion }}
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                </figure>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="carrusel-controles">
        <ol className="carrusel-segmentos">
          {diapositivas.map((d, i) => (
            <li key={d.id}>
              <button
                type="button"
                onClick={() => ir(i)}
                aria-label={`Ver diapositiva ${i + 1}: ${d.titulo}`}
                aria-current={i === actual ? 'true' : undefined}
              >
                <span
                  key={i === actual ? `on-${actual}` : 'off'}
                  className={`segmento-relleno ${i === actual ? 'corriendo' : ''} ${i < actual ? 'lleno' : ''}`}
                  style={{ animationDuration: `${DURACION}s`, animationPlayState: detenido ? 'paused' : 'running' }}
                  onAnimationEnd={i === actual ? siguiente : undefined}
                />
              </button>
            </li>
          ))}
        </ol>
        <div className="carrusel-botones">
          <p className="carrusel-contador" aria-hidden="true">
            <span>{String(actual + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
          </p>
          <button type="button" className="redondo" onClick={() => setPausado((p) => !p)} aria-label={pausado ? 'Reanudar el carrusel' : 'Pausar el carrusel'}>
            <Icono nombre={pausado ? 'reproducir' : 'pausa'} tam={18} />
          </button>
          <button type="button" className="redondo" onClick={anterior} aria-label="Diapositiva anterior">
            <Icono nombre="izquierda" tam={20} />
          </button>
          <button type="button" className="redondo" onClick={siguiente} aria-label="Diapositiva siguiente">
            <Icono nombre="derecha" tam={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
