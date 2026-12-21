'use client';

import { useEffect, useRef } from 'react';
import { Box, type SxProps, type Theme } from '@mui/material';
import { TONO_FLECHA, type FondoFlecha } from './coloresFlecha';

/** Desde qué ancho la flecha va de izquierda a derecha; antes va hacia abajo. */
const ANCHOS = { md: 900, lg: 1200 } as const;

/** Largo y ancho de la cabeza, un triángulo con relleno. */
const CABEZA = 14;
/** Cuánto se monta la cabeza sobre el final de la línea, para que no quede una rendija. */
const MONTE_CABEZA = 3;
/**
 * Hasta dónde entra el bocado en la cabeza antes de perderse. Ahí el
 * triángulo todavía es más ancho que el bocado, así que lo tapa entero.
 */
const ENTRADA_EN_CABEZA = 4;
/** Largo y grosor del bocado que viaja por dentro. */
const BOCADO = { largo: 22, grosor: 10 };

/** Parte del ciclo que tarda el bocado en recorrer la línea y entrar en la cabeza. */
const RECORRIDO = { normal: 0.9, relevo: 0.45 };
/** Cuánto engorda la cabeza con cada bocado, y la parte del ciclo que tarda en volver a su tamaño. */
const TRAGO = { escala: 1.35, vuelta: 0.06 };
/** Cuánto crece cada estación cuando el bocado pasa por ella, y la parte del ciclo que dura medio salto. */
const SOBRESALTO = { escala: 1.15, mitad: 0.035 };

interface PropsFlechaViva {
    /** `md` o `lg`: desde ahí es horizontal. `nunca`: siempre hacia abajo. */
    horizontalDesde: keyof typeof ANCHOS | 'nunca';
    /** Fondo sobre el que va: define el color de la línea, la cabeza y el bocado. */
    fondo: FondoFlecha;
    duracionS?: number;
    retrasoS?: number;
    /** El bocado cruza en la mitad del ciclo, para pasarse a una segunda flecha. */
    relevo?: boolean;
    /**
     * Selector de las estaciones que la línea atraviesa, como los círculos de
     * una línea de tiempo: se buscan junto a la flecha y cada una da un
     * pequeño salto cuando el bocado pasa por su centro.
     */
    estaciones?: string;
    /** Posición y tamaño de la línea; los pone quien la usa. */
    sx?: SxProps<Theme>;
}

const entre = (valor: number, min: number, max: number) => Math.min(max, Math.max(min, valor));

/**
 * Una flecha que se alimenta: un bocado relleno viaja por dentro de la línea a
 * velocidad constante, como una culebra que se tragó algo, y se mete en la cabeza
 * triangular sin frenar. La cabeza engorda mientras se lo traga y vuelve a su
 * tamaño, sin cambiar de forma. Si la línea cruza estaciones, cada una da un
 * saltito al paso del bocado.
 *
 * Los tiempos dependen de cuánto mide la línea, así que se calculan en el
 * navegador al medirla, y otra vez si cambia de tamaño. Quien la usa solo le
 * da posición y tamaño a la línea con `sx`.
 */
