import { useEffect, useMemo, useState } from 'react';
import Icono from './Icono.jsx';
import {
  DIAS, MESES, agenda, aFecha, claveDia, descargarIcs, filtrosAgenda, hoyClave, lugarYHora, mapa, ordenadas, pasaFiltro, pasadas, proximas, tipos,
} from '../datos/agenda.js';
import { sitio } from '../datos/sitio.js';
import { enlace, reemplazarParams } from '../ruta.js';

const SEMANA = [1, 2, 3, 4, 5, 6, 0].map((i) => DIAS[i]); // desde el lunes
const datosFiltro = (id) => filtrosAgenda.find((f) => f.id === id);
const mesDe = (fecha) => ({ a: fecha.getFullYear(), m: fecha.getMonth() });

// Si todas las próximas fechas son de ejemplo alcanza con un aviso arriba; si hay mezcla, se marca cada una.
const futurasCargadas = proximas();
export const hayEjemplos = futurasCargadas.some((e) => e.ejemplo);
const hayMezcla = hayEjemplos && futurasCargadas.some((e) => !e.ejemplo);

function Dia({ fecha }) {
  const f = aFecha(fecha);
  return (
    <time className="dia" dateTime={fecha}>
      <span className="dia-numero">{f.getDate()}</span>
      <span className="dia-mes">{MESES[f.getMonth()]}</span>
      <span className="dia-semana">{fecha < hoyClave() ? f.getFullYear() : DIAS[f.getDay()]}</span>
    </time>
  );
}

// Una fecha en un renglón, para el inicio: lleva al calendario con ese día elegido.
export function FilaFecha({ e }) {
  return (
    <a className={`fila-fecha de-${e.tipo}`} href={enlace('agenda', { dia: e.fecha })}>
      <Dia fecha={e.fecha} />
      <span className="fila-fecha-donde">
        <span className="fila-fecha-ciudad">{e.ciudad}</span>
        {/* En el celular la hora va acá, al lado del lugar, y la columna de la derecha se oculta. */}
        <span className="fila-fecha-lugar">
          {e.lugar || 'Lugar a confirmar'}{e.hora && <span className="hora-celular">, {e.hora} h</span>}
        </span>
      </span>
      <span className="fila-fecha-que">{e.titulo}</span>
      <span className="fila-fecha-hora">{e.hora && `${e.hora} h`}</span>
    </a>
  );
}

// Cuando no queda ninguna fecha por venir, dice dónde enterarse de las próximas.
export function SinFechas() {
  const instagram = sitio.redes.find((r) => r.id === 'instagram');
  return (
    <div className="vacio">
      <p>Por ahora no hay fechas confirmadas. Matías las anuncia en Instagram.</p>
      <a className="enlace" href={instagram.url} target="_blank" rel="noreferrer">
        <span>Ir a {instagram.usuario}</span><Icono nombre="externo" tam={16} />
      </a>
    </div>
  );
}

