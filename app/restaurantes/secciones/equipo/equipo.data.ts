import type { Acento } from '@/ui/componentes/servicio/acento';

export const EQUIPO = {
    titulo: 'Tu nuevo equipo de reputación.',
    texto: 'Agentes de IA que cuidan lo que se dice de tu restaurante en Google, también los domingos, los feriados y a la hora en que no te das abasto.',
} as const;

export type IdAgente = 'estrella' | 'calixto';

export interface Agente {
    id: IdAgente;
    nombre: string;
    rol: string;
    texto: string;
    acento: Acento;
}

/**
 * Los dos agentes, en el orden en que se pasan el trabajo. Como en los otros
 * equipos, cada uno se presenta por su talento, nunca por las herramientas
 * con las que trabaja.
 */
export const AGENTES: Agente[] = [
    {
        id: 'estrella',
        nombre: 'Estrella',
        rol: 'Guardiana de tu reputación',
        texto: 'Lee cada reseña apenas entra. A quien salió feliz le agradece el plato que nombró, en su idioma. A quien salió molesto le pide disculpas sin excusas, y en minutos tu gerente tiene el aviso y la respuesta escrita. Los casos delicados nunca salen sin tu aprobación.',
        acento: 'verde',
    },
    {
        id: 'calixto',
        nombre: 'Calixto',
        rol: 'Analista de opiniones',
        texto: 'Encuentra lo que tus clientes repiten y nadie te cuenta: el plato que más elogian, la noche en que falla el delivery, el mozo que todos nombran. Cada lunes te dice qué corregir primero y cada mes te compara con tres competidores de tu zona.',
        acento: 'rosa',
    },
];

/** Lo que deja cada agente, para las capturas de las tarjetas. Datos inventados para la muestra. */
export const CAPTURAS_AGENTES = {
    estrella: {
        autor: 'Mark T.',
        estrellas: 5,
        resena: 'Best lomo saltado we had in Lima!',
        respuesta: 'Thank you, Mark! We already told the kitchen. See you on your next trip.',
        estado: 'Respondida en su idioma',
    },
    calixto: {
        titulo: 'Tu semana en el local de Surco',
        hallazgos: ['23 reseñas nuevas, 6 más que la anterior', 'Lo más elogiado: el lomo saltado'],
        queja: 'Dos quejas por demora del delivery',
        accion: 'Esta semana: refuerza el sábado de 8 a 10 p. m.',
    },
} as const;
