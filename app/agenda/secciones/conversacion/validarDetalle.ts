import { esCuentaDeRedSocial } from '@/domain/agenda/services/cuentaRedSocial';
import type { Mensaje } from './conversacion.data';
import type { DetalleRespondido } from './useConversacion';

export interface ErroresDetalle {
    texto: string;
    ciudad: string;
}

/** Qué le falta a la segunda respuesta. Un texto vacío significa que ese campo está bien. */
export function validarDetalle({ campo, pideUbicacion }: Mensaje, { texto, ciudad }: DetalleRespondido): ErroresDetalle {
    const sirve = campo.esCuenta ? esCuentaDeRedSocial(texto) : texto.trim().length >= 2;

    return {
        texto: sirve ? '' : campo.error,
        ciudad: pideUbicacion && ciudad.trim().length < 2 ? 'Elige o escribe tu ciudad.' : '',
    };
}
