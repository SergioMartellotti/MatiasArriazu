import { useEffect, useState } from 'react';

// Rutas con «#» para que funcione en GitHub Pages sin configuración extra:
//   #/agenda   #/agenda?dia=2027-01-09   #/proyectos/malena-azul   #/videos?v=CÓDIGO&c=armonia
const leer = () => {
  const crudo = window.location.hash.replace(/^#\/?/, '');
  const [camino, consulta = ''] = crudo.split('?');
  const [pagina = '', sub = ''] = camino.split('/');
  return { pagina, sub, params: new URLSearchParams(consulta) };
};

// Cada entrada del historial lleva una clave y recuerda hasta dónde se había bajado. Así «atrás» devuelve
// al mismo lugar de la página, y un enlace nuevo arranca desde arriba. Se guarda en la pestaña para que
// también sirva al recargar; el navegador no lo hace bien solo, porque la página se arma después.
const GUARDADO = 'alturas';
const alturas = new Map();
try {
  JSON.parse(sessionStorage.getItem(GUARDADO) || '[]').forEach(([clave, y]) => alturas.set(clave, y));
} catch { /* sin permiso para guardar: se empieza de cero */ }

let claveActual = null;
let visitas = 0;

// `visita` cambia cada vez que se llega a una página; App.jsx lo usa para saber cuándo mover el scroll.
const llegar = () => {
  const guardada = window.history.state?.clave;
  const clave = guardada ?? `${Date.now()}-${Math.random()}`;
  if (!guardada) window.history.replaceState({ ...window.history.state, clave }, '');
  if (clave !== claveActual) visitas += 1;
  claveActual = clave;
  return { visita: visitas, altura: guardada ? alturas.get(clave) : undefined };
};

const normal = (hash) => (hash === '' || hash === '#' ? '#/' : hash);

export function useRuta() {
  const [ruta, setRuta] = useState(() => ({ ...leer(), ...llegar() }));
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const cambiar = () => setRuta({ ...leer(), ...llegar() });
    const recordar = () => alturas.set(claveActual, window.scrollY);
    const guardar = () => {
      try {
        sessionStorage.setItem(GUARDADO, JSON.stringify([...alturas].slice(-40)));
      } catch { /* sin permiso para guardar */ }
    };
    // Tocar un enlace a la página en la que ya se está no cambia la dirección, y el navegador no avisa:
    // sin esto, tocar dos veces el mismo proyecto o «Inicio» no hacía nada.
    const repetir = (e) => {
      const a = e.target.closest?.('a[href^="#/"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.getAttribute('href') !== normal(window.location.hash)) return;
      visitas += 1;
      setRuta({ ...leer(), visita: visitas, altura: undefined });
    };
    window.addEventListener('hashchange', cambiar);
    window.addEventListener('scroll', recordar, { passive: true });
    window.addEventListener('pagehide', guardar);
    document.addEventListener('click', repetir);
    return () => {
      window.removeEventListener('hashchange', cambiar);
      window.removeEventListener('scroll', recordar);
      window.removeEventListener('pagehide', guardar);
      document.removeEventListener('click', repetir);
    };
  }, []);
  return ruta;
}

export const enlace = (pagina = '', params) => {
  const q = params ? `?${new URLSearchParams(params)}` : '';
  return `#/${pagina}${q}`;
};

// Cambia los parámetros sin sumar una entrada al historial ni mover el scroll.
export const reemplazarParams = (pagina, params) => {
  const limpio = Object.fromEntries(Object.entries(params).filter(([, v]) => v));
  const nuevo = enlace(pagina, Object.keys(limpio).length ? limpio : undefined);
  if (window.location.hash !== nuevo) {
    window.history.replaceState(window.history.state, '', nuevo);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
};
