import type { Transporter } from 'nodemailer';
import type { NotificadorDeReunionesPort } from '@/application/agenda/ports/NotificadorDeReunionesPort';
import type { SolicitudReunion } from '@/domain/agenda/entities/SolicitudReunion';
import type { CorreoConfiguracion } from '@/infrastructure/shared/correo/correoConfiguracion';
import { crearTransporteGmail, NOMBRE_REMITENTE } from '@/infrastructure/shared/correo/crearTransporteGmail';
import { mapSolicitudReunionACorreo } from '../mappers/mapSolicitudReunionACorreo';

/** Avisa al equipo por Gmail, con la misma cuenta del formulario de contacto. */
export class GmailNotificadorDeReuniones implements NotificadorDeReunionesPort {
    private readonly transporter: Transporter;
    private readonly config: CorreoConfiguracion;

    constructor(config: CorreoConfiguracion) {
        this.config = config;
        this.transporter = crearTransporteGmail(config);
    }

    public async notificar(solicitud: SolicitudReunion): Promise<void> {
        const { asunto, texto, html } = mapSolicitudReunionACorreo(solicitud);

        await this.transporter.sendMail({
            from: `"${NOMBRE_REMITENTE}" <${this.config.usuario}>`,
            to: this.config.destinatario,
            // "Responder" le escribe directo a quien pidió la reunión.
            replyTo: solicitud.contacto.correo.value,
            subject: asunto,
            text: texto,
            html,
        });
    }
}
