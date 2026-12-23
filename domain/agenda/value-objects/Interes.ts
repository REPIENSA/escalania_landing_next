import { ErrorDeDominio } from '@/domain/shared/errors/ErrorDeDominio';

/**
 * Desde qué página llegó la persona a la agenda. El id viaja en la URL
 * (`/agenda?mensaje=reels`) y en el envío; el nombre es con el que el pedido
 * le llega clasificado al equipo. Quien entra directo llega "Por orientar".
 */
export const INTERESES = {
    reels: { nombre: 'Fábrica de Reels' },
    'caza-clientes': { nombre: 'Caza Clientes' },
    'cinco-estrellas': { nombre: '5 Estrellas' },
    'a-medida': { nombre: 'Desarrollo a la medida' },
    'por-orientar': { nombre: 'Por orientar' },
} as const satisfies Record<string, { nombre: string }>;

export type IdInteres = keyof typeof INTERESES;

export const INTERES_POR_DEFECTO: IdInteres = 'por-orientar';

export function esInteres(valor: unknown): valor is IdInteres {
    return typeof valor === 'string' && Object.hasOwn(INTERESES, valor);
}

export class Interes {
    public readonly id: IdInteres;
    public readonly nombre: string;

    constructor(valor: string) {
        if (!esInteres(valor)) {
            throw new ErrorDeDominio('No reconocemos desde qué página llegaste. Vuelve a abrir la agenda.');
        }

        this.id = valor;
        this.nombre = INTERESES[valor].nombre;
    }
}
