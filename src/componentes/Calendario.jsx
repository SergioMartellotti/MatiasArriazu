import { useMemo, useState } from 'react';
import Icono from './Icono.jsx';
import {
  DIAS, MESES, agenda, aFecha, claveDia, descargarIcs, filtrosAgenda, hoyClave, mapa, pasaFiltro, pasadas, proximas, tipos,
} from '../datos/agenda.js';

const SEMANA = ['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do'];
const mesCorto = (i) => MESES[i].slice(0, 3);
const datosFiltro = (id) => filtrosAgenda.find((f) => f.id === id);

export function Evento({ e, compacto = false, resaltado = false }) {
  const f = aFecha(e.fecha);
  const pasado = e.fecha < hoyClave();
  const rotulo = tipos[e.tipo];
  return (
    <article className={`evento ${compacto ? 'evento-compacto' : ''} ${resaltado ? 'resaltado' : ''} evento-${e.tipo}`}>
      <p className="evento-dia">
        <span className="evento-numero">{f.getDate()}</span>
        <span className="evento-mes">{mesCorto(f.getMonth())}{pasado ? ` ${f.getFullYear()}` : ''}</span>
        <span className="evento-semana">{DIAS[f.getDay()]}</span>
      </p>
      <div className="evento-info">
        <p className="evento-tipo">
          {rotulo}
          {e.ejemplo && <span className="marca-ejemplo">Fecha de ejemplo</span>}
        </p>
        <h3 className="evento-titulo">{e.titulo}</h3>
        <p className="evento-lugar">
          {e.online ? e.lugar : `${e.lugar}, ${e.ciudad}`}. <span className="evento-hora">{e.hora} h</span>
        </p>
        {e.detalle && !compacto && <p className="evento-detalle">{e.detalle}</p>}
      </div>
      {!compacto && (
        <div className="evento-acciones">
          {e.entradas && !pasado && (
            <a className="boton boton-principal boton-chico" href={e.entradas} target="_blank" rel="noreferrer">Entradas</a>
          )}
          {!pasado && (
            <button type="button" className="accion" onClick={() => descargarIcs(e)}>
              <Icono nombre="agendar" tam={18} /> Agendar
            </button>
          )}
          {!pasado && !e.online && (
            <a className="accion" href={mapa(e)} target="_blank" rel="noreferrer">
              <Icono nombre="ubicacion" tam={18} /> Cómo llegar
            </a>
          )}
          {e.enlace && (
            <a className="accion" href={e.enlace} target="_blank" rel="noreferrer">
              <Icono nombre="externo" tam={18} /> Ver la nota
            </a>
          )}
        </div>
      )}
    </article>
  );
}

function Filtros({ filtro, setFiltro }) {
  return (
    <div className="chips" role="group" aria-label="Filtrar por tipo de fecha">
      {filtrosAgenda.map((f) => (
        <button key={f.id} type="button" className="chip" aria-pressed={filtro === f.id} onClick={() => setFiltro(f.id)}>
          {f.nombre}
        </button>
      ))}
    </div>
  );
}

