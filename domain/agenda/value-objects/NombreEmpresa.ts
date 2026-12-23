import { ErrorDeDominio } from '@/domain/shared/errors/ErrorDeDominio';

export const LARGO_MINIMO_EMPRESA = 2;
export const LARGO_MAXIMO_EMPRESA = 120;

/** El nombre de la empresa de quien pide la reunión. Es obligatorio. */
export class NombreEmpresa {
    public readonly value: string;

    constructor(value: string) {
        this.value = value.trim();

        if (!this.value) {
            throw new ErrorDeDominio('El nombre de tu empresa es obligatorio.');
        }

        if (this.value.length < LARGO_MINIMO_EMPRESA) {
            throw new ErrorDeDominio(`El nombre de tu empresa debe tener al menos ${LARGO_MINIMO_EMPRESA} caracteres.`);
        }

        if (this.value.length > LARGO_MAXIMO_EMPRESA) {
            throw new ErrorDeDominio(`El nombre de tu empresa no puede superar los ${LARGO_MAXIMO_EMPRESA} caracteres.`);
        }
    }
}
