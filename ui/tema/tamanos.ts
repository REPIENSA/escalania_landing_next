/**
 * Medidas de la retícula. Los números sueltos van en unidades de spacing de
 * MUI (1 = 8 px), que es lo que entienden `px`, `py`, `gap`, etc. en `sx`.
 */
export const tamanos = {
    /** Ancho máximo del contenido. */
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
        /** Campos de texto dentro de una tarjeta blanca. */
        campo: '14px',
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

    /** La reseña de Google de las capturas, en píxeles. */
    capturaResena: { avatar: 32, estrella: 15, radioRespuesta: '10px' },

    /**
     * El ejemplo bajo la portada de un equipo: el recuadro negro con el caso
     * y dos escenas unidas por una flecha.
     */
    ejemploServicio: {
        /** Las escenas van un 15 % más angostas que el resto de la página, para que no dominen. */
        anchoRelativo: 0.85,
        /** Columna de la flecha entre las dos escenas, en escritorio. */
        columnaConector: 96,
        /** Círculo de color con el ícono del caso, y el ícono dentro. */
        iconoCaso: { caja: { xs: 48, md: 64 }, glifo: { xs: 26, md: 34 } },
        /** El QR del cartelito de la mesa y las estrellas que marca el cliente (5 Estrellas). */
        qr: 52,
        estrellaGrande: 30,
        /** Alto mínimo de la caja donde el cliente escribe su reseña, para que no salte al cambiar de texto. */
        cajaResena: 76,
    },

    /** Ícono de un equipo sobre su cuadrado de color (home y Nuestros agentes), en píxeles. */
    iconoEquipo: { caja: 52, glifo: 30 },

    /** Cara de un agente en su tarjeta de Nuestros agentes, en píxeles. */
    caraAgente: { xs: 67, md: 93 },

    /** Ancho máximo de una bajada grande (estilo h4) bajo un titular. */
    anchoBajada: 900,

    /** Enlace de texto subrayado, la acción más discreta del sitio. */
    enlaceTexto: { letra: '1.08rem', separacionSubrayado: '6px' },

    /** Alto del header fijo. */
    altoHeader: { xs: 64, md: 76 },
} as const;
