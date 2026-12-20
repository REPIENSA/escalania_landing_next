import type { DatosResena } from '@/ui/componentes/capturas/CapturaResena';

/** Nombre accesible de la pieza bajo la portada. */
export const ETIQUETA_RESCATE = 'De la reseña mala a la respuesta publicada';

const RESPUESTA = 'Ana, lamentamos que tu pedido llegara frío y sin la chicha. Escríbenos al WhatsApp del local y lo resolvemos contigo hoy.';

/**
 * Una reseña mala atendida de principio a fin, con un restaurante y una
 * clienta inventados: entra a Google, Estrella avisa al gerente con la
 * respuesta escrita, él la aprueba y queda publicada.
 */
export const RESENA_MALA: DatosResena = {
    local: 'Tu restaurante',
    autor: 'Ana R.',
    estrellas: 1,
    tiempo: 'hace 2 minutos',
    texto: 'Pedí delivery. Llegó frío y faltó la chicha.',
};

export const ALERTA = {
    contacto: 'Estrella',
    estado: 'en línea',
    patron: '/imagenes/capturas/patron-chat.svg',
    aviso: 'Entró una reseña de 1 estrella en el local de Surco. Ana dice que su delivery llegó frío y sin la chicha.',
    propuesta: { etiqueta: 'Le respondería así:', texto: RESPUESTA },
    horaAviso: '8:42 p. m.',
    gerente: 'OK, publícala',
    horaGerente: '8:47 p. m.',
} as const;

export const RESENA_RESPONDIDA: DatosResena = {
    ...RESENA_MALA,
    tiempo: 'hace 10 minutos',
    respuesta: { tiempo: 'hace 2 minutos', texto: RESPUESTA },
};
