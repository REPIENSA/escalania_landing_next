import { ErrorDeDominio } from '@/domain/shared/errors/ErrorDeDominio';
import type { SolicitudContacto } from '@/domain/contacto/entities/SolicitudContacto';
import { esCuentaDeRedSocial } from '../services/cuentaRedSocial';
import type { Detalle } from '../value-objects/Detalle';
import type { HorarioTentativo } from '../value-objects/HorarioTentativo';
import type { Interes } from '../value-objects/Interes';
import type { Ubicacion } from '../value-objects/Ubicacion';

export interface SolicitudReunionProps {
    /** Nombre, correo y WhatsApp: los mismos datos del formulario de contacto. */
    contacto: SolicitudContacto;
    interes: Interes;
    detalle: Detalle;
    /** Obligatoria para 5 Estrellas; los demás no la dejan. */
    ubicacion: Ubicacion | null;
    horario: HorarioTentativo;
}

/** Alguien quiere una reunión: quién es, por qué nos escribe y cuándo podría. */
export class SolicitudReunion {
    public readonly contacto: SolicitudContacto;
    public readonly interes: Interes;
    public readonly detalle: Detalle;
    public readonly ubicacion: Ubicacion | null;
    public readonly horario: HorarioTentativo;

    constructor(props: SolicitudReunionProps) {
        if (props.interes.id === 'reels' && !esCuentaDeRedSocial(props.detalle.value)) {
            throw new ErrorDeDominio('Escribe tu cuenta de Instagram o TikTok, por ejemplo @tunegocio.');
        }

        if (props.interes.id === 'cinco-estrellas' && !props.ubicacion) {
            throw new ErrorDeDominio('Dinos en qué ciudad está tu restaurante.');
        }

        this.contacto = props.contacto;
        this.interes = props.interes;
        this.detalle = props.detalle;
        this.ubicacion = props.ubicacion;
        this.horario = props.horario;
    }
}
