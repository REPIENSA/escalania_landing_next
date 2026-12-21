import { LARGO_MINIMO_DETALLE } from '@/domain/agenda/value-objects/Detalle';
import { pideCuenta, pideUbicacion, type IdInteres } from '@/domain/agenda/value-objects/Interes';
import { LARGO_MINIMO_CIUDAD } from '@/domain/agenda/value-objects/Ubicacion';
import { esCuentaDeRedSocial } from '@/domain/agenda/services/cuentaRedSocial';
import { MENSAJES } from './conversacion.data';
import type { DetalleRespondido } from './useConversacion';

export interface ErroresDetalle {
    texto: string;
    ciudad: string;
}

/**
 * Qué le falta a la segunda respuesta, con las mismas reglas que aplica el
 * servidor. Un texto vacío significa que ese campo está bien.
 */
export function validarDetalle(interes: IdInteres, { texto, ciudad }: DetalleRespondido): ErroresDetalle {
    const sirve = pideCuenta(interes) ? esCuentaDeRedSocial(texto) : texto.trim().length >= LARGO_MINIMO_DETALLE;
    const faltaCiudad = pideUbicacion(interes) && ciudad.trim().length < LARGO_MINIMO_CIUDAD;

    return {
        texto: sirve ? '' : MENSAJES[interes].campo.error,
        ciudad: faltaCiudad ? 'Elige o escribe tu ciudad.' : '',
    };
}
