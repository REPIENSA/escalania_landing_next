import type { SolicitudReunion } from '@/domain/agenda/entities/SolicitudReunion';
import { escaparHtml } from '@/infrastructure/shared/escaparHtml';

export interface ContenidoCorreo {
    asunto: string;
    texto: string;
    html: string;
}

/** Arma el aviso para el equipo: la empresa va en el asunto, para ordenar la bandeja de un vistazo. */
export function mapSolicitudReunionACorreo(solicitud: SolicitudReunion): ContenidoCorreo {
    const { contacto, empresa, interes } = solicitud;

    const filas: [etiqueta: string, valor: string][] = [
        ['Empresa', empresa.value],
        ['Nombre', contacto.nombreApellidos.value],
        ['WhatsApp', contacto.whatsapp.value],
        ['Correo', contacto.correo.value],
        ['Llegó desde', interes.nombre],
    ];

    const titulo = 'Alguien quiere reunirse con nosotros';
    const pendiente = 'Falta escribirle por WhatsApp para coordinar el día y la hora de la reunión.';

    return {
        asunto: `Reunión por coordinar (${empresa.value}): ${contacto.nombreApellidos.value}`,
        texto: [titulo, '', ...filas.map(([etiqueta, valor]) => `${etiqueta}: ${valor}`), '', pendiente].join('\n'),
        html: `
            <div style="font-family: Arial, Helvetica, sans-serif; color: #111827; line-height: 1.6;">
                <h2 style="margin-bottom: 16px;">${titulo}</h2>
                ${filas.map(([etiqueta, valor]) => `<p><strong>${etiqueta}:</strong> ${escaparHtml(valor)}</p>`).join('')}
                <p>${pendiente}</p>
            </div>
        `,
    };
}
