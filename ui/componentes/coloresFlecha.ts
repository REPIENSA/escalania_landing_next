/*
 * Colores de la flecha viva y de sus estaciones. Va aparte del componente
 * para poder usarse también desde componentes del servidor.
 */

/** Sobre qué fondo va la flecha. */
export type FondoFlecha = 'oscuro' | 'claro';

/*
 * La regla de color de toda flecha viva: sobre fondo negro, línea, cabeza,
 * bocado y estaciones son blancos; sobre fondo blanco, negros. Lo que va
 * dentro de una estación (ícono, letra o número) lleva el color contrario.
 */
export const TONO_FLECHA: Record<FondoFlecha, string> = { oscuro: 'escalania.textoSobreOscuro', claro: 'escalania.textoSobreClaro' };
const CONTRARIO: Record<FondoFlecha, string> = { oscuro: 'escalania.textoSobreClaro', claro: 'escalania.textoSobreOscuro' };

/** Colores de una estación de la flecha, como el círculo de cada hito, según el fondo. */
export const coloresEstacion = (fondo: FondoFlecha) => ({ bgcolor: TONO_FLECHA[fondo], color: CONTRARIO[fondo] });
