/**
 * Textos de la portada de Fábrica de Reels.
 *
 * Esta página se comparte suelta (por WhatsApp, después de una conversación
 * de dos minutos), así que la portada tiene que explicar el servicio a quien
 * no sabe nada de Escalania.
 */
export const PORTADA_REELS = {
    /** Nombre del producto, como marca sobre el titular: así lo pide el cliente. */
    producto: 'Fábrica de Reels',
    titular: 'Reels diarios sin grabarte.',
    bajada:
        'Creamos y publicamos reels para tu negocio todos los días, en Instagram y TikTok. Escribimos el guion, armamos el video con tu voz y lo subimos a tu cuenta: tú no grabas ni editas nada.',
    /** Nombre accesible de la cinta que se desliza bajo la portada. */
    etiquetaMosaico: 'El servicio de un vistazo',
} as const;

export interface ReelEnVideo {
    id: string;
    cuenta: string;
    /** Categoría del negocio: va en una pastilla arriba del reel. */
    categoria: string;
    /** El gancho, palabra por palabra: se van pintando como subtítulo. */
    gancho: string;
    /** El video de fondo del reel y su primer cuadro. */
    video: { src: string; poster: string };
}

/**
 * Cinco reels de ejemplo, uno por categoría, para que se vea que la oficina
 * sirve a cualquier rubro. Inventados para la muestra.
 *
 * El gancho de cada uno se escribe mirando lo que se ve en su video.
 * Videos: comida saludable y coach de Coverr; fitness, clínica y opinión,
 * enviados por Paul.
 */
export const REELS_EN_VIDEO: ReelEnVideo[] = [
    {
        id: 'clinica',
        cuenta: 'clinica_lumina',
        categoria: 'Clínica estética',
        // Velas, toallas e incienso de una sala de tratamiento.
        gancho: 'Tu piel también necesita su hora de silencio.',
        video: { src: '/videos/reels/clinica.mp4', poster: '/videos/reels/clinica.jpg' },
    },
    {
        id: 'comida',
        cuenta: 'verde_bowl',
        categoria: 'Comida saludable',
        gancho: 'Tu desayuno decide cómo llegas a las 4 de la tarde.',
        video: { src: '/videos/reels/comida.mp4', poster: '/videos/reels/comida.jpg' },
    },
    {
        id: 'bienestar',
        cuenta: 'mueve.te',
        categoria: 'Bienestar y fitness',
        gancho: 'Tu espalda te pide esto antes de entrenar.',
        video: { src: '/videos/reels/bienestar.mp4', poster: '/videos/reels/bienestar.jpg' },
    },
    {
        id: 'coach',
        cuenta: 'vale.coach',
        categoria: 'Coach y marca personal',
        // Futbolín: jugadores fijos en su barra, girando sin moverse de sitio.
        gancho: 'Si nunca sales de tu barra, siempre juegas el mismo partido.',
        video: { src: '/videos/reels/coach.mp4', poster: '/videos/reels/coach.jpg' },
    },
    {
        id: 'opinion',
        cuenta: 'dato.directo',
        categoria: 'Ideas y opinión',
        // Un chico hablándole a la cámara, como quien suelta una verdad.
        gancho: 'Nadie te lo va a decir, así que te lo digo yo.',
        video: { src: '/videos/reels/opinion.mp4', poster: '/videos/reels/opinion.jpg' },
    },
];
