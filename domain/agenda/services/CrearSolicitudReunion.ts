import { crearSolicitudContacto } from '@/domain/contacto/services/CrearSolicitudContacto';
import { SolicitudReunion } from '../entities/SolicitudReunion';
import { Detalle } from '../value-objects/Detalle';
import { Interes } from '../value-objects/Interes';
import { Ubicacion } from '../value-objects/Ubicacion';

export interface CrearSolicitudReunionParams {
    nombreApellidos: string;
    correo: string;
    whatsapp: string;
    interes: string;
    detalle: string;
    ubicacion: { pais: string; ciudad: string } | null;
}

export function crearSolicitudReunion(params: CrearSolicitudReunionParams): SolicitudReunion {
    return new SolicitudReunion({
        contacto: crearSolicitudContacto(params),
        interes: new Interes(params.interes),
        detalle: new Detalle(params.detalle),
        ubicacion: params.ubicacion && new Ubicacion(params.ubicacion.pais, params.ubicacion.ciudad),
    });
}