// Una fecha con todos sus datos. Lo que cambia de una a otra es la ciudad: por eso va de título.
export function Evento({ e }) {
  const pasado = e.fecha < hoyClave();
  const tituloPrimero = e.online || pasado;
  return (
    <article className={`evento de-${e.tipo}`}>
      <Dia fecha={e.fecha} />
      <div className="evento-info">
        <h3 className="evento-titulo">{tituloPrimero ? e.titulo : e.ciudad}</h3>
        <p className="evento-lugar">
          {e.tipo === 'curso' && `${tipos.curso}. `}{lugarYHora(e)}
        </p>
        {!tituloPrimero && <p>{e.titulo}</p>}
        {e.detalle && <p>{e.detalle}</p>}
        {hayMezcla && e.ejemplo && <p className="marca-ejemplo">Fecha de ejemplo</p>}
        {(!pasado || e.enlace) && (
          <div className="evento-acciones">
            {e.entradas && !pasado && (
              <a className="boton boton-chico" href={e.entradas} target="_blank" rel="noreferrer">Entradas</a>
            )}
            {!pasado && (
              <button type="button" className="enlace" onClick={() => descargarIcs(e)}>
                <Icono nombre="agendar" tam={18} /><span>Agendar</span>
              </button>
            )}
            {!pasado && !e.online && e.lugar && (
              <a className="enlace" href={mapa(e)} target="_blank" rel="noreferrer">
                <Icono nombre="ubicacion" tam={18} /><span>Cómo llegar</span>
              </a>
            )}
            {e.enlace && (
              <a className="enlace" href={e.enlace} target="_blank" rel="noreferrer">
                <span>Ver la nota</span><Icono nombre="externo" tam={16} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

// Un día con fecha, dentro de la grilla del mes.
function BotonDia({ fecha, eventos, elegido, elegir }) {
  const donde = eventos.map((e) => (e.online ? `${e.titulo}, en línea` : `${e.titulo} en ${e.ciudad}`)).join('; ');
  return (
    <button
      type="button"
      onClick={elegir}
      aria-pressed={elegido}
      aria-label={`${fecha.getDate()} de ${MESES[fecha.getMonth()]}: ${donde}`}
    >
      <span className="mes-numero">{fecha.getDate()}</span>
      <span className="mes-ciudad">{eventos.length > 1 ? `${eventos.length} fechas` : eventos[0].ciudad.split(',')[0]}</span>
    </button>
  );
}

// Calendario mensual y lista. Arranca en el mes de la próxima fecha, o en el día que venga en la dirección (?dia=).
export default function Calendario({ params }) {
  const pedido = params.get('dia');
  const diaPedido = agenda.some((e) => e.fecha === pedido) ? pedido : null;
  const primera = proximas()[0];
  const [mes, setMes] = useState(() => mesDe(diaPedido ? aFecha(diaPedido) : primera ? aFecha(primera.fecha) : new Date()));
  const [vista, setVista] = useState('mes');
  const [filtro, setFiltro] = useState('todos');
  const [dia, setDia] = useState(diaPedido);

  // Deja el día en la dirección, para poder compartir una fecha.
  useEffect(() => reemplazarParams('agenda', { dia }), [dia]);

  const visibles = useMemo(() => agenda.filter((e) => pasaFiltro(e, filtro)), [filtro]);
  const porDia = useMemo(() => {
    const dias = {};
    visibles.forEach((e) => (dias[e.fecha] ||= []).push(e));
    return dias;
  }, [visibles]);

  const semanas = useMemo(() => {
    const desfase = (new Date(mes.a, mes.m, 1).getDay() + 6) % 7; // semana desde el lunes
    const total = new Date(mes.a, mes.m + 1, 0).getDate();
    const dias = [...Array(desfase).fill(null), ...Array.from({ length: total }, (_, i) => new Date(mes.a, mes.m, i + 1))];
    while (dias.length % 7) dias.push(null);
    return Array.from({ length: dias.length / 7 }, (_, i) => dias.slice(i * 7, i * 7 + 7));
  }, [mes]);

  const delMes = ordenadas(visibles.filter((e) => { const x = mesDe(aFecha(e.fecha)); return x.a === mes.a && x.m === mes.m; }));
  const mostradas = dia ? delMes.filter((e) => e.fecha === dia) : delMes;

  const irAlMes = (fecha) => {
    setDia(null);
    setMes(mesDe(fecha));
  };
  const elegirFiltro = (id) => {
    setFiltro(id);
    setDia(null);
  };

  const futuras = proximas(visibles);
  const viejas = pasadas(visibles);
  const hoy = hoyClave();

  // Agrupa la lista por mes.
  const grupos = [];
  futuras.forEach((e) => {
    const f = aFecha(e.fecha);
    const clave = `${MESES[f.getMonth()]} ${f.getFullYear()}`;
    const g = grupos.find((x) => x.clave === clave);
    if (g) g.eventos.push(e);
    else grupos.push({ clave, eventos: [e] });
  });

  return (
    <div className="calendario">
      <div className="calendario-barra">
        <div className="pestanas" role="group" aria-label="Filtrar por tipo de fecha">
          {filtrosAgenda.map((f) => (
            <button key={f.id} type="button" className="pestana" aria-pressed={filtro === f.id} onClick={() => elegirFiltro(f.id)}>
              {f.nombre}
            </button>
          ))}
        </div>
        <div className="pestanas" role="group" aria-label="Forma de ver la agenda">
          <button type="button" className="pestana" aria-pressed={vista === 'mes'} onClick={() => setVista('mes')}>
            <Icono nombre="grilla" tam={18} /> Calendario
          </button>
          <button type="button" className="pestana" aria-pressed={vista === 'lista'} onClick={() => setVista('lista')}>
            <Icono nombre="lista" tam={18} /> Lista
          </button>
        </div>
      </div>

      {hayEjemplos && (
        <p className="aviso">
          Las próximas fechas son de ejemplo, para mostrar cómo funciona el calendario. Se reemplazan por las fechas reales de Matías.
        </p>
      )}

      {vista === 'mes' ? (
        <div className="calendario-mes">
          <div className="mes">
            <div className="mes-cabeza">
              <h2 className="mes-nombre" aria-live="polite">{MESES[mes.m]} <span>{mes.a}</span></h2>
              <div className="mes-botones">
                <button type="button" className="enlace" onClick={() => irAlMes(new Date())}><span>Hoy</span></button>
                <button type="button" className="redondo" onClick={() => irAlMes(new Date(mes.a, mes.m - 1, 1))} aria-label="Mes anterior">
                  <Icono nombre="izquierda" tam={20} />
                </button>
                <button type="button" className="redondo" onClick={() => irAlMes(new Date(mes.a, mes.m + 1, 1))} aria-label="Mes siguiente">
                  <Icono nombre="derecha" tam={20} />
                </button>
              </div>
            </div>
            <table className="mes-grilla">
              <caption className="visualmente-oculto">Fechas de {MESES[mes.m]} de {mes.a}</caption>
              <thead>
                <tr>
                  {SEMANA.map((d) => <th key={d} scope="col"><abbr title={d}>{d.slice(0, 2)}</abbr></th>)}
                </tr>
              </thead>
              <tbody>
                {semanas.map((semana, fila) => (
                  <tr key={`${mes.a}-${mes.m}-${fila}`}>
                    {semana.map((c, i) => {
                      if (!c) return <td key={i} />;
                      const clave = claveDia(c);
                      const eventos = porDia[clave];
                      const clases = [
                        'mes-celda',
                        eventos?.every((e) => e.tipo === 'curso') && 'de-curso',
                        clave === hoy && 'hoy',
                        clave < hoy && 'pasado',
                      ].filter(Boolean).join(' ');
                      return (
                        <td key={i} aria-current={clave === hoy ? 'date' : undefined}>
                          <div className={clases}>
                            {eventos
                              ? <BotonDia fecha={c} eventos={eventos} elegido={dia === clave} elegir={() => setDia(dia === clave ? null : clave)} />
                              : <span className="mes-numero">{c.getDate()}</span>}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mes-referencias" aria-hidden="true">
              <span><i className="punto punto-concierto" /> Concierto</span>
              <span><i className="punto punto-curso" /> Curso</span>
            </p>
          </div>

          <div className="mes-fechas">
            <div className="mes-fechas-cabeza">
              <h3>{dia ? `${aFecha(dia).getDate()} de ${MESES[mes.m]}` : `Fechas de ${MESES[mes.m]}`}</h3>
              {dia && <button type="button" className="enlace" onClick={() => setDia(null)}><span>Ver todo el mes</span></button>}
            </div>
            {mostradas.length ? (
              <div className="lista-eventos">
                {mostradas.map((e) => <Evento key={e.id} e={e} />)}
              </div>
            ) : !primera ? (
              <SinFechas />
            ) : (
              <div className="vacio">
                <p>No hay {datosFiltro(filtro).vacio} en {MESES[mes.m]}.</p>
                {futuras[0] && (
                  <button type="button" className="boton" onClick={() => irAlMes(aFecha(futuras[0].fecha))}>Ir a la próxima fecha</button>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="calendario-lista">
          {grupos.length ? (
            grupos.map((g) => (
              <section key={g.clave} className="grupo-mes">
                <h2 className="grupo-mes-nombre">{g.clave}</h2>
                <div className="lista-eventos">
                  {g.eventos.map((e) => <Evento key={e.id} e={e} />)}
                </div>
              </section>
            ))
          ) : !primera ? (
            <SinFechas />
          ) : (
            <div className="vacio">
              <p>No hay {datosFiltro(filtro).proximos}.</p>
              <button type="button" className="boton" onClick={() => elegirFiltro('todos')}>Ver todas las fechas</button>
            </div>
          )}
        </div>
      )}

      {viejas.length > 0 && (
        <details className="historial">
          <summary>Fechas anteriores <Icono nombre="derecha" tam={22} /></summary>
          <div className="lista-eventos">
            {viejas.map((e) => <Evento key={e.id} e={e} />)}
          </div>
        </details>
      )}
    </div>
  );
}
