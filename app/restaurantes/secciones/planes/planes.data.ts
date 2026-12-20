export const PLANES = {
    titulo: 'Se paga con una buena mesa.',
    /** La pregunta que vende el precio antes de mostrarlo. */
    texto: 'Si una sola familia te elige en Google por tus reseñas, ¿cuánto del mes ya está pagado?',
    letraChica: 'Trabajamos solo con reseñas de clientes reales. Nosotros diseñamos los QR y tú los imprimes.',
} as const;

export interface Plan {
    id: string;
    /** Lo que va en gigante: los locales que cuida el equipo. */
    locales: string;
    /** Va chico, al costado del número. */
    etiquetaLocales: string;
    incluye: string[];
    precio: string;
    periodo: string;
}

/**
 * Los cuatro tramos que decidió Paul en el documento del equipo: US$69 por
 * 1 local, US$99 por 2, US$45 por local de 3 a 5 y US$39 por local desde 6.
 * Desde 2 locales el precio se muestra siempre por local.
 */
export const LISTA_PLANES: Plan[] = [
    {
        id: 'uno',
        locales: '1',
        etiquetaLocales: 'local',
        incluye: [
            'QR para tus mesas, tu cuenta y tu delivery.',
            'Todas respondidas en menos de 30 minutos.',
            'Aviso por WhatsApp cuando entra una mala.',
            'Informe cada lunes y uno completo al mes.',
            'Comparación con 3 competidores de tu zona.',
        ],
        precio: 'US$69',
        periodo: 'al mes',
    },
    {
        id: 'dos',
        locales: '2',
        etiquetaLocales: 'locales',
        incluye: [
            'Todo lo de 1 local, en los dos.',
            'QR propios para cada local.',
            'Cada gerente recibe los avisos de su local.',
            'Un informe por local cada lunes.',
            '2 locales, US$99 al mes.',
        ],
        precio: 'US$49,50',
        periodo: 'al mes por local',
    },
    {
        id: 'tres-a-cinco',
        locales: '3 a 5',
        etiquetaLocales: 'locales',
        incluye: [
            'Todo lo de 1 local, en cada uno.',
            'Cada gerente recibe los avisos de su local.',
            'Ranking de tus locales cada mes.',
            'Qué hace distinto el mejor, para copiarlo.',
            '3 locales, US$135 al mes.',
            '5 locales, US$225 al mes.',
        ],
        precio: 'US$45',
        periodo: 'al mes por local',
    },
    {
        id: 'seis-o-mas',
        locales: '+6',
        etiquetaLocales: 'locales',
        incluye: [
            'Todo lo de 3 a 5 locales.',
            'El precio por local más bajo.',
            '6 locales, US$234 al mes.',
            '10 locales, US$390 al mes.',
        ],
        precio: 'US$39',
        periodo: 'al mes por local',
    },
];
