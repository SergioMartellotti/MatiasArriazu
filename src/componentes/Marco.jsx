import { useEffect, useRef, useState } from 'react';
import Icono from './Icono.jsx';
import { paginas, sitio } from '../datos/sitio.js';
import { enlace } from '../ruta.js';

export function Redes({ className = '' }) {
  return (
    <ul className={`redes ${className}`}>
      {sitio.redes.map((r) => (
        <li key={r.id}>
          <a href={r.url} target="_blank" rel="noreferrer" aria-label={`${r.nombre} de Matías Arriazu`}>
            <Icono nombre={r.id} tam={20} />
          </a>
        </li>
      ))}
    </ul>
  );
}

// Barra superior: nombre y redes. Va sobre la primera franja (siempre oscura).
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
export function MenuInferior({ actual }) {
  const [abierto, setAbierto] = useState(false);
  const hoja = useRef(null);
  const boton = useRef(null);

  useEffect(() => setAbierto(false), [actual]);

  useEffect(() => {
    if (!abierto) return;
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
      <div className="pie-interior">
        <div className="pie-firma">
          <p className="pie-nombre">Matías Arriazu</p>
          <p>Guitarrista, compositor y arreglador. Nacido en Formosa, vive en Buenos Aires.</p>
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
        <div className="pie-redes">
          <p>Seguilo en</p>
          <Redes />
        </div>
      </div>
      <p className="pie-legal">© {new Date().getFullYear()} Matías Arriazu</p>
    </footer>
  );
}

// Cabecera de las páginas internas: título grande sobre la franja oscura.
export function Cabecera({ titulo, bajada, children, foto }) {
  return (
    <section className={`cabecera ${foto ? 'con-foto' : ''}`}>
      {foto && (
        <img className="cabecera-foto" src={foto.src} srcSet={foto.srcSet} sizes="(max-width: 860px) 100vw, 62vw" alt="" fetchPriority="high" />
      )}
      <div className="cabecera-interior">
        <h1>{titulo}</h1>
        {bajada && <p className="cabecera-bajada">{bajada}</p>}
        {children}
      </div>
    </section>
  );
}
