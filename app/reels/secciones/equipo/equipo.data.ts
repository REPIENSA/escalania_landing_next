import type { Acento } from '@/ui/componentes/servicio/acento';

export const EQUIPO = {
    titulo: 'Tu nuevo equipo audiovisual.',
    texto: 'Agentes de IA que escriben, editan y publican por ti, cada uno experto en lo suyo. Tu equipo crece al ritmo de tu marca.',
} as const;

export type IdAgente = 'guionardo' | 'videncio' | 'ignacio' | 'tito';

export interface Agente {
    id: IdAgente;
    nombre: string;
    rol: string;
    texto: string;
    acento: Acento;
}

/**
 * Los agentes, en el orden en que se pasan el trabajo. Cada uno se presenta
 * como alguien con un talento que hizo su oficio: qué domina, no cómo opera
 * por dentro (nada de Drive, presupuestos ni herramientas).
 */
export const AGENTES: Agente[] = [
    {
        id: 'guionardo',
        nombre: 'Guionardo',
        rol: 'Guionista',
        texto: 'Escribe cada guion con el tono y el espíritu de tu marca: el rebelde, el sabio, el que cuida. Sabe qué idea detiene el scroll y cómo contarla para que se quede.',
        acento: 'verde',
    },
    {
        id: 'videncio',
        nombre: 'Videncio',
        rol: 'Editor de video',
        texto: 'Un genio de la edición. Corta, pone fondos, subtítulos, música y efectos, y no suelta un video hasta que se ve como hecho en estudio.',
        acento: 'rosa',
    },
    {
        id: 'ignacio',
        nombre: 'Ignacio',
        rol: 'Estratega de Instagram',
        texto: 'Sabe cuándo mira tu público y qué texto lo hace comentar. Publica cada reel a la hora justa y con el copy justo.',
        acento: 'verde',
    },
    {
        id: 'tito',
        nombre: 'Tito',
        rol: 'Estratega de TikTok',
        texto: 'Conoce el ritmo de TikTok como nadie. Elige la hora y el texto que llevan cada reel más lejos, y empuja los que mejor van.',
        acento: 'rosa',
    },
];

/**
 * Lo que deja cada agente, para las capturas de las tarjetas.
 *
 * Pendiente: reemplazarlas por capturas reales de la oficina trabajando.
 */
export const CAPTURAS_AGENTES = {
    guionardo: {
        archivo: 'Guion del reel de las 7:30',
        filas: [
            { etiqueta: 'Gancho', texto: 'El secreto del lomo saltado no es la carne.' },
            { etiqueta: 'Toma 1', texto: 'Cocinero flameando el wok' },
            { etiqueta: 'Cierre', texto: 'Invita a reservar por WhatsApp' },
        ],
    },
    videncio: {
        frase: { antes: 'el secreto está en el ', palabra: 'fuego', despues: '' },
        archivos: ['Video de 42 s', 'Portada lista'],
    },
    ignacio: { red: 'Instagram', hora: '7:30', estado: 'Publicado en tu cuenta' },
    tito: { red: 'TikTok', hora: '7:30', estado: 'Publicado en tu cuenta', extra: 'Impulsado: el reel de ayer con más vistas' },
} as const;
