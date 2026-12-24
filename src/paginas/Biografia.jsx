import { useState } from 'react';
import Icono from '../componentes/Icono.jsx';
import { Cabecera } from '../componentes/Marco.jsx';
import { entrevista } from '../datos/sitio.js';
import { escenarios } from '../datos/proyectos.js';
import { enlace } from '../ruta.js';
import { fotoWebp } from './comun.jsx';

const breve =
  'Matías Arriazu nació en Formosa. Es guitarrista, compositor y arreglador, y uno de los referentes actuales de la guitarra de ocho cuerdas. Compartió escenario con Mercedes Sosa, Liliana Herrero, Teresa Parodi, Juan Falú y Yamandu Costa. Grabó Peteî po (2016), De dos argentinos con Ernesto Snajer y Caçador de infância con Grazie Wirtti, dirigido por Egberto Gismonti para Carmo y ECM. Hoy toca a dúo con Malena Azul y enseña armonía e improvisación.';

const retrato = {
  ...fotoWebp('retrato-pared-verde'),
  alt: 'Matías Arriazu de pie junto a una pared de molduras verdes, con su guitarra de ocho cuerdas apoyada al lado.',
};

function Prensa() {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(breve);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  };
  return (
    <section className="franja franja-petroleo prensa">
      <h2>Para programas y prensa</h2>
      <div>
        <p>{breve}</p>
        <button type="button" className="boton" onClick={copiar}>
          <Icono nombre="copiar" tam={18} /> {copiado ? 'Biografía copiada' : 'Copiar la biografía breve'}
        </button>
        <p className="visualmente-oculto" role="status">{copiado && 'La biografía ya está en el portapapeles.'}</p>
      </div>
    </section>
  );
}

function Nombres({ titulo, lista }) {
  return (
    <div className="nombres">
      <h3>{titulo}</h3>
      <ul>{lista.map((n) => <li key={n}>{n}</li>)}</ul>
    </div>
  );
}

export default function Biografia() {
  return (
    <>
      <Cabecera titulo="Biografía" bajada="Guitarrista de ocho cuerdas, compositor y arreglador." foto={retrato} />

      <div className="franja franja-papel bio">
        <div className="bio-texto">
          <p className="entrada">
            Matías Arriazu nació en Formosa, en una familia con raíces tucumanas. Es guitarrista, compositor y arreglador, y uno de los referentes actuales de la guitarra de ocho cuerdas: desde sus composiciones y arreglos propone otra mirada sobre el instrumento.
          </p>
          <p>
            Su padre era muy ecléctico, y desde los nueve o diez años Matías escuchó de todo: folklore tradicional, tango, bossa nova, música clásica. Todo eso aparece hoy en su música sin un orden previo. Viene del folklore, pero no se plantea un género antes de componer: la idea llega primero y después encuentra su forma.
          </p>

          <h2>Entre Buenos Aires y Río de Janeiro</h2>
          <p>
            Estudió armonía en Buenos Aires, donde vive, y pasó varios años en Río de Janeiro. Allí formó un dúo con la cantora y compositora Grazie Wirtti. El primer disco del dúo tuvo producción de Yamandu Costa y la participación de Milton Nascimento.
          </p>
          <p>
            Egberto Gismonti los escuchó en las redes y los invitó a tocar en su concierto del CCK, en Buenos Aires. Después dirigió <cite>Caçador de infância</cite>, grabado en Alemania y editado por Carmo y ECM, con producción de Manfred Eicher.
          </p>

          <h2>Discos y formaciones</h2>
          <p>
            Grabó <cite>Peteî po</cite> (2016), su disco con la guitarra de ocho cuerdas al frente, y <cite>De dos argentinos</cite> a dúo con Ernesto Snajer. Participó de <cite>Estampas argentinas</cite> de Cecilia Pahl y de <a href={enlace('discos')}>discos de otros músicos</a>, como Liliana Herrero y Carlos Aguirre. Tocó en <a href={enlace('proyectos/guitarras-argentinas')}>Guitarras argentinas</a> junto a Marcelo Dellamea y Ernesto Snajer, y formó un trío con Mariano «Tiki» Cantero y Federico Arreseygor.
          </p>

          <h2>Hoy</h2>
          <p>
            Toca a dúo con <a href={enlace('proyectos/malena-azul')}>Malena Azul</a>. También enseña: en <a href={enlace('videos', { c: 'armonia' })}>Armonía en casa</a>, su serie de YouTube, explica recursos de armonía aplicados a la guitarra, y dicta <a href={enlace('cursos')}>cursos de armonía e improvisación</a>.
          </p>
        </div>

        <aside className="bio-lateral">
          <blockquote className="cita">
            <p>«Los sentimientos no tienen género.»</p>
            <footer>
              Entrevista de {entrevista.autor} en{' '}
              <a href={entrevista.url} target="_blank" rel="noreferrer">{entrevista.medio}</a>, {entrevista.fecha}.
            </footer>
          </blockquote>
          <dl className="datos">
            <div><dt>Nació en</dt><dd>Formosa, Argentina</dd></div>
            <div><dt>Vive en</dt><dd>Buenos Aires</dd></div>
            <div><dt>Instrumento</dt><dd>Guitarra de ocho cuerdas</dd></div>
            <div>
              <dt>Discos</dt>
              <dd><a href={enlace('discos')}><cite>Peteî po</cite>, <cite>De dos argentinos</cite>, <cite>Caçador de infância</cite></a></dd>
            </div>
          </dl>
        </aside>
      </div>

      <section className="franja franja-tinta escenarios">
        <div className="escenarios-cabeza">
          <h2>Escenarios compartidos</h2>
          <p>Tocó en festivales de la Argentina y del exterior, y compartió escenario con figuras de la música argentina y brasileña.</p>
        </div>
        <Nombres titulo="De la Argentina" lista={escenarios.argentina} />
        <Nombres titulo="Del Brasil" lista={escenarios.brasil} />
      </section>

      <Prensa />
    </>
  );
}
