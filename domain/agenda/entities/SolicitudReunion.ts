import { ErrorDeDominio } from '@/domain/shared/errors/ErrorDeDominio';
import type { SolicitudContacto } from '@/domain/contacto/entities/SolicitudContacto';
import { esCuentaDeRedSocial } from '../services/cuentaRedSocial';
import type { Detalle } from '../value-objects/Detalle';
import { pideCuenta, pideUbicacion, type Interes } from '../value-objects/Interes';
import type { Ubicacion } from '../value-objects/Ubicacion';

export interface SolicitudReunionProps {
    /** Nombre, correo y WhatsApp: los mismos datos del formulario de contacto. */
    contacto: SolicitudContacto;
    interes: Interes;
    detalle: Detalle;
    /** Solo la dejan los intereses que la piden, como 5 Estrellas. */
    ubicacion: Ubicacion | null;
}

/** Alguien quiere una reunión: quién es y por qué nos escribe. El día y la hora se coordinan después. */
export class SolicitudReunion {
    public readonly contacto: SolicitudContacto;
    public readonly interes: Interes;
    public readonly detalle: Detalle;
    public readonly ubicacion: Ubicacion | null;

    constructor(props: SolicitudReunionProps) {
        if (pideCuenta(props.interes.id) && !esCuentaDeRedSocial(props.detalle.value)) {
            throw new ErrorDeDominio('Escribe tu cuenta de Instagram o TikTok, por ejemplo @tunegocio.');
        }

        if (pideUbicacion(props.interes.id) && !props.ubicacion) {
            throw new ErrorDeDominio('Dinos en qué ciudad está tu restaurante.');
        }

        this.contacto = props.contacto;
        this.interes = props.interes;
        this.detalle = props.detalle;
        // Una ubicación que el interés no pide no se guarda.
        this.ubicacion = pideUbicacion(props.interes.id) ? props.ubicacion : null;
    }
}
