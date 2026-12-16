import { useState } from 'react';
import { Cabecera, Redes } from '../componentes/Marco.jsx';
import { cursos } from '../datos/cursos.js';
import { sitio } from '../datos/sitio.js';

const motivos = [
  { id: 'contrataciones', nombre: 'Contrataciones y conciertos' },
  { id: 'cursos', nombre: 'Cursos y clases' },
  { id: 'material', nombre: 'Libro de armonía y e-books' },
  { id: 'prensa', nombre: 'Prensa y entrevistas' },
  { id: 'otro', nombre: 'Otro tema' },
];

// Sin servidor: el formulario arma un correo con los datos y lo abre en el programa de correo.
export default function Contacto({ params }) {
  const inicialMotivo = motivos.some((m) => m.id === params.get('motivo')) ? params.get('motivo') : 'contrataciones';
  const curso = cursos.find((c) => c.id === params.get('curso'));
  const [motivo, setMotivo] = useState(inicialMotivo);
  const [error, setError] = useState('');
  const [enviado, setEnviado] = useState(false);

  const enviar = (e) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const nombre = datos.get('nombre').trim();
    const correo = datos.get('correo').trim();
    const mensaje = datos.get('mensaje').trim();
    if (!nombre || !correo || !mensaje) {
      setError('Completá tu nombre, tu correo y el mensaje para poder escribirle a Matías.');
      return;
    }
    if (!sitio.correo) {
      setError('Todavía no está cargado el correo de Matías. Mientras tanto, escribile por Instagram.');
      return;
    }
    setError('');
    const asunto = `${motivos.find((m) => m.id === motivo).nombre}: ${nombre}`;
    const cuerpo = `${mensaje}\n\n${nombre}\n${correo}${datos.get('ciudad') ? `\n${datos.get('ciudad')}` : ''}`;
    window.location.href = `mailto:${sitio.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    setEnviado(true);
  };

  const ayuda = {
    contrataciones: 'Contá la fecha, la ciudad, el lugar y con qué formación te interesa (solo, dúo con Malena Azul, Guitarras argentinas, trío).',
    cursos: 'Contá qué instrumento tocás y qué te interesa estudiar.',
    material: 'Contá qué material te interesa y desde qué país escribís.',
    prensa: 'Contá el medio, el tema y los plazos.',
    otro: '',
  }[motivo];

  return (
    <>
      <Cabecera titulo="Contacto" bajada="Contrataciones, cursos y prensa." />
      <section className="franja franja-papel">
        <div className="contenedor contacto">
          <form className="formulario" onSubmit={enviar} noValidate>
            <fieldset className="motivos">
              <legend>¿Sobre qué querés escribir?</legend>
              <div className="chips">
                {motivos.map((m) => (
                  <label key={m.id} className="chip chip-radio">
                    <input type="radio" name="motivo" value={m.id} checked={motivo === m.id} onChange={() => setMotivo(m.id)} />
                    {m.nombre}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="campos">
              <label>
                Nombre
                <input name="nombre" autoComplete="name" required />
              </label>
              <label>
                Correo
                <input name="correo" type="email" autoComplete="email" required />
              </label>
              <label className="campo-ancho">
                <span>Ciudad <span className="opcional">(opcional)</span></span>
                <input name="ciudad" autoComplete="address-level2" />
              </label>
              <label className="campo-ancho">
                Mensaje
                <textarea
                  name="mensaje"
                  rows="6"
                  required
                  defaultValue={curso ? `Hola, Matías. Me interesa el curso de ${curso.nombre.toLowerCase()}.` : ''}
                  aria-describedby="ayuda-mensaje"
                />
                {ayuda && <span id="ayuda-mensaje" className="ayuda">{ayuda}</span>}
              </label>
            </div>
            {error && <p className="error" role="alert">{error}</p>}
            {enviado && !error && <p className="exito" role="status">Se abrió tu programa de correo con el mensaje listo para enviar.</p>}
            <button type="submit" className="boton boton-tinta">Escribir a Matías</button>
          </form>

          <aside className="contacto-lateral">
            <h2>También por redes</h2>
            <p>Matías publica sus videos, cursos y fechas en YouTube e Instagram.</p>
            <Redes className="redes-grandes" />
            <ul className="lista-redes">
              {sitio.redes.map((r) => (
                <li key={r.id}>
                  <a href={r.url} target="_blank" rel="noreferrer">{r.nombre}: {r.url.replace('https://www.', '')}</a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
