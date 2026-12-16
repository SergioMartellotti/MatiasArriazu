import { miniatura } from '../datos/videos.js';

export const foto = (nombre) => `${import.meta.env.BASE_URL}img/${nombre}`;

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
