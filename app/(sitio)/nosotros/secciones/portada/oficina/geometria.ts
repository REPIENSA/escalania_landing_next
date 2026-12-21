/*
 * Geometría de la oficina en 3D isométrico.
 *
 * El piso es un rombo: `piso(i, j)` lleva una posición del piso (i y j de 0 a
 * 1) a coordenadas del dibujo. Avanzar en i va hacia abajo a la derecha y
 * avanzar en j, hacia abajo a la izquierda. La pared derecha es un plano
 * inclinado: lo que se dibuja dentro de `PLANO_DERECHO` queda pegado a ella.
 */

export type Punto = [number, number];

/** Una loseta del piso por su número: [i, j], de 0 a LOSETAS - 1. */
export type Casilla = [number, number];

/** Esquina del fondo del piso, donde se juntan las dos paredes. */
const ORIGEN = { x: 300, y: 130 };
/** Largo de un lado del piso en el dibujo. */
const LADO = 230;

/** El piso tiene 5 x 5 losetas. */
export const LOSETAS = 5;
/** Lado de una loseta, como parte del piso (de 0 a 1). */
export const LOSETA = 1 / LOSETAS;

/*
 * Escala real: una loseta mide 1,5 m, así que la oficina mide 7,5 m por lado.
 * Todo se mide en metros con esta escala para que guarde proporción.
 */
const METROS_POR_LOSETA = 1.5;
const PX_POR_METRO_LARGO = LADO / (LOSETAS * METROS_POR_LOSETA);
/** En el dibujo isométrico, un metro de alto ocupa un poco más que uno de largo. */
const PX_POR_METRO_ALTO = PX_POR_METRO_LARGO * (26.8 / 21.9);

/** Un largo en metros, a lo largo de una pared, en px del dibujo. */
export const metrosLargo = (m: number) => m * PX_POR_METRO_LARGO;
/** Un largo en metros como parte del piso (de 0 a 1). */
export const metrosPiso = (m: number) => m / (LOSETAS * METROS_POR_LOSETA);
/** Una altura en metros, en px del dibujo. */
export const metrosAlto = (m: number) => m * PX_POR_METRO_ALTO;

/** El techo está a 3,2 m. */
export const ALTO_PARED = metrosAlto(3.2);

/** Una posición del piso (i y j de 0 a 1) en coordenadas del dibujo. */
export function piso(i: number, j: number): Punto {
    return [ORIGEN.x + LADO * (i - j), ORIGEN.y + (LADO / 2) * (i + j)];
}

/** Un punto del piso levantado `alto` px. */
export function enAlto(i: number, j: number, alto: number): Punto {
    const [x, y] = piso(i, j);
    return [x, y - alto];
}

/** Centro de la loseta `n` en un eje del piso. */
export const centroLoseta = (n: number) => (n + 0.5) * LOSETA;

/** Centro de una loseta en coordenadas del dibujo. */
export const centroCasilla = ([i, j]: Casilla) => piso(centroLoseta(i), centroLoseta(j));

/** Lista de puntos para el atributo `points` de un polígono o una polilínea. */
export function puntos(...lista: Punto[]) {
    return lista.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

/*
 * Plano de la pared derecha. Dentro de él se dibuja en coordenadas de la
 * pared: de 0 a LADO a lo largo y de 0 a ALTO_PARED a lo alto, con el techo
 * arriba y el piso abajo.
 */
export const PLANO_DERECHO = `matrix(1,0.5,0,1,${ORIGEN.x},${ORIGEN.y - ALTO_PARED})`;

/*
 * Encuadre del dibujo. La oficina ocupa de x 70 a 530 y de y 10 a 360; el
 * margen es de 54 a los lados, 28 arriba y 64 abajo.
 */
export const VISTA = '16 -18 568 442';
