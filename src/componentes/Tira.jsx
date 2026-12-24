import { useEffect, useRef, useState } from 'react';
import Icono from './Icono.jsx';
import { desplazamiento } from '../movimiento.js';

// Tira que se recorre de costado y llega hasta el borde derecho de la pantalla, como las cuerdas.
// Con el dedo o el panel táctil se desliza sola; las flechas son para quien usa mouse.
export default function Tira({ texto, children }) {
  const lista = useRef(null);
  const [extremos, setExtremos] = useState({ inicio: true, fin: false });

  const mirar = () => {
    const t = lista.current;
    setExtremos({ inicio: t.scrollLeft < 8, fin: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
  };

  useEffect(() => {
    mirar();
    window.addEventListener('resize', mirar);
    return () => window.removeEventListener('resize', mirar);
  }, []);

  const mover = (sentido) => {
    lista.current.scrollBy({ left: sentido * lista.current.clientWidth * 0.7, behavior: desplazamiento() });
  };

  return (
    <div className="tira">
      <div className="tira-cabeza">
        <p>{texto}</p>
        <div className="tira-botones">
          <button type="button" className="redondo" onClick={() => mover(-1)} disabled={extremos.inicio} aria-label="Ver los anteriores">
            <Icono nombre="izquierda" tam={20} />
          </button>
          <button type="button" className="redondo" onClick={() => mover(1)} disabled={extremos.fin} aria-label="Ver los siguientes">
            <Icono nombre="derecha" tam={20} />
          </button>
        </div>
      </div>
      <ul className="tira-lista" ref={lista} onScroll={mirar}>{children}</ul>
    </div>
  );
}
