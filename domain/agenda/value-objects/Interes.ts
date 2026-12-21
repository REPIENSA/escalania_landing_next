import { ErrorDeDominio } from '@/domain/shared/errors/ErrorDeDominio';

/**
 * Qué responde la persona a la segunda pregunta: su cuenta de Instagram o
 * TikTok, un texto libre, o un texto más el país y la ciudad del local.
 */
export type RespuestaPedida = 'cuenta' | 'texto' | 'textoYUbicacion';

/**
 * Por qué nos escribe alguien. El id viaja en la URL y en el envío; el nombre
 * es con el que el pedido le llega clasificado al equipo.
 */
export const INTERESES = {
    reels: { nombre: 'Fábrica de Reels', pide: 'cuenta' },
    'caza-clientes': { nombre: 'Caza Clientes', pide: 'texto' },
    'cinco-estrellas': { nombre: '5 Estrellas', pide: 'textoYUbicacion' },
    'a-medida': { nombre: 'Desarrollo a la medida', pide: 'texto' },
    idea: { nombre: 'Idea nueva', pide: 'texto' },
    alianza: { nombre: 'Alianza', pide: 'texto' },
    'por-orientar': { nombre: 'Por orientar', pide: 'texto' },
} as const satisfies Record<string, { nombre: string; pide: RespuestaPedida }>;

export type IdInteres = keyof typeof INTERESES;

export function esInteres(valor: unknown): valor is IdInteres {
    return typeof valor === 'string' && Object.hasOwn(INTERESES, valor);
}

/** Si la segunda respuesta debe ser una cuenta de Instagram o TikTok. */
export const pideCuenta = (id: IdInteres) => INTERESES[id].pide === 'cuenta';

/** Si además hay que dar el país y la ciudad del local. */
export const pideUbicacion = (id: IdInteres) => INTERESES[id].pide === 'textoYUbicacion';

export class Interes {
    public readonly id: IdInteres;
    public readonly nombre: string;

    constructor(valor: string) {
        if (!esInteres(valor)) {
            throw new ErrorDeDominio('Elige el mensaje que más se parece al tuyo.');
        }

        this.id = valor;
        this.nombre = INTERESES[valor].nombre;
    }
}
