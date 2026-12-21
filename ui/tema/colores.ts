/**
 * Colores de Escalania.
 *
 * La web es blanco y negro. El verde y el rosa existen solo para romper la
 * monotonía en detalles chicos: bordes, puntitos e íconos pequeños. Nunca
 * como fondo de una sección ni como color de un texto largo.
 */

/** Tonos base. No se usan directo en los componentes: para eso están los roles. */
export const tonos = {
    negro: '#0a0a0a',
    gris700: '#3d3d3d',
    gris300: '#d4d4d4',
    gris100: '#f2f2f2',
    blanco: '#ffffff',

    verde: '#34d399',
    rosa: '#f472b6',
} as const;

/**
 * Roles: qué es cada color, no cómo se ve. Los componentes piden roles
 * (`fondoOscuro`, `acentoRosa`) para que cambiar la paleta sea tocar solo
 * este archivo.
 */
export const colores = {
    fondoOscuro: tonos.negro,
    fondoClaro: tonos.blanco,
    superficieClara: tonos.gris100,
    /** Panel apenas más claro que el negro, para destacar algo dentro de una sección oscura. */
    superficieOscura: '#262626',

    textoSobreOscuro: tonos.blanco,
    textoSecundarioSobreOscuro: 'rgba(255, 255, 255, 0.64)',
    textoSobreClaro: tonos.negro,
    textoSecundarioSobreClaro: '#3d3d3d',

    bordeSobreOscuro: 'rgba(255, 255, 255, 0.14)',
    bordeSobreClaro: 'rgba(10, 10, 10, 0.12)',

    acentoVerde: tonos.verde,
    acentoRosa: tonos.rosa,
} as const;

export type RolColor = keyof typeof colores;

/** Sombras. Solo las capturas flotantes de la portada llevan una. */
export const sombras = {
    captura: '0 30px 60px -20px rgba(0, 0, 0, 0.6)',
} as const;

/**
 * Colores de las apps que aparecen en las capturas (Gmail, WhatsApp,
 * Google, Instagram y el editor de código). Son la única excepción al blanco y negro:
 * sirven para que cada captura se reconozca de un vistazo. No se usan en
 * ninguna otra parte del sitio.
 */
export const coloresApps = {
    gmail: {
        fondo: '#f6f8fc',
        rojo: '#ea4335',
        azul: '#0b57d0',
        amarillo: '#fbbc04',
        verde: '#34a853',
        texto: '#1f1f1f',
        textoSecundario: '#5f6368',
        borde: '#c4c7c5',
    },
    whatsapp: {
        cabecera: '#008069',
        fondoChat: '#efeae2',
        burbujaPropia: '#d9fdd3',
        burbujaAjena: '#ffffff',
        texto: '#111b21',
        textoSecundario: '#667781',
        visto: '#53bdeb',
        avatar: 'rgba(255, 255, 255, 0.25)',
        sombraBurbuja: '0 1px 0.5px rgba(11, 20, 26, 0.13)',
    },
    google: {
        azul: '#4285f4',
        rojo: '#ea4335',
        amarillo: '#fbbc04',
        verde: '#34a853',
        estrella: '#fbbc04',
        texto: '#202124',
        textoSecundario: '#70757a',
        fondoRespuesta: '#f1f3f4',
        /**
         * Mapa de la búsqueda de Caza Clientes, todo en grises para no sumar
         * colores a la marca: el único color es el pin rosa de la empresa.
         */
        mapa: '#f1f1f1',
        calle: '#ffffff',
        avenida: '#ffffff',
        bordeAvenida: '#d4d4d4',
        manzana: '#e3e3e3',
        parque: '#dadada',
        arbol: '#c2c2c2',
        nombreCalle: '#737373',
        pin: '#a3a3a3',
    },
    /** Editor de código oscuro de la portada de Nosotros. */
    editor: {
        fondo: '#1e1e1e',
        barra: '#2b2b2b',
        texto: '#d4d4d4',
        numeroLinea: '#6e7681',
        comentario: '#6a9955',
        palabraClave: '#c586c0',
        funcion: '#dcdcaa',
        tipo: '#4ec9b0',
        variable: '#9cdcfe',
        cadena: '#ce9178',
        cursor: '#aeafad',
        cerrar: '#ff5f57',
        minimizar: '#febc2e',
        ampliar: '#28c840',
    },
    instagram: {
        anillo: 'linear-gradient(45deg, #f58529, #dd2a7b, #8134af, #515bd4)',
        azul: '#0095f6',
        texto: '#000000',
        textoSecundario: '#737373',
        borde: '#dbdbdb',
    },
} as const;

/**
 * Grises de la ilustración 3D de la oficina virtual (portada de Nosotros).
 * Fondo negro y trazo blanco, con una escala de grises para dar volumen; el
 * color lo ponen solo los acentos verde y rosa.
 */
export const coloresIlustracion = {
    fondo: '#0a0a0a',
    borde: '#27272a',
    muroIzquierdo: '#161618',
    muroDerecho: '#1d1d20',
    piso: '#101012',
    reticula: '#232326',
    sombra: 'rgba(0, 0, 0, 0.55)',
    relleno: '#1f1f23',
    rellenoClaro: '#2e2e33',
    rellenoOscuro: '#141417',
    gris: '#71717a',
    grisClaro: '#a1a1aa',
    pantalla: '#050505',
    linea: '#e4e4e7',
    texto: '#fafafa',
    /** La maceta roja de la planta, el único rojo de la oficina. */
    maceta: '#dc2626',
} as const;
