import { Box } from '@mui/material';
import { esInteres, INTERES_POR_DEFECTO } from '@/domain/agenda/value-objects/Interes';
import { DatosEstructurados } from '@/infrastructure/seo/datosEstructurados';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { DATOS_ESTRUCTURADOS_AGENDA, METADATOS_AGENDA } from './agenda.seo';
import { Agenda } from './secciones/formulario/Agenda';

export const metadata = METADATOS_AGENDA;

interface PropsAgendaPage {
    /** `?mensaje=reels` dice desde qué equipo llegó. Solo clasifica el pedido; no cambia lo que ve la persona. */
    searchParams: Promise<{ mensaje?: string | string[] }>;
}

/**
 * Agenda una demo: la invitación a la izquierda y un formulario de cuatro
 * campos a la derecha. El día y la hora se coordinan después, por WhatsApp.
 */
export default async function AgendaPage({ searchParams }: PropsAgendaPage) {
    const { mensaje } = await searchParams;

    return (
        <Box component="main">
            <DatosEstructurados datos={DATOS_ESTRUCTURADOS_AGENDA} />
            <EventoMetaPixel evento="ViewContent" />
            <Agenda interes={esInteres(mensaje) ? mensaje : INTERES_POR_DEFECTO} />
        </Box>
    );
}
