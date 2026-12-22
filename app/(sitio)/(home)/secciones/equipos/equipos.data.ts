import { EQUIPOS_BASE, type DatosEquipo } from '@/ui/componentes/equipos/equipos';

/** Nombre, ícono, ruta y color vienen de `EQUIPOS_BASE`, compartido con el menú y Nuestros agentes. */
export interface Equipo extends DatosEquipo {
    descripcion: string;
    /**
     * Cuatro razones para contratarlo, desde lo que vive el cliente. Cada una
     * cabe en una línea en escritorio. Sin cantidad de reels: ahuyenta a quien
     * quiere otra.
     */
    incluye: [string, string, string, string];
    /** Precio al mes del plan más económico. */
    precio: string;
}

/** Etiqueta del botón de cada equipo. */
export const EQUIPOS_ACCION = 'Más información';

export const EQUIPOS_TITULO = 'Te presentamos nuestros equipos 😎';

export const EQUIPOS: Equipo[] = [
    {
        ...EQUIPOS_BASE['reels'],
        descripcion: 'Tu marca, todos los días en la pantalla de quien te puede comprar.',
        incluye: [
            'Apareces a diario sin grabar un solo video.',
            'Te tienen en mente antes de comprar.',
            'Sigue publicando cuando tú no puedes.',
            'Repite lo que engancha, descarta lo que aburre.',
        ],
        precio: 'US$350',
    },
    {
        ...EQUIPOS_BASE['caza-clientes'],
        descripcion: 'Abre conversaciones con las empresas que siempre quisiste tener de clientes.',
        incluye: [
            'Le escribe a quien firma, no a un buzón de informes.',
            'Cada correo parece escrito por ti después de 2 días investigando.',
            'Insiste por ti cuando nadie contesta.',
            'Tú solo hablas con los que ya respondieron.',
        ],
        precio: 'US$280',
    },
    {
        ...EQUIPOS_BASE['5-estrellas'],
        descripcion: 'Antes de entrar a tu local, te buscan en Google. Que les guste lo que leen.',
        incluye: [
            'Responde todas las reseñas en menos de 30 minutos.',
            'La queja llega a tu WhatsApp ya con respuesta.',
            'El que se iba callado ahora opina en Google.',
            'Cada lunes sabes por qué vuelven y por qué no.',
        ],
        precio: 'US$69',
    },
];
