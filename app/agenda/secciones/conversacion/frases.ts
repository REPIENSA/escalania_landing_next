import { describirDia, describirFranja, partesDelDia } from '@/domain/agenda/services/calendario';
import { OPCIONES_POR_HORARIO } from '@/domain/agenda/value-objects/HorarioTentativo';
import { obtenerPaisPorIso } from '@/ui/componentes/formularioContacto/codigosPaisLatam.data';
import { ciudadesDe } from './ciudades.data';
import { MENSAJES } from './conversacion.data';
import type { DetalleRespondido, EstadoConversacion } from './useConversacion';

const ordenar = <T extends string | number>(valores: T[]) => [...valores].sort((a, b) => (a < b ? -1 : 1));

/** Los días y las horas que eligió, como lo diría en un chat. */
export function fraseHorario(dias: string[], franjas: number[]): string {
    const textoDias = ordenar(dias).map((dia) => {
        const { diaSemana, numero } = partesDelDia(dia);
        return `el ${diaSemana} ${numero}`;
    });
    const frase = `Puedo ${textoDias.join(' o ')}, ${ordenar(franjas).map(describirFranja).join(' o ')}`;
    // "p. m." ya termina en punto.
    return frase.endsWith('.') ? frase : `${frase}.`;
}

const contar = (cantidad: number, singular: string) => `${cantidad} ${singular}${cantidad === 1 ? '' : 's'}`;

/** "Te falta elegir 1 día y 2 horarios.", o un texto vacío si ya está completo. */
export function loQueFaltaElegir(dias: string[], franjas: number[]): string {
    const faltanDias = OPCIONES_POR_HORARIO - dias.length;
    const faltanFranjas = OPCIONES_POR_HORARIO - franjas.length;
    const partes = [
        ...(faltanDias > 0 ? [contar(faltanDias, 'día')] : []),
        ...(faltanFranjas > 0 ? [contar(faltanFranjas, 'horario')] : []),
    ];
    return partes.length ? `Te falta elegir ${partes.join(' y ')}.` : '';
}

/** Lo que respondió a la segunda pregunta, como lo diría en un chat. */
export function fraseDetalle({ texto, pais, ciudad }: DetalleRespondido): string {
    const lugar = ciudad.trim() && `${ciudad.trim()}, ${obtenerPaisPorIso(pais).nombre}`;
    return [texto.trim(), lugar].filter(Boolean).join(', en ');
}

/**
 * El resumen final. Solo repite lo que eligió de una lista, nunca lo que
 * escribió a mano: por eso la ciudad aparece solo si está entre las conocidas.
 */
export function resumirLoElegido({ interes, detalle, dias, franjas }: EstadoConversacion): string[] {
    if (!interes) return [];

    const mensaje = MENSAJES[interes];
    const conoceCiudad = mensaje.pideUbicacion && ciudadesDe(detalle.pais).includes(detalle.ciudad.trim());

    return [
        mensaje.entendimos,
        ...(conoceCiudad ? [`Estás en ${detalle.ciudad.trim()}, ${obtenerPaisPorIso(detalle.pais).nombre}.`] : []),
        `Te queda bien el ${ordenar(dias).map(describirDia).join(' o el ')}.`,
        `Puedes ${ordenar(franjas).map(describirFranja).join(' o ')} (UTC-5).`,
    ];
}

/** "carla ruiz" pasa a "Carla". */
export function primerNombre(nombreApellidos: string): string {
    const [nombre = ''] = nombreApellidos.trim().split(/\s+/);
    return nombre.charAt(0).toLocaleUpperCase('es') + nombre.slice(1);
}
