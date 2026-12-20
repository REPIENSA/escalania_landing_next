import { ErrorDeDominio } from '@/domain/shared/errors/ErrorDeDominio';

const LARGO_MAXIMO = 80;

/** País y ciudad de un local. */
export class Ubicacion {
    public readonly pais: string;
    public readonly ciudad: string;

    constructor(pais: string, ciudad: string) {
        this.pais = pais.trim();
        this.ciudad = ciudad.trim();

        if (!this.pais || !this.ciudad) {
            throw new ErrorDeDominio('Dinos el país y la ciudad.');
        }

        if (this.pais.length > LARGO_MAXIMO || this.ciudad.length > LARGO_MAXIMO) {
            throw new ErrorDeDominio(`El país y la ciudad no pueden superar los ${LARGO_MAXIMO} caracteres.`);
        }
    }
}
