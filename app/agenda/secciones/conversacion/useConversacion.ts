'use client';

import { useReducer } from 'react';
import { OPCIONES_POR_HORARIO } from '@/domain/agenda/value-objects/HorarioTentativo';
import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import { ISO_PAIS_POR_DEFECTO } from '@/ui/componentes/formularioContacto/codigosPaisLatam.data';

/** Los pasos en orden. `enviado` ya no se puede editar. */
const PASOS = ['mensaje', 'detalle', 'horario', 'datos', 'enviado'] as const;
export type Paso = (typeof PASOS)[number];

export interface DetalleRespondido {
    texto: string;
    /** ISO del país del local. Solo cuenta si además hay ciudad. */
    pais: string;
    ciudad: string;
}

export interface DatosPersona {
    nombreApellidos: string;
    correo: string;
    codigoPais: string;
    whatsapp: string;
}

export interface EstadoConversacion {
    paso: Paso;
    interes: IdInteres | null;
    detalle: DetalleRespondido;
    dias: string[];
    franjas: number[];
    datos: DatosPersona;
}

export type AccionConversacion =
    | { tipo: 'elegirMensaje'; interes: IdInteres }
    | { tipo: 'cambiarDetalle'; cambios: Partial<DetalleRespondido> }
    | { tipo: 'alternarDia'; dia: string }
    | { tipo: 'alternarFranja'; franja: number }
    | { tipo: 'cambiarDatos'; cambios: Partial<DatosPersona> }
    | { tipo: 'avanzar' }
    | { tipo: 'retroceder' };

const DETALLE_VACIO: DetalleRespondido = { texto: '', pais: ISO_PAIS_POR_DEFECTO, ciudad: '' };

function crearEstadoInicial(interes: IdInteres | null): EstadoConversacion {
    return {
        paso: interes ? 'detalle' : 'mensaje',
        interes,
        detalle: DETALLE_VACIO,
        dias: [],
        franjas: [],
        datos: { nombreApellidos: '', correo: '', codigoPais: ISO_PAIS_POR_DEFECTO, whatsapp: '' },
    };
}

/** Marca o desmarca una opción. Si ya están todas las permitidas, la nueva reemplaza a la más antigua. */
function alternar<T>(elegidas: T[], opcion: T): T[] {
    if (elegidas.includes(opcion)) return elegidas.filter((elegida) => elegida !== opcion);
    return [...elegidas, opcion].slice(-OPCIONES_POR_HORARIO);
}

function reductor(estado: EstadoConversacion, accion: AccionConversacion): EstadoConversacion {
    switch (accion.tipo) {
        case 'elegirMensaje':
            return {
                ...estado,
                paso: 'detalle',
                interes: accion.interes,
                // Otro mensaje trae otra pregunta: la respuesta anterior ya no sirve.
                detalle: accion.interes === estado.interes ? estado.detalle : DETALLE_VACIO,
            };
        case 'cambiarDetalle': {
            const { pais } = accion.cambios;
            return {
                ...estado,
                detalle: { ...estado.detalle, ...accion.cambios },
                // El país del local adelanta el código del celular, mientras no haya escrito el número.
                datos: pais && !estado.datos.whatsapp ? { ...estado.datos, codigoPais: pais } : estado.datos,
            };
        }
        case 'alternarDia':
            return { ...estado, dias: alternar(estado.dias, accion.dia) };
        case 'alternarFranja':
            return { ...estado, franjas: alternar(estado.franjas, accion.franja) };
        case 'cambiarDatos':
            return { ...estado, datos: { ...estado.datos, ...accion.cambios } };
        case 'avanzar':
            return { ...estado, paso: PASOS[Math.min(PASOS.indexOf(estado.paso) + 1, PASOS.length - 1)] };
        case 'retroceder':
            return { ...estado, paso: PASOS[Math.max(PASOS.indexOf(estado.paso) - 1, 0)] };
    }
}

/** Los pasos que la persona llena. La confirmación no cuenta como uno. */
export const TOTAL_DE_PASOS = PASOS.length - 1;

/** La posición de un paso, desde 1. */
export function numeroDePaso(paso: Paso): number {
    return PASOS.indexOf(paso) + 1;
}

/** Si un paso ya quedó atrás, y por lo tanto su respuesta va en la conversación. */
export function yaPaso(estado: EstadoConversacion, paso: Paso): boolean {
    return PASOS.indexOf(estado.paso) > PASOS.indexOf(paso);
}

/** Todo lo que la persona va respondiendo, y en qué paso está. */
export function useConversacion(interesInicial: IdInteres | null) {
    return useReducer(reductor, interesInicial, crearEstadoInicial);
}
