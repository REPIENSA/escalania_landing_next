import { NextRequest, NextResponse } from 'next/server';
import type { SolicitarReunionEntradaDto } from '@/application/agenda/dtos/SolicitarReunionEntradaDto';
import { SolicitarReunionUseCase } from '@/application/agenda/usecases/SolicitarReunionUseCase';
import { ErrorDeDominio } from '@/domain/shared/errors/ErrorDeDominio';
import { GmailNotificadorDeReuniones } from '@/infrastructure/agenda/services/GmailNotificadorDeReuniones';
import { obtenerCorreoConfiguracion } from '@/infrastructure/contacto/configuracion/correoConfiguracion';

const MENSAJE_ERROR_INESPERADO =
    'No pudimos enviar tu mensaje en este momento. Vuelve a intentarlo en unos minutos.';

const responderError = (mensaje: string, status: number) =>
    NextResponse.json({ ok: false, mensaje }, { status });

const esObjeto = (valor: unknown): valor is Record<string, unknown> =>
    typeof valor === 'object' && valor !== null && !Array.isArray(valor);

/** Da forma a lo que llega del navegador. Si los valores sirven o no, lo decide el dominio. */
function leerEntrada(body: Record<string, unknown>): SolicitarReunionEntradaDto {
    const texto = (valor: unknown) => (typeof valor === 'string' ? valor : '');
    const lista = (valor: unknown) => (Array.isArray(valor) ? valor : []);

    return {
        nombreApellidos: texto(body.nombreApellidos),
        correo: texto(body.correo),
        whatsapp: texto(body.whatsapp),
        interes: texto(body.interes),
        detalle: texto(body.detalle),
        ubicacion: esObjeto(body.ubicacion)
            ? { pais: texto(body.ubicacion.pais), ciudad: texto(body.ubicacion.ciudad) }
            : null,
        dias: lista(body.dias).map(String),
        franjas: lista(body.franjas).map(Number),
    };
}

export async function POST(request: NextRequest) {
    const body: unknown = await request.json().catch(() => null);

    if (!esObjeto(body)) {
        return responderError('La solicitud no tiene un formato válido.', 400);
    }

    try {
        const useCase = new SolicitarReunionUseCase({
            notificador: new GmailNotificadorDeReuniones(obtenerCorreoConfiguracion()),
        });

        return NextResponse.json(await useCase.ejecutar(leerEntrada(body)));
    } catch (error) {
        // Datos que el visitante puede corregir: le devolvemos el motivo real.
        if (error instanceof ErrorDeDominio) return responderError(error.message, 400);

        // Fallo nuestro: al log, nunca al visitante.
        console.error('[api/agenda] Error inesperado al pedir la reunión:', error);
        return responderError(MENSAJE_ERROR_INESPERADO, 500);
    }
}
