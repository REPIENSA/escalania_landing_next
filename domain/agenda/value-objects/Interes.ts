import { ErrorDeDominio } from '@/domain/shared/errors/ErrorDeDominio';

/**
 * Por qué nos escribe alguien. El id viaja en la URL y en el envío; el nombre
 * es con el que el pedido le llega clasificado al equipo.
 */
export const INTERESES = {
    reels: 'Fábrica de Reels',
    'caza-clientes': 'Caza Clientes',
    'cinco-estrellas': '5 Estrellas',
    'a-medida': 'Desarrollo a la medida',
    idea: 'Idea nueva',
    alianza: 'Alianza',
    'por-orientar': 'Por orientar',
} as const;

export type IdInteres = keyof typeof INTERESES;

export function esInteres(valor: unknown): valor is IdInteres {
    return typeof valor === 'string' && Object.hasOwn(INTERESES, valor);
}

export class Interes {
    public readonly id: IdInteres;
    public readonly nombre: string;

    constructor(valor: string) {
        if (!esInteres(valor)) {
            throw new ErrorDeDominio('Elige el mensaje que más se parece al tuyo.');
        }

        this.id = valor;
        this.nombre = INTERESES[valor];
    }
}
