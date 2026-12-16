import { useCallback, useEffect, useState } from 'react';

// La botonera de opciones: para probar la rugosidad del ocre (portada, Armonía en casa, cursos).
// La elección queda guardada en el navegador de quien la prueba. Todos entran con `inicial`.
// Para dejar un diseño fijo sin botonera: MOSTRAR_OPCIONES = false (se oculta y todos ven `inicial`).
// Cada grupo se aplica como un atributo en <html> (data-textura, data-intensidad) y el CSS hace el resto.
// Las texturas están en src/assets/texturas/ y sus estilos en styles.css («Texturas del ocre»).
// Diciembre de 2026: el usuario eligió Afiche, más tenue que «suave», y sacar la botonera.
export const MOSTRAR_OPCIONES = false;

export const inicial = {
  textura: 'afiche',
  intensidad: 'tenue',
};

// tipo: 'texturas' muestra un cuadrito ocre con cada textura; el resto, botones.
export const grupos = [
  {
    id: 'textura',
    nombre: 'Textura del ocre',
    tipo: 'texturas',
    opciones: [
      { id: 'lisa', nombre: 'Lisa', nota: 'Ocre parejo, sin textura: como estaba antes.' },
      { id: 'papel', nombre: 'Papel', nota: 'Manchas suaves y grano fino, como la miniatura de Armonía en casa.' },
      { id: 'gastado', nombre: 'Gastado', nota: 'Papel viejo: manchas marcadas y los bordes más oscuros.' },
      { id: 'afiche', nombre: 'Afiche', nota: 'Puntitos de tinta, como un afiche de peña impreso en serigrafía.' },
      { id: 'fibra', nombre: 'Fibra', nota: 'Hebras cortas, como el papel madera o la cartulina.' },
      { id: 'lienzo', nombre: 'Lienzo', nota: 'La trama de una tela.' },
    ],
  },
  {
    id: 'intensidad',
    nombre: 'Intensidad',
    opciones: [
      { id: 'tenue', nombre: 'Tenue', nota: 'Apenas se nota: le saca lo plano al ocre.' },
      { id: 'suave', nombre: 'Suave', nota: 'Se nota de cerca.' },
      { id: 'media', nombre: 'Media', nota: 'Se nota sin distraer.' },
      { id: 'marcada', nombre: 'Marcada', nota: 'Bien visible, más artesanal.' },
    ],
  },
];

const CLAVE = 'ma-opciones';

function validas(o) {
  const salida = { ...inicial };
  for (const g of grupos) {
    if (g.opciones.some((op) => op.id === o?.[g.id])) salida[g.id] = o[g.id];
  }
  return salida;
}

export function opcionesGuardadas() {
  if (!MOSTRAR_OPCIONES) return inicial;
  try {
    return validas(JSON.parse(localStorage.getItem(CLAVE) || '{}'));
  } catch {
    return inicial;
  }
}

export function aplicarOpciones(opciones) {
  const raiz = document.documentElement;
  for (const g of grupos) raiz.dataset[g.id] = opciones[g.id];
}

export function useOpciones() {
  const [opciones, setOpciones] = useState(opcionesGuardadas);

  useEffect(() => {
    aplicarOpciones(opciones);
    if (MOSTRAR_OPCIONES) {
      try {
        localStorage.setItem(CLAVE, JSON.stringify(opciones));
      } catch {
        // sin almacenamiento (modo privado): la elección dura hasta cerrar la pestaña
      }
    }
  }, [opciones]);

  const elegir = useCallback((grupo, valor) => setOpciones((o) => ({ ...o, [grupo]: valor })), []);
  const reiniciar = useCallback(() => setOpciones(inicial), []);

  return { opciones, elegir, reiniciar };
}
