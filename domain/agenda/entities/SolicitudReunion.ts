import type { SolicitudContacto } from '@/domain/contacto/entities/SolicitudContacto';
import type { Interes } from '../value-objects/Interes';
import type { NombreEmpresa } from '../value-objects/NombreEmpresa';

export interface SolicitudReunionProps {
    /** Nombre, correo y WhatsApp: los mismos datos del formulario de contacto. */
    contacto: SolicitudContacto;
    empresa: NombreEmpresa;
    /** Desde qué página llegó, para clasificar el pedido. */
    interes: Interes;
}

/** Alguien quiere una reunión: quién es, de qué empresa y desde dónde nos escribe. El día y la hora se coordinan después. */
export class SolicitudReunion {
    public readonly contacto: SolicitudContacto;
    public readonly empresa: NombreEmpresa;
    public readonly interes: Interes;

    constructor(props: SolicitudReunionProps) {
        this.contacto = props.contacto;
        this.empresa = props.empresa;
        this.interes = props.interes;
    }
}