// Calendario mensual + lista. Arranca en el mes de la próxima fecha.
export default function Calendario() {
  const primera = proximas()[0];
  const base = primera ? aFecha(primera.fecha) : new Date();
  const [mes, setMes] = useState({ a: base.getFullYear(), m: base.getMonth() });
  const [vista, setVista] = useState('mes');
  const [filtro, setFiltro] = useState('todos');
  const [dia, setDia] = useState(null);

  const visibles = useMemo(() => agenda.filter((e) => pasaFiltro(e, filtro)), [filtro]);
  const porDia = useMemo(() => {
    const mapaDias = {};
    visibles.forEach((e) => (mapaDias[e.fecha] ||= []).push(e));
    return mapaDias;
  }, [visibles]);

  const celdas = useMemo(() => {
    const primero = new Date(mes.a, mes.m, 1);
    const desfase = (primero.getDay() + 6) % 7; // semana desde el lunes
    const diasMes = new Date(mes.a, mes.m + 1, 0).getDate();
    const lista = Array.from({ length: desfase }, () => null);
    for (let d = 1; d <= diasMes; d++) lista.push(new Date(mes.a, mes.m, d));
    while (lista.length % 7) lista.push(null);
    return lista;
  }, [mes]);

  const delMes = visibles
    .filter((e) => {
      const f = aFecha(e.fecha);
      return f.getFullYear() === mes.a && f.getMonth() === mes.m;
    })
    .sort((x, y) => x.fecha.localeCompare(y.fecha));
  const mostradas = dia ? delMes.filter((e) => e.fecha === dia) : delMes;

  const mover = (paso) => {
    setDia(null);
    setMes(({ a, m }) => {
      const n = new Date(a, m + paso, 1);
      return { a: n.getFullYear(), m: n.getMonth() };
    });
  };
  const irHoy = () => {
    const h = new Date();
    setDia(null);
    setMes({ a: h.getFullYear(), m: h.getMonth() });
  };

  const futuras = proximas(visibles);
  const viejas = pasadas(visibles);
  const hayEjemplos = proximas().some((e) => e.ejemplo);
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
      {hayEjemplos && (
        <p className="aviso">
          Las próximas fechas son de ejemplo, para mostrar cómo funciona el calendario. Se reemplazan por las fechas reales de Matías.
        </p>
      )}

      <div className="calendario-barra">
        <div className="alternar" role="group" aria-label="Forma de ver la agenda">
          <button type="button" aria-pressed={vista === 'mes'} onClick={() => setVista('mes')}>
            <Icono nombre="grilla" tam={18} /> Calendario
          </button>
          <button type="button" aria-pressed={vista === 'lista'} onClick={() => setVista('lista')}>
            <Icono nombre="lista" tam={18} /> Lista
          </button>
        </div>
        <Filtros filtro={filtro} setFiltro={(f) => { setFiltro(f); setDia(null); }} />
      </div>

      {vista === 'mes' ? (
        <div className="calendario-mes">
          <div className="mes">
            <div className="mes-cabeza">
              <h2 className="mes-nombre" aria-live="polite">
                {MESES[mes.m]} <span>{mes.a}</span>
              </h2>
              <div className="mes-botones">
                <button type="button" className="enlace-simple" onClick={irHoy}>Hoy</button>
                <button type="button" className="redondo" onClick={() => mover(-1)} aria-label="Mes anterior">
                  <Icono nombre="izquierda" tam={20} />
                </button>
                <button type="button" className="redondo" onClick={() => mover(1)} aria-label="Mes siguiente">
                  <Icono nombre="derecha" tam={20} />
                </button>
              </div>
            </div>
            <div className="mes-grilla" role="grid" aria-label={`${MESES[mes.m]} de ${mes.a}`}>
              <div role="row" className="mes-semana">
                {SEMANA.map((d) => (
                  <span key={d} role="columnheader" className="mes-dia-nombre">{d}</span>
                ))}
              </div>
              {Array.from({ length: celdas.length / 7 }, (_, fila) => (
                <div role="row" className="mes-semana" key={fila}>
                  {celdas.slice(fila * 7, fila * 7 + 7).map((c, i) => {
                    if (!c) return <span role="gridcell" key={i} className="mes-celda vacia" />;
                    const clave = claveDia(c);
                    const evs = porDia[clave];
                    const soloCursos = evs?.every((e) => e.tipo === 'curso');
                    const clases = `mes-celda ${evs ? 'con-fecha' : ''} ${soloCursos ? 'de-curso' : ''} ${clave === hoy ? 'hoy' : ''} ${dia === clave ? 'elegido' : ''} ${clave < hoy ? 'pasado' : ''}`;
                    return (
                      <span role="gridcell" key={i} className={clases}>
                        {evs ? (
                          <button
                            type="button"
                            onClick={() => setDia(dia === clave ? null : clave)}
                            aria-pressed={dia === clave}
                            aria-label={`${c.getDate()} de ${MESES[c.getMonth()]}: ${evs.map((e) => `${e.titulo} en ${e.ciudad}`).join('; ')}`}
                          >
                            <span className="mes-numero">{c.getDate()}</span>
                            <span className="mes-ciudad" aria-hidden="true">
                              {evs[0].ciudad.split(',')[0]}{evs.length > 1 ? ` y ${evs.length - 1} más` : ''}
                            </span>
                          </button>
                        ) : (
                          <span className="mes-numero">{c.getDate()}</span>
                        )}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
            <p className="mes-referencias" aria-hidden="true">
              <span><i className="punto punto-concierto" /> Concierto</span>
              <span><i className="punto punto-curso" /> Curso</span>
            </p>
          </div>

          <div className="mes-fechas">
            <div className="mes-fechas-cabeza">
              <h3>
                {dia ? `${aFecha(dia).getDate()} de ${MESES[mes.m]}` : `Fechas de ${MESES[mes.m]}`}
              </h3>
              {dia && (
                <button type="button" className="enlace-simple" onClick={() => setDia(null)}>Ver todo el mes</button>
              )}
            </div>
            {mostradas.length ? (
              <div className="lista-eventos">
                {mostradas.map((e) => <Evento key={e.id} e={e} />)}
              </div>
            ) : (
              <div className="vacio">
                <p>No hay {datosFiltro(filtro).vacio} en {MESES[mes.m]}.</p>
                {futuras[0] && (
                  <button
                    type="button"
                    className="boton boton-borde"
                    onClick={() => {
                      const f = aFecha(futuras[0].fecha);
                      setMes({ a: f.getFullYear(), m: f.getMonth() });
                      setDia(null);
                    }}
                  >
                    Ir a la próxima fecha
                  </button>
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
          ) : (
            <div className="vacio">
              <p>No hay {datosFiltro(filtro).proximos}.</p>
              <button type="button" className="boton boton-borde" onClick={() => setFiltro('todos')}>Ver todas las fechas</button>
            </div>
          )}
        </div>
      )}

      {viejas.length > 0 && (
        <details className="historial">
          <summary>Fechas anteriores ({viejas.length})</summary>
          <div className="lista-eventos">
            {viejas.map((e) => <Evento key={e.id} e={e} />)}
          </div>
        </details>
      )}
    </div>
  );
}
