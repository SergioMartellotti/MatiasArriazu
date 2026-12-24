import { useEffect, useRef } from 'react';
import { pideQuietud } from '../movimiento.js';

// Ocho líneas, de la más gruesa a la más fina, como las ocho cuerdas de su guitarra. Es la marca del sitio:
// salen del título de cada página (menos Biografía, que lleva foto), y solo de ahí. Vibran una vez al entrar
// y al pasarles el mouse o tocarlas.
const GROSORES = [3.4, 3, 2.6, 2.2, 1.9, 1.6, 1.3, 1]; // px, de la grave a la aguda
const altura = (i) => 5 + i * 12.86; // de 0 a 100, el alto del dibujo

const trazo = (y, panza = 0) => `M0 ${y}Q50 ${y + panza} 100 ${y}`;

// Una cuerda pulsada: se arquea en el medio y se va aquietando. Las graves oscilan más lento que las agudas.
// Si la vuelven a tocar mientras vibra, empieza de nuevo: solo sigue el último pulso.
const pulsar = (linea, i, fuerza) => {
  if (!linea) return;
  const inicio = performance.now();
  const ciclos = 7 + i;
  linea.pulso = inicio;
  const paso = (ahora) => {
    if (linea.pulso !== inicio) return;
    const s = Math.max(0, ahora - inicio) / 1000;
    if (s > 1.1) {
      linea.setAttribute('d', trazo(altura(i)));
      return;
    }
    linea.setAttribute('d', trazo(altura(i), fuerza * Math.exp(-4.5 * s) * Math.sin(2 * Math.PI * ciclos * s)));
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
};

export default function Cuerdas() {
  const dibujo = useRef(null);
  const lineas = useRef([]);

  const tocar = (i) => {
    if (!pideQuietud()) pulsar(lineas.current[i], i, 16);
  };

  // Un solo rasgueo al abrir la página, de la grave a la aguda.
  useEffect(() => {
    if (pideQuietud()) return undefined;
    const pendientes = GROSORES.map((_, i) => setTimeout(() => pulsar(lineas.current[i], i, 12), 260 + i * 55));
    return () => pendientes.forEach(clearTimeout);
  }, []);

  // Con el mouse vibra cada cuerda que se cruza. Se mira el recorrido entre un aviso y el siguiente, y no la cuerda
  // que queda debajo: en un rasgueo rápido el mouse salta varias, y así no se pierde ninguna.
  useEffect(() => {
    let antes = null;
    const alMover = (e) => {
      if (e.pointerType === 'touch') return;
      const previo = antes;
      antes = { x: e.clientX, y: e.clientY };
      const r = dibujo.current.getBoundingClientRect();
      const dentro = (x) => x >= r.left && x <= r.right;
      if (!previo || !dentro(previo.x) || !dentro(e.clientX)) return;
      const cruzadas = GROSORES.map((_, i) => i).filter((i) => {
        const y = r.top + (altura(i) / 100) * r.height;
        return (previo.y < y) !== (e.clientY < y);
      });
      if (e.clientY < previo.y) cruzadas.reverse();
      // Las que se cruzan en un mismo movimiento vibran casi juntas, como en un rasgueo.
      cruzadas.forEach((i, orden) => (orden ? setTimeout(() => tocar(i), orden * 14) : tocar(i)));
    };
    const alSalir = () => { antes = null; };
    window.addEventListener('pointermove', alMover, { passive: true });
    document.documentElement.addEventListener('pointerleave', alSalir);
    return () => {
      window.removeEventListener('pointermove', alMover);
      document.documentElement.removeEventListener('pointerleave', alSalir);
    };
  }, []);

  // Con el dedo (o un clic) vibra la cuerda más cercana.
  const alTocar = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.round((((e.clientY - r.top) / r.height) * 100 - 5) / 12.86);
    tocar(Math.min(GROSORES.length - 1, Math.max(0, i)));
  };

  return (
    <svg ref={dibujo} className="cuerdas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false" onClick={alTocar}>
      {/* No se ve: hace que toda la zona responda al dedo, no solo las líneas. */}
      <rect width="100" height="100" fill="transparent" />
      {GROSORES.map((g, i) => (
        <path key={g} ref={(el) => { lineas.current[i] = el; }} className="cuerda" d={trazo(altura(i))} strokeWidth={g} />
      ))}
    </svg>
  );
}
