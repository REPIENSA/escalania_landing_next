import { useEffect, useRef, useState, type RefObject } from 'react';
import type { Casilla } from './geometria';
import { CASILLA_INICIO_PERRITO, LIBRES, esLibre, mismaCasilla, profundidad } from './distribucion';

/** Segundos que tarda el perrito en cruzar una loseta. */
const SEGUNDOS_POR_LOSETA = 1.4;
/** Cuánto descansa al llegar, en milisegundos: entre uno y otro. */
const DESCANSO_MS: [number, number] = [1000, 4000];
/** Probabilidad de que se dé la vuelta mientras descansa. */
const PROBABILIDAD_DE_VOLTEARSE = 0.3;
/** Cada cuánto vuelve a mirar si la oficina está a la vista, cuando no lo está. */
const ESPERA_FUERA_DE_VISTA_MS = 1000;

export interface PaseoPerrito {
    /** La loseta a la que va, o en la que está. */
    casilla: Casilla;
    haciaDerecha: boolean;
    camina: boolean;
    /** Segundos que tarda en llegar a su loseta. */
    duracionS: number;
    /** Qué tan adelante está, para saber qué lo tapa: la mayor de la loseta de donde sale y la de destino. */
    profundidad: number;
}

const VECINAS: Casilla[] = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
];

/** El camino más corto entre dos losetas libres, loseta por loseta y sin contar la de partida. */
function camino(desde: Casilla, hasta: Casilla): Casilla[] {
    const previa = new Map<string, Casilla | null>([[desde.join(), null]]);
    const cola: Casilla[] = [desde];
    for (let n = 0; n < cola.length && !previa.has(hasta.join()); n++) {
        const [i, j] = cola[n];
        for (const [di, dj] of VECINAS) {
            const vecina: Casilla = [i + di, j + dj];
            if (esLibre(vecina) && !previa.has(vecina.join())) {
                previa.set(vecina.join(), cola[n]);
                cola.push(vecina);
            }
        }
    }
    const pasos: Casilla[] = [];
    for (let c = previa.has(hasta.join()) ? hasta : null; c && !mismaCasilla(c, desde); c = previa.get(c.join()) ?? null) {
        pasos.unshift(c);
    }
    return pasos;
}

const azar = (desde: number, hasta: number) => desde + Math.random() * (hasta - desde);
const elegir = <T>(lista: T[]) => lista[Math.floor(Math.random() * lista.length)];

/**
 * El paseo del perrito: elige al azar una loseta libre, va hasta ella loseta
 * por loseta por el camino más corto, descansa un rato y vuelve a elegir.
 *
 * Todo el azar ocurre en el navegador, después de cargar, así el servidor y el
 * navegador dibujan lo mismo al principio. No camina si la persona pidió
 * reducir el movimiento, ni gasta batería mientras la oficina no está a la
 * vista.
 */
export function usePaseoPerrito(oficina: RefObject<Element | null>): PaseoPerrito {
    const [paseo, setPaseo] = useState<PaseoPerrito>({
        casilla: CASILLA_INICIO_PERRITO,
        haciaDerecha: true,
        camina: false,
        duracionS: 0,
        profundidad: profundidad(CASILLA_INICIO_PERRITO),
    });
    const actual = useRef(paseo);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let aLaVista = true;
        const observador = new IntersectionObserver(([entrada]) => {
            aLaVista = entrada.isIntersecting;
        });
        if (oficina.current) observador.observe(oficina.current);

        let temporizador = 0;
        const despues = (ms: number, fn: () => void) => {
            temporizador = window.setTimeout(fn, ms);
        };
        const cambiar = (nuevo: PaseoPerrito) => {
            actual.current = nuevo;
            setPaseo(nuevo);
        };

        const pasear = () => {
            if (!aLaVista || document.hidden) {
                despues(ESPERA_FUERA_DE_VISTA_MS, pasear);
                return;
            }
            const destino = elegir(LIBRES.filter((c) => !mismaCasilla(c, actual.current.casilla)));
            const pasos = camino(actual.current.casilla, destino);

            const darPaso = (n: number) => {
                const ahora = actual.current;
                if (n >= pasos.length) {
                    // Llegó: descansa, y a veces se da la vuelta.
                    const seVoltea = Math.random() < PROBABILIDAD_DE_VOLTEARSE;
                    cambiar({
                        ...ahora,
                        camina: false,
                        duracionS: 0,
                        profundidad: profundidad(ahora.casilla),
                        haciaDerecha: seVoltea ? !ahora.haciaDerecha : ahora.haciaDerecha,
                    });
                    despues(azar(...DESCANSO_MS), pasear);
                    return;
                }
                const [i, j] = ahora.casilla;
                const siguiente = pasos[n];
                // En pantalla, avanzar en i va a la derecha y avanzar en j, a la izquierda.
                const haciaX = siguiente[0] - i - (siguiente[1] - j);
                cambiar({
                    casilla: siguiente,
                    haciaDerecha: haciaX === 0 ? ahora.haciaDerecha : haciaX > 0,
                    camina: true,
                    duracionS: SEGUNDOS_POR_LOSETA,
                    profundidad: Math.max(profundidad(ahora.casilla), profundidad(siguiente)),
                });
                despues(SEGUNDOS_POR_LOSETA * 1000, () => darPaso(n + 1));
            };
            darPaso(0);
        };

        despues(800, pasear);
        return () => {
            window.clearTimeout(temporizador);
            observador.disconnect();
        };
    }, [oficina]);

    return paseo;
}
