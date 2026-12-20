import { crearSolicitudContacto } from '@/domain/contacto/services/CrearSolicitudContacto';
import { SolicitudReunion } from '../entities/SolicitudReunion';
import { Detalle } from '../value-objects/Detalle';
import { HorarioTentativo } from '../value-objects/HorarioTentativo';
import { Interes } from '../value-objects/Interes';
import { Ubicacion } from '../value-objects/Ubicacion';

export interface CrearSolicitudReunionParams {
    nombreApellidos: string;
    correo: string;
    whatsapp: string;
    interes: string;
    detalle: string;
    ubicacion: { pais: string; ciudad: string } | null;
    dias: string[];
    franjas: number[];
}

export function crearSolicitudReunion(params: CrearSolicitudReunionParams, hoy: string): SolicitudReunion {
    return new SolicitudReunion({
        contacto: crearSolicitudContacto(params),
        interes: new Interes(params.interes),
        detalle: new Detalle(params.detalle),
        ubicacion: params.ubicacion && new Ubicacion(params.ubicacion.pais, params.ubicacion.ciudad),
        horario: new HorarioTentativo(params.dias, params.franjas, hoy),
    });
}
