import { colores } from '@/ui/tema/colores';
import { LOSETAS, centroLoseta, type Casilla } from './geometria';

/*
 * Cómo está armada la oficina sobre sus 5 x 5 losetas: dónde va cada agente,
 * dónde va la planta y por dónde puede caminar el perrito.
 */

/** Un agente en su cubículo, ubicado en el centro de su loseta. */
export interface Agente {
    casilla: Casilla;
    /** Color del borde de su cubículo y de su antena. */
    acento: string;
    /** Desfase del tecleo, para que no tecleen todos al mismo tiempo. */
    ritmo: number;
}

/*
 * Los puestos van en las losetas impares (1 y 3) en los dos ejes: pared,
 * loseta libre, agente, loseta libre, agente y loseta libre. Dos filas de dos
 * agentes, con el verde y el rosa alternados como en un tablero.
 */
const PUESTOS = [1, 3];
const ACENTOS = [colores.acentoVerde, colores.acentoRosa];

export const AGENTES: Agente[] = PUESTOS.flatMap((j, fila) =>
    PUESTOS.map((i, columna) => ({
        casilla: [i, j] as Casilla,
        acento: ACENTOS[(fila + columna) % 2],
        ritmo: (fila * 2 + columna) * 0.07,
    })),
);

/** La planta va en la esquina de la izquierda, al centro de su loseta. */
export const CASILLA_PLANTA: Casilla = [0, LOSETAS - 1];
/** La planta mide 0,8 m. */
export const ALTO_PLANTA_METROS = 0.8;

/** Dónde empieza el perrito: en el cruce de pasillos del medio. */
export const CASILLA_INICIO_PERRITO: Casilla = [2, 2];

/** Qué tan adelante está una loseta: las de mayor valor tapan a las de menor. */
export const profundidad = ([i, j]: Casilla) => i + j;

export const mismaCasilla = (a: Casilla, b: Casilla) => a[0] === b[0] && a[1] === b[1];

/** Una posición del piso (de 0 a 1) en el centro de una loseta. */
export const centroEnPiso = ([i, j]: Casilla): [number, number] => [centroLoseta(i), centroLoseta(j)];

/*
 * El espacio libre: las losetas que no tienen cubículo ni planta. Los
 * cubículos ocupan las losetas impares en los dos ejes; el resto es pasillo.
 */
export function esLibre(casilla: Casilla) {
    const [i, j] = casilla;
    const dentro = i >= 0 && j >= 0 && i < LOSETAS && j < LOSETAS;
    const esPasillo = i % 2 === 0 || j % 2 === 0;
    return dentro && esPasillo && !mismaCasilla(casilla, CASILLA_PLANTA);
}

/** Todas las losetas libres de la oficina. */
export const LIBRES: Casilla[] = Array.from({ length: LOSETAS * LOSETAS }, (_, n): Casilla => [
    n % LOSETAS,
    Math.floor(n / LOSETAS),
]).filter(esLibre);
