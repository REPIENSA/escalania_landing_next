import nodemailer, { type Transporter } from 'nodemailer';
import type { NotificadorDeReunionesPort } from '@/application/agenda/ports/NotificadorDeReunionesPort';
import type { SolicitudReunion } from '@/domain/agenda/entities/SolicitudReunion';
import type { CorreoConfiguracion } from '@/infrastructure/contacto/configuracion/correoConfiguracion';
import { mapSolicitudReunionACorreo } from '../mappers/mapSolicitudReunionACorreo';

/** Avisa al equipo por Gmail, con la misma cuenta del formulario de contacto. */
export class GmailNotificadorDeReuniones implements NotificadorDeReunionesPort {
    private readonly transporter: Transporter;
    private readonly config: CorreoConfiguracion;

    constructor(config: CorreoConfiguracion) {
        this.config = config;
        this.transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: config.usuario, pass: config.passwordDeAplicacion },
        });
    }

    public async notificar(solicitud: SolicitudReunion): Promise<void> {
        const { asunto, texto, html } = mapSolicitudReunionACorreo(solicitud);

        await this.transporter.sendMail({
            from: `"Escalania Web" <${this.config.usuario}>`,
            to: this.config.destinatario,
            replyTo: solicitud.contacto.correo.value,
            subject: asunto,
            text: texto,
            html,
        });
    }
}
