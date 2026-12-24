import { useLayoutEffect, useRef } from 'react';
import { Encabezado, MenuInferior, Pie } from './componentes/Marco.jsx';
import Opciones from './componentes/Opciones.jsx';
import { MOSTRAR_OPCIONES, useOpciones } from './opciones.js';
import { useAparecer } from './aparecer.js';
import { useRuta } from './ruta.js';
import { paginas } from './datos/sitio.js';
import Inicio from './paginas/Inicio.jsx';
import Biografia from './paginas/Biografia.jsx';
import Cursos from './paginas/Cursos.jsx';
import Contacto from './paginas/Contacto.jsx';
import NoEncontrada from './paginas/NoEncontrada.jsx';
import { Agenda, Discos, Proyectos, Videos } from './paginas/Secciones.jsx';

const vistas = {
  '': Inicio,
  biografia: Biografia,
  agenda: Agenda,
  videos: Videos,
  proyectos: Proyectos,
  discos: Discos,
  cursos: Cursos,
  contacto: Contacto,
};

export default function App() {
  const { pagina, sub, params, visita, altura } = useRuta();
  // hasOwn y no «in»: con «in», una dirección como #/constructor encontraba algo del objeto.
  const existe = Object.hasOwn(vistas, pagina);
  const actual = existe ? pagina : 'no-encontrada';
  const Vista = existe ? vistas[pagina] : NoEncontrada;
  const principal = useRef(null);
  const primeraVisita = useRef(visita);
  const { opciones, elegir, reiniciar } = useOpciones();
  const claveVista = actual === 'contacto' ? params.toString() : actual;
  useAparecer(claveVista);

  // Al llegar a una página: título de la pestaña, scroll y foco. Con «atrás» vuelve a donde se había quedado;
  // con #/proyectos/nombre baja hasta esa ficha; si no, arranca arriba de todo.
  useLayoutEffect(() => {
    const nombre = existe ? paginas.find((p) => p.id === actual)?.nombre : 'Página no encontrada';
    document.title = actual ? `${nombre} · Matías Arriazu` : 'Matías Arriazu · guitarra de 8 cuerdas';

    // La barra del navegador del celular sigue el color de la cabecera: ocre en Cursos, tinta en el resto.
    const cabecera = principal.current?.querySelector('.cabecera') || document.body;
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(cabecera).backgroundColor;

    const ficha = sub && document.getElementById(`${actual}-${sub}`);
    if (altura !== undefined) window.scrollTo(0, altura);
    else if (ficha) ficha.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);

    if (visita !== primeraVisita.current) principal.current?.focus({ preventScroll: true });
    // Solo al llegar: cambiar un filtro o un video también cambia la dirección, y ahí no hay que mover nada.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visita]);

  return (
    <>
      <a className="saltar" href="#contenido" onClick={(e) => { e.preventDefault(); principal.current?.focus(); }}>
        Ir al contenido
      </a>
      <Encabezado />
      <main id="contenido" ref={principal} tabIndex={-1} className={`pagina pagina-${actual || 'inicio'}`}>
        <Vista key={claveVista} params={params} sub={sub} />
      </main>
      <Pie />
      <MenuInferior actual={existe ? actual : null} visita={visita} />
      {MOSTRAR_OPCIONES && <Opciones opciones={opciones} elegir={elegir} reiniciar={reiniciar} />}
    </>
  );
}
