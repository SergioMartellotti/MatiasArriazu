import { useLayoutEffect } from 'react';

// Animación al desplazarse: los bloques de cada página suben un poco y se aclaran cuando entran
// en pantalla. Los que entran juntos (una grilla de videos, por ejemplo) aparecen uno detrás de otro.
// Para sumar o sacar elementos, editar SELECTORES. El carrusel, el reproductor y el calendario no
// se animan: son interactivos y tienen que estar listos apenas se ven.
// Con «reducir movimiento» activado en el sistema no se anima nada.
const SELECTORES = [
  '.seccion-cabeza',
  '.titulo-seccion',
  '.seccion-bajada',
  '.participaciones-bajada',
  '.presentacion-foto',
  '.presentacion-texto',
  '.pagina-inicio .lista-eventos > *',
  '.armonia-texto',
  '.armonia-cabeza',
  '.episodios > li',
  '.episodios-grandes > li',
  '.grilla-proyectos > li',
  '.grilla-videos > li',
  '.grilla-discos > li',
  '.grilla-verticales > li',
  '.discos > li',
  '.participacion',
  '.nota-libro',
  '.proyecto',
  '.cursos > *',
  '.bio-texto > h2',
  '.nombres',
  '.bio-lateral > *',
  '.prensa',
  '.formulario',
  '.contacto-lateral',
].join(',');

const RETRASO = 80; // ms entre elementos que entran juntos
const MAXIMO = 6; // a partir del séptimo, todos con el mismo retraso

export function useAparecer(clave) {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const principal = document.getElementById('contenido');
    if (!principal) return undefined;

    // Si un elemento está dentro de otro que también se anima, se anima solo el de afuera.
    const todos = [...principal.querySelectorAll(SELECTORES)];
    const lista = todos.filter((el) => !todos.some((otro) => otro !== el && otro.contains(el)));

    const limpiar = (el) => {
      el.classList.remove('aparece', 'visible');
      el.style.removeProperty('--retraso');
    };

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .forEach((e, i) => {
            const el = e.target;
            observador.unobserve(el);
            el.style.setProperty('--retraso', `${Math.min(i, MAXIMO) * RETRASO}ms`);
            el.classList.add('visible');
            const alTerminar = (ev) => {
              if (ev.target !== el || ev.propertyName !== 'opacity') return;
              el.removeEventListener('transitionend', alTerminar);
              limpiar(el);
            };
            el.addEventListener('transitionend', alTerminar);
          });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    );

    lista.forEach((el) => {
      el.classList.add('aparece');
      observador.observe(el);
    });

    return () => {
      observador.disconnect();
      lista.forEach(limpiar);
    };
  }, [clave]);
}
