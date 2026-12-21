import nodemailer, { type Transporter } from 'nodemailer';
import type { CorreoConfiguracion } from './correoConfiguracion';

/** Remitente de todos los avisos que manda la web. */
export const NOMBRE_REMITENTE = 'Escalania Web';

/** La conexión con Gmail (o Google Workspace) que usan todos los formularios del sitio. */
export function crearTransporteGmail({ usuario, passwordDeAplicacion }: CorreoConfiguracion): Transporter {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: { user: usuario, pass: passwordDeAplicacion },
    });
}
