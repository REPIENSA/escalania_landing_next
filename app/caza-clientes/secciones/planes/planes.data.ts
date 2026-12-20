export const PLANES = {
    titulo: 'Un cliente la paga.',
    /** La pregunta que vende el precio antes de mostrarlo. */
    texto: 'Si una sola de las empresas a las que escribimos te contrata, ¿cuántos meses de oficina paga?',
    /** Para quién es, en pastillas bajo el título. */
    paraQuien: 'Hecho para empresas que venden a otras empresas:',
    letraChica: 'Contrato mínimo de 3 meses. Tu casilla de Google Workspace la pagas tú, unos US$7 al mes.',
} as const;

/** Rubros donde un solo cliente nuevo paga meses de oficina. */
export const RUBROS: string[] = [
    'Consultoras',
    'Agencias',
    'Software',
    'Capacitación de equipos',
    'Servicios profesionales',
    'Proveedores de restaurantes',
    'Inmobiliaria comercial',
];

export interface Plan {
    id: string;
    /** Lo que va en gigante: las casillas que salen a cazar. */
    casillas: string;
    etiquetaCasillas: string;
    incluye: string[];
    precio: string;
    periodo: string;
}

/**
 * Los planes. El primero cuesta lo que fijó Paul (US$250, el mismo de
 * la tarjeta del home). El segundo no tiene techo: más casillas, ciudades o
 * campañas, armado en la demo. Sin el agente que agenda, que todavía no existe.
 */
export const LISTA_PLANES: Plan[] = [
    {
        id: 'cazador',
        casillas: '1',
        etiquetaCasillas: 'casilla',
        incluye: [
            'Lupita investiga cada empresa antes de escribirle.',
            'Un correo distinto por empresa y 2 seguimientos.',
            'Un dominio aparte: tu correo principal nunca se toca.',
            'Apruebas los primeros 20 correos.',
            'Informe semanal de quién respondió.',
            'Casilla y dominio a tu nombre desde el primer día.',
        ],
        precio: 'US$250',
        periodo: 'al mes',
    },
    {
        id: 'medida',
        casillas: '+1',
        etiquetaCasillas: 'casilla',
        incluye: [
            'Todo lo de 1 casilla.',
            'Más casillas, cada una con su dominio.',
            'Varias ciudades o países a la vez.',
            'Una campaña por cada servicio que vendes.',
        ],
        precio: 'A tu medida',
        periodo: 'lo armamos contigo en la demo',
    },
];
