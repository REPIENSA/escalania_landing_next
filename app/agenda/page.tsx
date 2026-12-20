import type { Metadata } from 'next';
import { Box } from '@mui/material';
import { esInteres } from '@/domain/agenda/value-objects/Interes';
import { DIAS_OFRECIDOS } from '@/domain/agenda/value-objects/HorarioTentativo';
import { hoyEnPeru, proximosDiasHabiles } from '@/domain/agenda/services/calendario';
import { TopHeader } from '@/ui/componentes/TopHeader/TopHeader';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Conversacion } from './secciones/conversacion/Conversacion';

export const metadata: Metadata = {
    title: 'Agenda una demo | Escalania',
    description:
        'Cuéntanos qué necesita tu negocio y propón dos días para conversar con el equipo de Escalania.',
};

interface PropsAgendaPage {
    /** `?mensaje=reels` abre la conversación con ese mensaje ya elegido. */
    searchParams: Promise<{ mensaje?: string | string[] }>;
}

/**
 * Agenda una demo: en lugar de un formulario, una conversación. La persona
 * elige el mensaje que nos escribiría, lo completa y propone cuándo
 * reunirse. Los días se calculan aquí, en cada visita, para que el servidor
 * y el navegador muestren los mismos.
 */
export default async function AgendaPage({ searchParams }: PropsAgendaPage) {
    const { mensaje } = await searchParams;

    return (
        <Box component="main">
            <EventoMetaPixel evento="ViewContent" />
            <TopHeader />
            <Conversacion
                interesInicial={esInteres(mensaje) ? mensaje : null}
                diasDisponibles={proximosDiasHabiles(hoyEnPeru(), DIAS_OFRECIDOS)}
            />
        </Box>
    );
}
