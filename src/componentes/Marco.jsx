import { useEffect, useRef, useState } from 'react';
import Cuerdas from './Cuerdas.jsx';
import Icono from './Icono.jsx';
import { paginas, sitio } from '../datos/sitio.js';
import { enlace } from '../ruta.js';

export function Redes({ className = '' }) {
  return (
    <ul className={`redes ${className}`}>
      {sitio.redes.map((r) => (
        <li key={r.id}>
          <a href={r.url} target="_blank" rel="noreferrer" aria-label={`${r.nombre} de Matías Arriazu`}>
            <Icono nombre={r.id} tam={22} />
          </a>
        </li>
      ))}
    </ul>
  );
}

// Barra superior: nombre y redes. Va sobre la primera franja de cada página.
export function Encabezado() {
  return (
    <header className="encabezado">
      <a className="firma" href={enlace('')} aria-label="Matías Arriazu, ir al inicio">
        <span className="firma-nombre">Matías Arriazu</span>
        <span className="firma-oficio">guitarra de 8 cuerdas</span>
      </a>
      <Redes />
    </header>
  );
}

// Menú fijo abajo (idea tomada de Berta Rojas). En el teléfono muestra cuatro páginas y «Más».
export function MenuInferior({ actual, visita }) {
  const [abierto, setAbierto] = useState(false);
  const hoja = useRef(null);
  const boton = useRef(null);

  useEffect(() => setAbierto(false), [visita]);

  useEffect(() => {
    if (!abierto) return undefined;
    const alTeclear = (e) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    document.addEventListener('keydown', alTeclear);
    hoja.current?.querySelector('a')?.focus();
    return () => document.removeEventListener('keydown', alTeclear);
  }, [abierto]);

  // «Más» se marca cuando la página actual no tiene botón propio en el menú del teléfono.
  const enPagina = paginas.find((p) => p.id === actual);
  const enMas = Boolean(enPagina && !enPagina.movil);

  return (
    <>
      <nav className="menu-inferior" aria-label="Secciones">
        <ul className="menu-lista">
          {paginas.map((p) => (
            <li key={p.id || 'inicio'} className={p.movil ? 'en-movil' : 'solo-escritorio'}>
              <a href={enlace(p.id)} aria-current={actual === p.id ? 'page' : undefined}>
                <Icono nombre={p.icono} tam={20} className="menu-icono" />
                <span>{p.nombre}</span>
              </a>
            </li>
          ))}
          <li className="solo-movil">
            <button
              ref={boton}
              type="button"
              className={enMas ? 'activo' : ''}
              aria-expanded={abierto}
              aria-controls="hoja-menu"
              onClick={() => setAbierto((a) => !a)}
            >
              <Icono nombre={abierto ? 'cerrar' : 'mas'} tam={20} className="menu-icono" />
              <span>Más</span>
            </button>
          </li>
        </ul>
      </nav>

      <div className={`hoja-fondo ${abierto ? 'visible' : ''}`} onClick={() => setAbierto(false)} aria-hidden="true" />
      <nav id="hoja-menu" ref={hoja} className={`hoja-menu ${abierto ? 'abierta' : ''}`} inert={!abierto} aria-label="Todas las secciones">
        <ul>
          {paginas.map((p) => (
            <li key={p.id || 'inicio'}>
              <a href={enlace(p.id)} aria-current={actual === p.id ? 'page' : undefined}>
                <Icono nombre={p.icono} tam={20} />
                {p.nombre}
              </a>
            </li>
          ))}
        </ul>
        <Redes className="hoja-redes" />
      </nav>
    </>
  );
}

export function Pie() {
  return (
    <footer className="pie">
      <p className="pie-nombre">Matías Arriazu</p>
      <div className="pie-interior">
        <div className="pie-contacto">
          <p>Conciertos, cursos, prensa:</p>
          <a className="boton" href={enlace('contacto')}>Escribir a Matías</a>
        </div>
        <nav aria-label="Secciones del sitio" className="pie-paginas">
          <ul>
            {paginas.map((p) => (
              <li key={p.id || 'inicio'}>
                <a href={enlace(p.id)}>{p.nombre}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="pie-redes">
          {sitio.redes.map((r) => (
            <li key={r.id}>
              <a href={r.url} target="_blank" rel="noreferrer">
                <Icono nombre={r.id} tam={20} />
                {r.nombre}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="pie-legal">© {new Date().getFullYear()} Matías Arriazu</p>
    </footer>
  );
}

// Cabecera de las páginas internas: el título, y las ocho cuerdas que salen de él hasta el borde.
// `tono` es el color de la franja; con `foto` va sin cuerdas, para que no se crucen con la imagen.
export function Cabecera({ titulo, bajada, children, foto, tono = 'tinta' }) {
  return (
    <section className={`cabecera franja-${tono} ${foto ? 'cabecera-con-foto' : ''}`}>
      <div className="cabecera-titulo">
        <h1>{titulo}</h1>
        {!foto && <Cuerdas />}
      </div>
      {(bajada || children) && (
        <div className="cabecera-detalle">
          {bajada && <p className="cabecera-bajada">{bajada}</p>}
          {children}
        </div>
      )}
      {foto && <img className="cabecera-foto" src={foto.src} srcSet={foto.srcSet} sizes="(max-width: 860px) 100vw, 62vw" alt={foto.alt} fetchPriority="high" />}
    </section>
  );
}
