/**
 * Movimiento del sitio. Los keyframes están en movimiento.css, que se importa
 * una vez en app/layout.tsx. Nada aparece al hacer scroll, y todo se detiene
 * si el visitante pidió reducir el movimiento.
 */

const SIN_MOVIMIENTO = '@media (prefers-reduced-motion: reduce)';

/** Curva de salida suave, para hovers que se sienten pesados y caros. */
export const curvaSuave = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

/**
 * Las capturas de la portada flotan despacio, un ciclo cada 5 segundos.
 * `retrasoS` desfasa cada captura para que no suban todas a la vez.
 */
export function animacionFlotar(retrasoS = 0) {
    return {
        animation: `escalania-flotar 5s ease-in-out ${retrasoS}s infinite`,
        [SIN_MOVIMIENTO]: { animation: 'none' },
    };
}

/** Zoom lento de una foto dentro de su recuadro al pasar el mouse. */
export const zoomFoto = {
    '& img': { transition: `transform 0.9s ${curvaSuave}` },
    '@media (hover: hover)': { '&:hover img': { transform: 'scale(1.04)' } },
    [SIN_MOVIMIENTO]: { '& img': { transition: 'none' } },
} as const;

/** Rebote de un ícono, para usar dentro de un `&:hover`. */
export const rebote = { animation: 'escalania-rebote 0.6s ease' } as const;

/** Un punto que recorre una línea de punta a punta, sin parar. */
export function animacionRecorrido(eje: 'x' | 'y', duracionS = 4) {
    return {
        animation: `escalania-recorrido-${eje} ${duracionS}s linear infinite`,
        [SIN_MOVIMIENTO]: { animation: 'none', display: 'none' },
    };
}

/** Cursor de un editor de texto, que se prende y se apaga. */
export const animacionCursor = {
    animation: 'escalania-cursor 1.1s step-end infinite',
    [SIN_MOVIMIENTO]: { animation: 'none' },
} as const;

/**
 * Cinta que se desliza sin fin hacia la izquierda, como la de testimonios de
 * Podium. Se detiene al pasar el mouse; quien pide menos movimiento la ve
 * quieta y puede desplazarla a mano.
 */
export function animacionDeslizar(duracionS = 60) {
    return {
        animation: `escalania-deslizar ${duracionS}s linear infinite`,
        '@media (hover: hover)': { '&:hover': { animationPlayState: 'paused' } },
        [SIN_MOVIMIENTO]: { animation: 'none' },
    };
}

/**
 * Subtítulo tipo karaoke: cada palabra se pinta con el acento en su turno, y
 * al terminar la frase vuelve a empezar. `indice` es la posición de la
 * palabra y `total`, cuántas tiene la frase.
 */
export function animacionKaraoke(indice: number, total: number, cicloS = 4.5) {
    // El 12 % del ciclo que dura encendida cada palabra, repartido entre todas.
    const paso = (cicloS * 0.88) / total;
    return {
        animation: `escalania-karaoke ${cicloS}s step-end ${indice * paso}s infinite`,
        [SIN_MOVIMIENTO]: { animation: 'none' },
    };
}

/**
 * Un punto que cruza una línea en la mitad del ciclo y espera la otra mitad.
 * Con dos líneas seguidas, la segunda arranca con `retrasoS = cicloS / 2` y
 * el punto parece pasar de una a otra.
 */
export function animacionRelevo(eje: 'x' | 'y', cicloS = 4.8, retrasoS = 0) {
    return {
        animation: `escalania-relevo-${eje} ${cicloS}s linear ${retrasoS}s infinite backwards`,
        [SIN_MOVIMIENTO]: { animation: 'none', display: 'none' },
    };
}

/** Un mensaje recién enviado, que sube a su lugar en la conversación. */
export const animacionEnviar = {
    animation: `escalania-enviar 0.45s ${curvaSuave}`,
    [SIN_MOVIMIENTO]: { animation: 'none' },
} as const;
