import { miniaturaWebp } from '../datos/videos.js';

export const foto = (nombre) => `${import.meta.env.BASE_URL}img/${nombre}`;

// Fotos propias en webp, en varios anchos (se generan desde material/fotos-originales).
// Con srcSet el navegador baja la más chica que alcanza para la pantalla.
const anchos = {
  'portada-youtube': [960, 1600, 2400],
  'portada-youtube-movil': [720, 1170],
  'duo-malena-azul': [800, 1333],
  'retrato-pared-verde': [800, 1200],
};

export const fotoWebp = (nombre) => {
  const lista = anchos[nombre];
  return {
    src: foto(`${nombre}-${lista.at(-1)}.webp`),
    srcSet: lista.map((a) => `${foto(`${nombre}-${a}.webp`)} ${a}w`).join(', '),
  };
};

// En los textos de datos/, lo que va *entre asteriscos* sale en cursiva: títulos de discos y de temas.
export const conCursivas = (texto) => texto.split('*').map((parte, i) => (i % 2 ? <cite key={i}>{parte}</cite> : parte));

// Tapa de disco: la propia si está cargada; si no, la del video del disco completo, recortada al cuadrado.
export function Tapa({ disco }) {
  const propia = disco.tapa && foto(disco.tapa.replace(/^img\//, ''));
  return (
    <span className="tapa" style={!propia && disco.zoom ? { '--zoom': disco.zoom } : undefined}>
      <img src={propia || miniaturaWebp(disco.video, disco.archivo)} alt={`Tapa de ${disco.titulo}`} loading="lazy" decoding="async" />
    </span>
  );
}
