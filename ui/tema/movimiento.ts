/**
 * Movimiento del sitio. Los keyframes están en movimiento.css, que se importa
 * una vez en app/layout.tsx. Nada aparece al hacer scroll, y todo se detiene
 * si el visitante pidió reducir el movimiento.
 */

const SIN_MOVIMIENTO = '@media (prefers-reduced-motion: reduce)';

/** Curva de salida suave, para hovers que se sienten pesados y caros. */
export const curvaSuave = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

/**
 * Las capturas flotan despacio, un ciclo cada 5 segundos y 10 px de recorrido.
 * Un contenedor puede cambiarlos con `--ciclo-flotar` y `--flotar`.
 * `retrasoS` desfasa cada captura para que no suban todas a la vez.
 */
export function animacionFlotar(retrasoS = 0) {
    return {
        animation: `escalania-flotar var(--ciclo-flotar, 5s) ease-in-out ${retrasoS}s infinite`,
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

/** Un mensaje recién enviado, que sube a su lugar en la conversación. */
export const animacionEnviar = {
    animation: `escalania-enviar 0.45s ${curvaSuave}`,
    [SIN_MOVIMIENTO]: { animation: 'none' },
} as const;

/** Una estrellita que salta una sola vez y se apaga, al terminar de contar una cifra. */
export function animacionEstrella(retrasoS = 0) {
    return {
        animation: `escalania-estrella 1.1s ${curvaSuave} ${retrasoS}s both`,
        [SIN_MOVIMIENTO]: { animation: 'none', display: 'none' },
    };
}

/** Un movimiento que se repite sin fin, con su propio retraso. Para la ilustración de la oficina. */
function repetir(nombre: string, duracionS: number, retrasoS = 0, curva = 'ease-in-out') {
    return {
        animation: `${nombre} ${duracionS}s ${curva} ${retrasoS}s infinite`,
        [SIN_MOVIMIENTO]: { animation: 'none' },
    };
}

/** Manos que teclean: suben y bajan rápido, cada una a su ritmo. */
export const animacionTeclear = (retrasoS = 0) => repetir('escalania-teclear', 0.32, retrasoS);

/** Vaivén de una patita o de la cola, desde su punto de unión. */
export const animacionVaiven = (duracionS = 0.4, retrasoS = 0) => ({
    ...repetir('escalania-vaiven', duracionS, retrasoS),
    transformBox: 'fill-box',
    transformOrigin: 'top center',
});

/** Una aguja de reloj que gira desde su base. */
export const animacionGirar = (duracionS = 60) => ({
    ...repetir('escalania-girar', duracionS, 0, 'linear'),
    transformBox: 'fill-box',
    transformOrigin: 'bottom center',
});

/** El ciclo de la búsqueda de Caza Clientes: lupa, hallazgo, estudio y correo. */
export const CICLO_BUSQUEDA_S = 18;

/** Momentos del ciclo, en % y cada 4, que tienen keyframes en movimiento.css. */
export type TramoBusqueda = 26 | 30 | 34 | 38 | 42 | 46 | 50 | 54 | 58 | 62 | 66 | 70;

/**
 * Una pieza de la búsqueda que entra en su tramo del ciclo y se va con las
 * demás al final. `aparecer` sube y se deja ver; `escribir` se destapa de
 * izquierda a derecha, como una línea que se está tecleando. Quien pide menos
 * movimiento la ve quieta y entera.
 */
export function animacionTramo(desde: TramoBusqueda, tipo: 'aparecer' | 'escribir' = 'aparecer') {
    return {
        animation: `escalania-${tipo}-${desde} ${CICLO_BUSQUEDA_S}s linear infinite`,
        [SIN_MOVIMIENTO]: { animation: 'none' },
    };
}

/** La lupa que recorre el mapa y se detiene sobre la empresa. */
export const animacionLupa = {
    animation: `escalania-lupa-buscar ${CICLO_BUSQUEDA_S}s ease-in-out infinite`,
    [SIN_MOVIMIENTO]: { animation: 'none', left: '58%', top: '46%' },
} as const;

/** El pin de la empresa, que se enciende y crece cuando la lupa llega. */
export const animacionPinHallado = {
    animation: `escalania-pin-hallado ${CICLO_BUSQUEDA_S}s ease-out infinite`,
    [SIN_MOVIMIENTO]: { animation: 'none', transform: 'translate(-50%, -100%) scale(1.3)', filter: 'none' },
} as const;

/**
 * Una pieza de una escena con reloj propio (el ejemplo de 5 Estrellas): se
 * deja ver cuando le toca y desaparece de golpe al volver a empezar. Quien
 * pide menos movimiento la ve siempre entera.
 */
export function transicionAparecer(visible: boolean) {
    return {
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(6px)',
        transition: visible ? `opacity 0.5s ${curvaSuave}, transform 0.5s ${curvaSuave}` : 'none',
        [SIN_MOVIMIENTO]: { opacity: 1, transform: 'none', transition: 'none' },
    };
}

/** Como `transicionAparecer`, pero la línea se destapa de izquierda a derecha, como si se tecleara. */
export function transicionEscribir(visible: boolean) {
    return {
        clipPath: visible ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
        transition: visible ? 'clip-path 0.8s linear' : 'none',
        [SIN_MOVIMIENTO]: { clipPath: 'none', transition: 'none' },
    };
}
