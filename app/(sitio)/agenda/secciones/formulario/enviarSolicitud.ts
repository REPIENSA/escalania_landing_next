import type { SolicitarReunionEntradaDto } from '@/application/agenda/dtos/SolicitarReunionEntradaDto';
import type { SolicitarReunionSalidaDto } from '@/application/agenda/dtos/SolicitarReunionSalidaDto';
import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import { obtenerPaisPorIso } from '@/ui/componentes/formularioContacto/codigosPaisLatam.data';
import { FORMULARIO } from './formulario.data';

export interface DatosAgenda {
    nombreApellidos: string;
    correo: string;
    /** ISO del país del celular, por ejemplo "PE". */
    codigoPais: string;
    /** Número nacional, solo dígitos. */
    whatsapp: string;
    empresa: string;
}

function aEntrada(datos: DatosAgenda, interes: IdInteres): SolicitarReunionEntradaDto {
    return {
        nombreApellidos: datos.nombreApellidos,
        correo: datos.correo,
        whatsapp: `${obtenerPaisPorIso(datos.codigoPais).codigo} ${datos.whatsapp}`,
        empresa: datos.empresa,
        interes,
    };
}

/** Envía los datos. Devuelve el mensaje de error, o un texto vacío si llegó bien. */
export async function enviarSolicitud(datos: DatosAgenda, interes: IdInteres): Promise<string> {
    try {
        const respuesta = await fetch('/api/agenda', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(aEntrada(datos, interes)),
        });
        if (respuesta.ok) return '';

        const { mensaje }: SolicitarReunionSalidaDto = await respuesta.json();
        return mensaje || FORMULARIO.errorDeRed;
    } catch {
        return FORMULARIO.errorDeRed;
    }
}
