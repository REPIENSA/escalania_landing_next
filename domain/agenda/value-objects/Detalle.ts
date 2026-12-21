import { ErrorDeDominio } from '@/domain/shared/errors/ErrorDeDominio';

export const LARGO_MINIMO_DETALLE = 2;
export const LARGO_MAXIMO_DETALLE = 600;

/** Lo que la persona escribió con sus palabras. Es obligatorio. */
export class Detalle {
    public readonly value: string;

    constructor(value: string) {
        this.value = value.trim();

        if (this.value.length < LARGO_MINIMO_DETALLE) {
            throw new ErrorDeDominio('Falta tu respuesta a la segunda pregunta.');
        }

        if (this.value.length > LARGO_MAXIMO_DETALLE) {
            throw new ErrorDeDominio(`Tu respuesta no puede superar los ${LARGO_MAXIMO_DETALLE} caracteres.`);
        }
    }
}
