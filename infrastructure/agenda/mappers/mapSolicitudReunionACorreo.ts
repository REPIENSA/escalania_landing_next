import type { SolicitudReunion } from '@/domain/agenda/entities/SolicitudReunion';
import { escaparHtml } from '@/infrastructure/shared/escaparHtml';

export interface ContenidoCorreo {
    asunto: string;
    texto: string;
    html: string;
}

/** Arma el aviso para el equipo: la clasificación va en el asunto, para ordenar la bandeja de un vistazo. */
export function mapSolicitudReunionACorreo(solicitud: SolicitudReunion): ContenidoCorreo {
    const { contacto, interes, detalle, ubicacion } = solicitud;

    const filas: [etiqueta: string, valor: string][] = [
        ['Le interesa', interes.nombre],
        ['Lo que escribió', detalle.value],
        ...(ubicacion ? [['Ubicación', `${ubicacion.ciudad}, ${ubicacion.pais}`] as [string, string]] : []),
        ['Nombre', contacto.nombreApellidos.value],
        ['WhatsApp', contacto.whatsapp.value],
        ['Correo', contacto.correo.value],
    ];

    const titulo = 'Alguien quiere reunirse con nosotros';
    const pendiente = 'Falta escribirle para coordinar el día y la hora de la reunión.';

    return {
        asunto: `Reunión por coordinar (${interes.nombre}): ${contacto.nombreApellidos.value}`,
        texto: [titulo, '', ...filas.map(([etiqueta, valor]) => `${etiqueta}: ${valor}`), '', pendiente].join('\n'),
        html: `
            <div style="font-family: Arial, Helvetica, sans-serif; color: #111827; line-height: 1.6;">
                <h2 style="margin-bottom: 16px;">${titulo}</h2>
                ${filas
                    .map(
                        ([etiqueta, valor]) =>
                            `<p><strong>${etiqueta}:</strong> ${escaparHtml(valor).replace(/\n/g, '<br>')}</p>`
                    )
                    .join('')}
                <p>${pendiente}</p>
            </div>
        `,
    };
}
