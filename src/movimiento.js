// Opción «reducir movimiento» del sistema. Se consulta en cada uso porque se puede cambiar con la página abierta.
export const pideQuietud = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

// Para scrollTo, scrollBy y scrollIntoView: el desplazamiento suave también es movimiento.
export const desplazamiento = () => (pideQuietud() ? 'auto' : 'smooth');
