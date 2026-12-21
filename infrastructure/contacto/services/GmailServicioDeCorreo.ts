import type { Transporter } from "nodemailer";
import { ServicioDeCorreoPort } from "@/application/contacto/ports/ServicioDeCorreoPort";
import { SolicitudContacto } from "@/domain/contacto/entities/SolicitudContacto";
import type { CorreoConfiguracion } from "@/infrastructure/shared/correo/correoConfiguracion";
import { crearTransporteGmail, NOMBRE_REMITENTE } from "@/infrastructure/shared/correo/crearTransporteGmail";
import {
    mapSolicitudContactoAGmailHtml,
    mapSolicitudContactoAGmailText,
} from "../mappers/mapSolicitudContactoAGmailHtml";

export class GmailServicioDeCorreo implements ServicioDeCorreoPort {
    private readonly transporter: Transporter;
    private readonly config: CorreoConfiguracion;

    constructor(config: CorreoConfiguracion) {
        this.config = config;

        this.transporter = crearTransporteGmail(config);
    }

    public async enviarFormularioContacto(
        solicitudContacto: SolicitudContacto
    ): Promise<void> {
        await this.transporter.sendMail({
            from: `"${NOMBRE_REMITENTE}" <${this.config.usuario}>`,
            to: this.config.destinatario,
            subject: "Nuevo lead desde el formulario web",
            replyTo: solicitudContacto.correo.value,
            text: mapSolicitudContactoAGmailText(solicitudContacto),
            html: mapSolicitudContactoAGmailHtml(solicitudContacto),
        });
    }
}