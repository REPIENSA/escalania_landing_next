import type { SolicitarReunionEntradaDto } from '@/application/agenda/dtos/SolicitarReunionEntradaDto';
import type { SolicitarReunionSalidaDto } from '@/application/agenda/dtos/SolicitarReunionSalidaDto';
import { obtenerPaisPorIso } from '@/ui/componentes/formularioContacto/codigosPaisLatam.data';
import { MENSAJES, TEXTOS } from './conversacion.data';
import type { EstadoConversacion } from './useConversacion';

function aEntrada({ interes, detalle, dias, franjas, datos }: EstadoConversacion): SolicitarReunionEntradaDto {
    const ciudad = detalle.ciudad.trim();
    const pideUbicacion = interes !== null && MENSAJES[interes].pideUbicacion;

    return {
        nombreApellidos: datos.nombreApellidos,
        correo: datos.correo,
        whatsapp: `${obtenerPaisPorIso(datos.codigoPais).codigo} ${datos.whatsapp}`,
        interes: interes ?? '',
        detalle: detalle.texto,
        ubicacion: pideUbicacion && ciudad ? { pais: obtenerPaisPorIso(detalle.pais).nombre, ciudad } : null,
        dias,
        franjas,
    };
}

/** Envía la conversación. Devuelve el mensaje de error, o un texto vacío si llegó bien. */
export async function enviarSolicitud(estado: EstadoConversacion): Promise<string> {
    try {
        const respuesta = await fetch('/api/agenda', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(aEntrada(estado)),
        });
        if (respuesta.ok) return '';

        const { mensaje }: SolicitarReunionSalidaDto = await respuesta.json();
        return mensaje || TEXTOS.errorDeRed;
    } catch {
        return TEXTOS.errorDeRed;
    }
}
