import { useEffect, useRef } from 'react';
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
  const { pagina, sub, params } = useRuta();
  const existe = pagina in vistas;
  const actual = existe ? pagina : '';
  const Vista = vistas[actual];
  const principal = useRef(null);
  const primeraCarga = useRef(true);
  const { opciones, elegir, reiniciar } = useOpciones();
  const claveVista = actual === 'contacto' ? params.toString() : actual;
  useAparecer(claveVista);

  // Al cambiar de página: arriba de todo, título de la pestaña y foco en el contenido.
  useEffect(() => {
    const nombre = paginas.find((p) => p.id === actual)?.nombre;
    document.title = actual ? `${nombre} · Matías Arriazu` : 'Matías Arriazu · guitarra de 8 cuerdas';
    if (primeraCarga.current) {
      primeraCarga.current = false;
      return;
    }
    if (!sub) window.scrollTo(0, 0);
    principal.current?.focus({ preventScroll: true });
  }, [actual, sub]);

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
      <MenuInferior actual={actual} />
      {MOSTRAR_OPCIONES && <Opciones opciones={opciones} elegir={elegir} reiniciar={reiniciar} />}
    </>
  );
}
