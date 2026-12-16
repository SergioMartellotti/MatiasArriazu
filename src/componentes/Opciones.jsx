import { useEffect, useState } from 'react';
import { grupos, inicial } from '../opciones.js';
import { enlace } from '../ruta.js';

// La botonera: abajo a la derecha, encima del menú. Cada grupo es una fila de radios
// (se recorre con las flechas del teclado); las texturas se ven como cuadritos ocres.
function Opcion({ grupo, o, elegida, elegir }) {
  return (
    <label className={`opciones-opcion ${grupo.tipo === 'texturas' ? 'opciones-opcion-textura' : ''}`} title={o.nota}>
      <input type="radio" name={`opcion-${grupo.id}`} value={o.id} checked={elegida} onChange={() => elegir(grupo.id, o.id)} />
      {grupo.tipo === 'texturas' && <span className="muestra-textura" data-textura={o.id} aria-hidden="true" />}
      <span className="opciones-nombre">{o.nombre}</span>
    </label>
  );
}

export default function Opciones({ opciones, elegir, reiniciar }) {
  const [abierto, setAbierto] = useState(() => window.location.search.includes('opciones'));
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (!abierto) return undefined;
    const alTeclear = (e) => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [abierto]);

  const copiar = async () => {
    const texto = grupos
      .map((g) => `${g.nombre}: ${g.opciones.find((o) => o.id === opciones[g.id])?.nombre}`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(`Elección para la web de Matías Arriazu\n${texto}`);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  };

  const esInicial = grupos.every((g) => opciones[g.id] === inicial[g.id]);

  return (
    <div className="opciones">
      {abierto && (
        <section className="opciones-panel" aria-label="Opciones de diseño">
          <header className="opciones-cabeza">
            <div>
              <p className="opciones-titulo">Opciones de diseño</p>
              <p className="opciones-ayuda">
                Quedan guardadas en este navegador. El ocre aparece en el <a href={enlace('')}>inicio</a> (portada y Armonía en casa) y en{' '}
                <a href={enlace('cursos')}>Cursos</a>.
              </p>
            </div>
            <button type="button" className="opciones-cerrar" onClick={() => setAbierto(false)} aria-label="Cerrar opciones">
              ×
            </button>
          </header>

          {grupos.map((g) => {
            const elegida = g.opciones.find((o) => o.id === opciones[g.id]);
            return (
              <fieldset key={g.id} className="opciones-grupo">
                <legend>{g.nombre}</legend>
                <div className={`opciones-lista opciones-lista-${g.tipo || 'botones'}`}>
                  {g.opciones.map((o) => (
                    <Opcion key={o.id} grupo={g} o={o} elegida={opciones[g.id] === o.id} elegir={elegir} />
                  ))}
                </div>
                <p className="opciones-nota">{elegida?.nota}</p>
              </fieldset>
            );
          })}

          <div className="opciones-acciones">
            <button type="button" onClick={copiar}>{copiado ? 'Copiada' : 'Copiar elección'}</button>
            <button type="button" onClick={reiniciar} disabled={esInicial}>Lo inicial</button>
          </div>
        </section>
      )}
      <button type="button" className="opciones-boton" onClick={() => setAbierto((a) => !a)} aria-expanded={abierto}>
        Opciones
      </button>
    </div>
  );
}
