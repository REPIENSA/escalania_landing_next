import type { SolicitudReunion } from '@/domain/agenda/entities/SolicitudReunion';

/** Avisa al equipo que alguien pidió una reunión, por el medio que sea. */
export interface NotificadorDeReunionesPort {
    notificar(solicitud: SolicitudReunion): Promise<void>;
}
