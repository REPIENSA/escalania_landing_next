/** Textos de la portada. */
export const PORTADA = {
    /** Dos líneas separadas; solo "Agentes" y "Tú" van con mayúscula. */
    titular: ['Agentes en la operación,', 'Tú en la visión.'],
    bajada:
        'Imagina sumarle a tu empresa una oficina virtual que nunca cierra: agentes que investigan, escriben, publican y responden mientras tú decides hacia dónde crecer.',
} as const;

/**
 * Contenido de ejemplo de las capturas de la portada, una por oficina.
 *
 * Pendiente: reemplazarlas por capturas reales cuando las tengamos.
 */
export const CAPTURA_GMAIL = {
    remitente: 'Tú',
    para: 'marisol@cafedelparque.pe',
    asunto: 'Vi las reseñas de su nueva sede',
    cuerpo:
        'Hola, Marisol. Leí que abrieron la sede de Miraflores y que varios clientes mencionan el brunch de los domingos. Tengo una idea para llenar también los martes.',
    carpeta: 'Enviados',
    hora: '10:15 a. m.',
} as const;

/**
 * Fotos de perfil de Unsplash (licencia libre de Unsplash):
 * María: https://unsplash.com/photos/QeF6ifnTpww
 * Carlos: https://unsplash.com/photos/4HNK1yce-Vg
 */
export const CAPTURA_INSTAGRAM = {
    cuenta: 'tu_marca',
    hilos: [
        {
            comentario: { autor: 'maria.fit', foto: '/imagenes/capturas/perfil-maria.jpg', texto: 'AYUDA', tiempo: '4 min', meGusta: 3 },
            respuesta: { texto: 'Hola, María. Te mandé la guía de rutinas por mensaje directo.', tiempo: '3 min', meGusta: 1 },
        },
        {
            comentario: { autor: 'carlos.entrena', foto: '/imagenes/capturas/perfil-carlos.jpg', texto: 'AYUDA, entreno en casa', tiempo: '2 min', meGusta: 2 },
            respuesta: { texto: 'Carlos, te envié la versión sin máquinas. Revisa tu bandeja.', tiempo: '1 min', meGusta: 1 },
        },
    ],
} as const;

/** Local de ejemplo de la captura de Google Maps. */
export const CAPTURA_LOCAL_GOOGLE = {
    nombre: 'Cevichería del Puerto',
    nota: '4,8',
    resenas: '312 reseñas',
} as const;

export const CAPTURA_RESENAS_GOOGLE = [
    {
        autor: 'Lucía R.',
        perfil: 'Local Guide',
        totalResenas: '48 reseñas',
        estrellas: 5,
        tiempo: 'hace 2 días',
        texto: 'El ceviche increíble y la atención muy rápida.',
        respuesta: 'Gracias, Lucía. Nos alegra que te haya gustado. Te esperamos pronto.',
    },
] as const;
