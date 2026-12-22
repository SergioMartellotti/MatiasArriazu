import { Cabecera } from '../componentes/Marco.jsx';
import { paginas } from '../datos/sitio.js';
import { enlace } from '../ruta.js';

// Para direcciones que no existen (un enlace viejo o mal copiado): avisa y ofrece todas las secciones.
export default function NoEncontrada() {
  return (
    <>
      <Cabecera titulo="Página no encontrada" bajada="La dirección puede estar mal copiada o ser de una versión anterior del sitio.">
        <div className="botonera">
          <a className="boton boton-principal" href={enlace('')}>Ir al inicio</a>
        </div>
      </Cabecera>
      <section className="franja franja-papel">
        <div className="contenedor">
          <h2 className="titulo-seccion">Secciones del sitio</h2>
          <ul className="lista-secciones">
            {paginas.map((p) => (
              <li key={p.id || 'inicio'}>
                <a href={enlace(p.id)}>{p.nombre}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
