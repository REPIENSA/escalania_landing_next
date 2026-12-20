export const PLANES = {
    titulo: 'Elige tu ritmo.',
    texto: 'Todos incluyen guion, tu voz, video, subtítulos, música, portada, publicación en Instagram y TikTok, y la revisión de cada martes.',
} as const;

export interface Plan {
    id: string;
    /** Lo que va en gigante: los reels al día. */
    reelsAlDia: string;
    /** Lo que trae, cuenta por cuenta y red por red: así se ve todo lo que incluye. */
    incluye: string[];
    precio: string;
    /** Lo que va bajo el precio. */
    periodo: string;
}

/**
 * Los cuatro planes, con los precios que dio Paul (19 dic). El último
 * no tiene techo: es para quien necesita más que los otros tres. Las cuentas
 * secundarias reciben variantes del reel (otro gancho, otras tomas), nunca
 * copias.
 */
export const LISTA_PLANES: Plan[] = [
    {
        id: 'cuatro',
        reelsAlDia: '4',
        incluye: [
            '1 cuenta principal en Instagram.',
            '1 cuenta principal en TikTok.',
            '120 reels al mes en Instagram.',
            '120 reels al mes en TikTok.',
        ],
        precio: 'US$239',
        periodo: 'al mes',
    },
    {
        id: 'ocho',
        reelsAlDia: '8',
        incluye: [
            '1 cuenta principal en Instagram.',
            '1 cuenta principal en TikTok.',
            '1 cuenta secundaria en Instagram.',
            '1 cuenta secundaria en TikTok.',
            '240 reels al mes en Instagram.',
            '240 reels al mes en TikTok.',
        ],
        precio: 'US$410',
        periodo: 'al mes',
    },
    {
        id: 'doce',
        reelsAlDia: '12',
        incluye: [
            '1 cuenta principal en Instagram.',
            '1 cuenta principal en TikTok.',
            '2 cuentas secundarias en Instagram.',
            '2 cuentas secundarias en TikTok.',
            '360 reels al mes en Instagram.',
            '360 reels al mes en TikTok.',
        ],
        precio: 'US$543',
        periodo: 'al mes',
    },
    {
        id: 'mas-de-doce',
        reelsAlDia: '+12',
        incluye: [
            'Todas las cuentas que necesites en Instagram.',
            'Todas las cuentas que necesites en TikTok.',
            'Los reels al mes que tu marca pida.',
            'Horarios y redes a tu medida.',
        ],
        precio: 'A tu medida',
        periodo: 'lo armamos contigo en la demo',
    },
];
