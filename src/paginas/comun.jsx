import { miniatura } from '../datos/videos.js';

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

// Tapa de disco: la propia si está cargada, si no la del video del disco completo (recortada al cuadrado).
export function Tapa({ disco }) {
  return (
    <span className="tapa" style={disco.tapa ? undefined : { '--zoom': disco.zoom || 1.34 }}>
      <img
        src={disco.tapa ? foto(disco.tapa.replace(/^img\//, '')) : miniatura(disco.video)}
        alt={`Tapa de ${disco.titulo}`}
        loading="lazy"
      />
    </span>
  );
}
