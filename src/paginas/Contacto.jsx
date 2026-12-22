import { useRef, useState } from 'react';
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

const ayudas = {
  contrataciones: 'Contá la fecha, la ciudad, el lugar y con qué formación te interesa: solo, a dúo con Malena Azul u otra.',
  cursos: 'Contá qué instrumento tocás y qué te interesa estudiar.',
  material: 'Contá qué material te interesa y desde qué país escribís.',
  prensa: 'Contá el medio, el tema y los plazos.',
  otro: '',
};

const pareceCorreo = (texto) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto);

// Revisa los campos obligatorios y devuelve un mensaje por cada uno que falta o está mal.
const revisar = ({ nombre, correo, mensaje }) => {
  const errores = {};
  if (!nombre) errores.nombre = 'Escribí tu nombre.';
  if (!correo) errores.correo = 'Escribí tu correo, para que Matías pueda responderte.';
  else if (!pareceCorreo(correo)) errores.correo = 'Revisá el correo: tiene que ser como nombre@ejemplo.com.';
  if (!mensaje) errores.mensaje = 'Escribí el mensaje.';
  return errores;
};

// Sin servidor: el formulario arma un correo con los datos y lo abre en el programa de correo.
export default function Contacto({ params }) {
  const inicialMotivo = motivos.some((m) => m.id === params.get('motivo')) ? params.get('motivo') : 'contrataciones';
  const curso = cursos.find((c) => c.id === params.get('curso'));
  const [motivo, setMotivo] = useState(inicialMotivo);
  const [errores, setErrores] = useState({});
  const [sinCorreo, setSinCorreo] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const formulario = useRef(null);

  const enviar = (e) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const campos = {
      nombre: datos.get('nombre').trim(),
      correo: datos.get('correo').trim(),
      ciudad: datos.get('ciudad').trim(),
      mensaje: datos.get('mensaje').trim(),
    };
    const nuevos = revisar(campos);
    setErrores(nuevos);
    setEnviado(false);
    const primero = Object.keys(nuevos)[0];
    if (primero) {
      formulario.current?.elements[primero]?.focus();
      return;
    }
    if (!sitio.correo) {
      setSinCorreo(true);
      return;
    }
    const asunto = `${motivos.find((m) => m.id === motivo).nombre}: ${campos.nombre}`;
    const cuerpo = `${campos.mensaje}\n\n${campos.nombre}\n${campos.correo}${campos.ciudad ? `\n${campos.ciudad}` : ''}`;
    window.location.href = `mailto:${sitio.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    setEnviado(true);
  };

  // Al corregir un campo, su mensaje de error se va.
  const alEscribir = (e) => {
    const { name } = e.target;
    if (!errores[name]) return;
    setErrores((previos) => {
      const resto = { ...previos };
      delete resto[name];
      return resto;
    });
  };

  const ayuda = ayudas[motivo];
  const describir = (campo, ...otros) => [errores[campo] && `error-${campo}`, ...otros].filter(Boolean).join(' ') || undefined;

  return (
    <>
      <Cabecera titulo="Contacto" bajada="Contrataciones, cursos y prensa." />
      <section className="franja franja-papel">
        <div className="contenedor contacto">
          <form ref={formulario} className="formulario" onSubmit={enviar} onInput={alEscribir} noValidate>
            {!sitio.correo && (
              <p className="aviso">
                Falta cargar el correo de Matías, así que por ahora el formulario no envía. Mientras tanto se le puede escribir por Instagram.
              </p>
            )}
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
                <input name="nombre" autoComplete="name" required aria-invalid={Boolean(errores.nombre)} aria-describedby={describir('nombre')} />
                {errores.nombre && <span id="error-nombre" className="campo-error">{errores.nombre}</span>}
              </label>
              <label>
                Correo
                <input
                  name="correo"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  aria-invalid={Boolean(errores.correo)}
                  aria-describedby={describir('correo')}
                />
                {errores.correo && <span id="error-correo" className="campo-error">{errores.correo}</span>}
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
                  aria-invalid={Boolean(errores.mensaje)}
                  aria-describedby={describir('mensaje', ayuda && 'ayuda-mensaje')}
                />
                {errores.mensaje && <span id="error-mensaje" className="campo-error">{errores.mensaje}</span>}
                {ayuda && <span id="ayuda-mensaje" className="ayuda">{ayuda}</span>}
              </label>
            </div>
            {sinCorreo && (
              <p className="error" role="alert">
                Todavía no está cargado el correo de Matías. Mientras tanto, escribile por Instagram.
              </p>
            )}
            {enviado && (
              <p className="exito" role="status">
                Se abrió tu programa de correo con el mensaje listo para enviar. Si no se abrió, escribile a{' '}
                <a href={`mailto:${sitio.correo}`}>{sitio.correo}</a>.
              </p>
            )}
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
