/**
 * Medidas de la retícula. Los números sueltos van en unidades de spacing de
 * MUI (1 = 8 px), que es lo que entienden `px`, `py`, `gap`, etc. en `sx`.
 */
export const tamanos = {
    /** Ancho máximo del contenido. El titular de la portada lo ignora a propósito. */
    anchoMaximo: 1240,
    /** Ancho máximo de un párrafo, para que se lea cómodo. */
    anchoParrafo: 680,

    /** Margen lateral de cada sección. */
    margenLateral: { xs: 3, md: 5, lg: 8 },
    /** Espacio vertical dentro de cada sección: 80 px en móvil, 128 px en escritorio. */
    espacioSeccion: { xs: 10, md: 16 },
    /** Espacio entre el título de una sección y su contenido. */
    espacioTitulo: { xs: 4, md: 6 },

    radios: {
        boton: 999,
        tarjeta: '20px',
        captura: '18px',
        /** Ícono de app y miniaturas dentro de las capturas. */
        icono: '12px',
    },

    /** Letra de las capturas de la portada, que imitan apps reales. */
    textoCaptura: {
        /** El gancho escrito en grande dentro de la captura de un reel. */
        gancho: '1.55rem',
        grande: '1rem',
        mediano: '0.95rem',
        base: '0.82rem',
        chico: '0.72rem',
        mini: '0.66rem',
    },

    /** La tarjeta de precios, igual en las páginas de los tres equipos. */
    tarjetaPlan: {
        /** Arriba y abajo: 24 px en móvil, 32 px en escritorio. */
        paddingVertical: { xs: 3, md: 4 },
        /** A los lados, un 10 % menos. */
        paddingLateral: { xs: 2.7, md: 3.6 },
        borde: '2px solid',
        /** Entre la cifra, la lista y el precio. */
        espacioBloques: 3,
        /** Entre la lista y la línea del precio. */
        espacioPrecio: 4,
        /** Entre viñetas, y entre el cohete y su texto. */
        espacioItems: 1.25,
        /** Lado del cohete, en píxeles. */
        icono: 20,
    },

    /** Alto del header fijo. */
    altoHeader: { xs: 64, md: 76 },
} as const;