export function FlechaViva({ horizontalDesde, fondo, duracionS = 4, retrasoS = 0, relevo = false, estaciones, sx }: PropsFlechaViva) {
    const linea = useRef<HTMLDivElement>(null);
    const bocado = useRef<HTMLDivElement>(null);
    const cabeza = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const elLinea = linea.current;
        const elBocado = bocado.current;
        const elCabeza = cabeza.current;
        if (!elLinea || !elBocado || !elCabeza) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let animaciones: Animation[] = [];
        // Sin curva para el ciclo entero: así el bocado va parejo y los momentos
        // calculados caen donde deben. Las curvas van en cada tramo.
        const opciones: KeyframeAnimationOptions = { duration: duracionS * 1000, delay: retrasoS * 1000, iterations: Infinity };

        const animar = () => {
            animaciones.forEach((a) => a.cancel());
            animaciones = [];
            const caja = elLinea.getBoundingClientRect();
            const horizontal = caja.width > caja.height;
            const largo = horizontal ? caja.width : caja.height;
            if (largo === 0) return;

            // El recorrido del centro del bocado, en px desde el inicio de la
            // línea: sale entero desde el inicio y termina tapado por la cabeza.
            const medio = BOCADO.largo / 2;
            const desde = medio;
            const hasta = largo - MONTE_CABEZA + ENTRADA_EN_CABEZA + medio;
            const recorrido = relevo ? RECORRIDO.relevo : RECORRIDO.normal;
            /** En qué parte del ciclo el centro del bocado pasa por una posición de la línea. */
            const momento = (posicion: number) => entre((recorrido * (posicion - desde)) / (hasta - desde), 0, recorrido);
            /** Dónde está el centro del bocado en una parte del ciclo. */
            const posicionEn = (parte: number) => desde + ((hasta - desde) * parte) / recorrido;
            const mover = (posicion: number) =>
                `${horizontal ? `translate(${posicion}px, 0)` : `translate(0, ${posicion}px)`} translate(-50%, -50%)`;

            // El bocado avanza a la misma velocidad de principio a fin, sin
            // estirarse ni encogerse: al salir solo se enciende.
            const aparece = recorrido * 0.06;
            animaciones.push(
                elBocado.animate(
                    [
                        { offset: 0, transform: mover(desde), opacity: 0 },
                        { offset: aparece, transform: mover(posicionEn(aparece)), opacity: 1 },
                        { offset: recorrido, transform: mover(hasta), opacity: 1 },
                        { offset: 1, transform: mover(hasta), opacity: 0 },
                    ],
                    opciones,
                ),
            );

            // La cabeza engorda mientras el bocado entra, desde que la punta
            // del bocado toca su base hasta que se pierde dentro, y luego vuelve.
            const tocaBase = momento(largo - MONTE_CABEZA - medio);
            const vuelta = Math.min(1, recorrido + TRAGO.vuelta);
            animaciones.push(
                elCabeza.animate(
                    [
                        { offset: 0, transform: 'scale(1)' },
                        { offset: tocaBase, transform: 'scale(1)' },
                        { offset: recorrido, transform: `scale(${TRAGO.escala})`, easing: 'ease-out' },
                        { offset: vuelta, transform: 'scale(1)' },
                        { offset: 1, transform: 'scale(1)' },
                    ],
                    opciones,
                ),
            );

            // Cada estación salta cuando el centro del bocado pasa por su centro.
            if (estaciones && elLinea.parentElement) {
                elLinea.parentElement.querySelectorAll<HTMLElement>(estaciones).forEach((estacion) => {
                    const c = estacion.getBoundingClientRect();
                    const centro = horizontal ? c.left + c.width / 2 - caja.left : c.top + c.height / 2 - caja.top;
                    // Una estación en el arranque de la línea salta apenas el bocado sale de ella.
                    const paso = Math.max(momento(centro), SOBRESALTO.mitad);
                    animaciones.push(
                        estacion.animate(
                            [
                                { offset: 0, transform: 'scale(1)' },
                                { offset: entre(paso - SOBRESALTO.mitad, 0, 1), transform: 'scale(1)', easing: 'ease-out' },
                                { offset: paso, transform: `scale(${SOBRESALTO.escala})`, easing: 'ease-in' },
                                { offset: entre(paso + SOBRESALTO.mitad, 0, 1), transform: 'scale(1)' },
                                { offset: 1, transform: 'scale(1)' },
                            ],
                            opciones,
                        ),
                    );
                });
            }
        };

        const observador = new ResizeObserver(animar);
        observador.observe(elLinea);
        return () => {
            observador.disconnect();
            animaciones.forEach((a) => a.cancel());
        };
    }, [duracionS, retrasoS, relevo, estaciones]);

    const enHorizontal = (estilos: object) =>
        horizontalDesde === 'nunca' ? {} : { [`@media (min-width: ${ANCHOS[horizontalDesde]}px)`]: estilos };

    return (
        <Box
            ref={linea}
            aria-hidden="true"
            sx={[{ color: TONO_FLECHA[fondo], bgcolor: 'currentColor' }, ...(Array.isArray(sx) ? sx : [sx])]}
        >
            {/*
             * El carril del bocado: el largo de la línea más unos px dentro de
             * la cabeza. Lo que pasa de ahí se recorta, y lo que entra en la
             * cabeza queda debajo del triángulo: así parece que se lo traga.
             */}
            <Box
                sx={{
                    position: 'absolute',
                    overflow: 'hidden',
                    top: -BOCADO.largo,
                    bottom: MONTE_CABEZA - ENTRADA_EN_CABEZA,
                    left: -BOCADO.grosor,
                    right: -BOCADO.grosor,
                    ...enHorizontal({
                        top: -BOCADO.grosor,
                        bottom: -BOCADO.grosor,
                        left: -BOCADO.largo,
                        right: MONTE_CABEZA - ENTRADA_EN_CABEZA,
                    }),
                }}
            >
                {/* El bocado: una cápsula rellena del color de la línea. Lo mueve el efecto de arriba. */}
                <Box
                    ref={bocado}
                    sx={{
                        position: 'absolute',
                        boxSizing: 'border-box',
                        width: BOCADO.grosor,
                        height: BOCADO.largo,
                        borderRadius: 99,
                        bgcolor: 'currentColor',
                        opacity: 0,
                        left: '50%',
                        top: BOCADO.largo,
                        ...enHorizontal({ width: BOCADO.largo, height: BOCADO.grosor, left: BOCADO.largo, top: '50%' }),
                    }}
                />
            </Box>
            {/* La cabeza: un triángulo fijo en la punta, montado sobre la línea y encima del bocado. */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '100%',
                    left: '50%',
                    transform: `translate(-50%, -${MONTE_CABEZA}px)`,
                    ...enHorizontal({ top: '50%', left: '100%', transform: `translate(-${MONTE_CABEZA}px, -50%)` }),
                }}
            >
                <Box
                    ref={cabeza}
                    sx={{
                        width: CABEZA,
                        height: CABEZA,
                        bgcolor: 'currentColor',
                        clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                        ...enHorizontal({ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }),
                    }}
                />
            </Box>
        </Box>
    );
}
