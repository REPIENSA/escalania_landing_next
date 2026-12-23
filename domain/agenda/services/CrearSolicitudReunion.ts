import { crearSolicitudContacto } from '@/domain/contacto/services/CrearSolicitudContacto';
import { SolicitudReunion } from '../entities/SolicitudReunion';
import { Interes } from '../value-objects/Interes';
import { NombreEmpresa } from '../value-objects/NombreEmpresa';

export interface CrearSolicitudReunionParams {
    nombreApellidos: string;
    correo: string;
    whatsapp: string;
    empresa: string;
    interes: string;
}

export function crearSolicitudReunion(params: CrearSolicitudReunionParams): SolicitudReunion {
    return new SolicitudReunion({
        contacto: crearSolicitudContacto(params),
        empresa: new NombreEmpresa(params.empresa),
        interes: new Interes(params.interes),
    });
}
