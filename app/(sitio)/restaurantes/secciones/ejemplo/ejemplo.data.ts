/**
 * El ejemplo bajo la portada, con la misma forma que el de Caza Clientes: un
 * caso que se entiende sin saber nada de Escalania. La cevichería, el
 * comensal y el mozo son inventados.
 */
export const EJEMPLO = {
    etiqueta: 'Cómo una mesa se convierte en una reseña respondida',
    encabezado: 'Te damos un ejemplo.',
    caso: 'Imagina que tienes una cevichería en Miraflores y casi nadie te deja reseñas en Google.',
    quien: 'Esto es lo que Estrella hace por ti.',
} as const;

/** Los dos casos que se turnan, uno por ciclo: primero la reseña buena y luego la mala. */
export type IdCaso = 'buena' | 'mala';
export const ORDEN_CASOS: IdCaso[] = ['buena', 'mala'];

/**
 * Cuánto dura cada caso, en segundos: cuando todo termina de escribirse,
 * queda quieto 3 segundos antes de pasar al otro caso.
 */
export const DURACION_CASO_S: Record<IdCaso, number> = { buena: 10, mala: 9 };

/** El segundo del caso en que la tarjeta de la derecha, en blanco hasta entonces, se llena. */
export const MOMENTO_DERECHA = 3.5;

/** El segundo del caso en que se encienden las estrellas y en que sale el aviso de publicada. */
export const MOMENTOS_RESENA = { estrellas: 0.5, publicada: 3 } as const;

/** La escena de la izquierda se explica igual en los dos casos. */
export const ESCENA_RESENA = {
    titulo: 'Tu cliente deja su reseña.',
    texto: 'Escanea el QR de su mesa y llega directo a tu ficha de Google, sin buscar nada.',
} as const;

/** La de la derecha cambia: a la buena se le responde, por la mala se avisa al gerente. */
export const ESCENA_DERECHA: Record<IdCaso, { titulo: string; texto: string }> = {
    buena: {
        titulo: 'Estrella le responde.',
        texto: 'En menos de 30 minutos le contesta, nombrando lo que tu cliente contó.',
    },
    mala: {
        titulo: 'Estrella avisa a tu gerente.',
        texto: 'Le escribe por WhatsApp qué pasó, para que lo resuelva hoy mismo.',
    },
};

export const LOCAL = 'Cevichería La Ola';

/** El cartelito de la mesa. Nunca pide 5 estrellas: Google no lo permite. */
export const CARTEL_QR = '¿Cómo te atendimos?';

export interface Resena {
    autor: string;
    estrellas: number;
    /** El texto, en dos líneas que se van escribiendo; `momento` es el segundo del caso en que empieza cada una. */
    lineas: { texto: string; momento: number }[];
}

export const RESENAS: Record<IdCaso, Resena> = {
    buena: {
        autor: 'Diego M.',
        estrellas: 5,
        lineas: [
            { texto: 'El ceviche buenazo, súper fresco.', momento: 1 },
            { texto: 'Jorge nos atendió de lujo.', momento: 2 },
        ],
    },
    mala: {
        autor: 'Lucía P.',
        estrellas: 2,
        lineas: [
            { texto: 'Esperamos 40 minutos por la jalea.', momento: 1 },
            { texto: 'Llegó fría y nadie se disculpó.', momento: 2 },
        ],
    },
};

export const RESENA_PUBLICADA = 'Reseña publicada';

/** Un trozo de la respuesta. `resalte` subraya lo que salió de la reseña del cliente. */
export interface Trozo {
    texto: string;
    resalte?: boolean;
}

export const RESPUESTA = {
    tiempoResena: 'hace 12 minutos',
    tiempoRespuesta: 'hace 4 minutos',
    lineas: [
        { momento: 4.5, trozos: [{ texto: '¡Gracias, Diego!' }] },
        { momento: 5.3, trozos: [{ texto: 'Qué bueno que el ' }, { texto: 'ceviche', resalte: true }, { texto: ' te gustó: el pescado llega cada mañana.' }] },
        { momento: 6.1, trozos: [{ texto: 'Le pasamos tus palabras a ' }, { texto: 'Jorge', resalte: true }, { texto: '. Te esperamos pronto.' }] },
    ] as { trozos: Trozo[]; momento: number }[],
    aviso: 'Respondida en 8 minutos',
    /** Segundos del caso en que aparecen la cabecera de la respuesta y el aviso final. */
    momentos: { cabecera: 4, aviso: 7 },
} as const;

/**
 * El WhatsApp con el gerente por la reseña mala: dos mensajes de Estrella,
 * qué pasó y qué hacer. Antes de cada uno, arriba se lee "escribiendo...",
 * como en cualquier chat.
 */
export const CHAT_GERENTE = {
    contacto: 'Gerente de La Ola',
    estado: 'en línea',
    escribiendo: 'escribiendo...',
    patron: '/imagenes/capturas/patron-chat.svg',
    mensajes: [
        { escribe: 3.7, momento: 4.6, texto: 'Hola, entró una reseña de 2 estrellas. Lucía P. esperó 40 minutos por su jalea, le llegó fría y nadie se disculpó.', hora: '9:12 p. m.' },
        { escribe: 4.9, momento: 5.9, texto: '¿Puedes ver qué pasó en cocina y llamarla hoy para resolverlo?', hora: '9:12 p. m.' },
    ],
} as const;
