import { hoyEnPeru } from '@/domain/agenda/services/calendario';
import { crearSolicitudReunion } from '@/domain/agenda/services/CrearSolicitudReunion';
import type { SolicitarReunionEntradaDto } from '../dtos/SolicitarReunionEntradaDto';
import type { SolicitarReunionSalidaDto } from '../dtos/SolicitarReunionSalidaDto';
import type { NotificadorDeReunionesPort } from '../ports/NotificadorDeReunionesPort';

interface PropsSolicitarReunionUseCase {
    notificador: NotificadorDeReunionesPort;
}

export class SolicitarReunionUseCase {
    private readonly notificador: NotificadorDeReunionesPort;

    constructor(props: PropsSolicitarReunionUseCase) {
        this.notificador = props.notificador;
    }

    public async ejecutar(entrada: SolicitarReunionEntradaDto): Promise<SolicitarReunionSalidaDto> {
        const solicitud = crearSolicitudReunion(entrada, hoyEnPeru());

        await this.notificador.notificar(solicitud);

        return { ok: true, mensaje: 'Solicitud de reunión enviada correctamente.' };
    }
}
