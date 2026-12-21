import { pideUbicacion } from '@/domain/agenda/value-objects/Interes';
import { obtenerPaisPorIso } from '@/ui/componentes/formularioContacto/codigosPaisLatam.data';
import { ciudadesDe } from './ciudades.data';
import { MENSAJES } from './conversacion.data';
import type { DetalleRespondido, EstadoConversacion } from './useConversacion';

/** Lo que respondió a la segunda pregunta, como lo diría en un chat. */
export function fraseDetalle({ texto, pais, ciudad }: DetalleRespondido): string {
    const lugar = ciudad.trim() && `${ciudad.trim()}, ${obtenerPaisPorIso(pais).nombre}`;
    return [texto.trim(), lugar].filter(Boolean).join(', en ');
}

/**
 * El resumen final. Solo repite lo que eligió de una lista, nunca lo que
 * escribió a mano: por eso la ciudad aparece solo si está entre las conocidas.
 */
export function resumirLoElegido({ interes, detalle }: EstadoConversacion): string[] {
    if (!interes) return [];

    const mensaje = MENSAJES[interes];
    const conoceCiudad = pideUbicacion(interes) && ciudadesDe(detalle.pais).includes(detalle.ciudad.trim());

    return [
        mensaje.entendimos,
        ...(conoceCiudad ? [`Estás en ${detalle.ciudad.trim()}, ${obtenerPaisPorIso(detalle.pais).nombre}.`] : []),
    ];
}

/** "carla ruiz" pasa a "Carla". */
export function primerNombre(nombreApellidos: string): string {
    const [nombre = ''] = nombreApellidos.trim().split(/\s+/);
    return nombre.charAt(0).toLocaleUpperCase('es') + nombre.slice(1);
}
