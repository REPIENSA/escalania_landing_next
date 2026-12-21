import { Box } from '@mui/material';
import { esInteres } from '@/domain/agenda/value-objects/Interes';
import { DatosEstructurados } from '@/infrastructure/seo/datosEstructurados';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { DATOS_ESTRUCTURADOS_AGENDA, METADATOS_AGENDA } from './agenda.seo';
import { Conversacion } from './secciones/conversacion/Conversacion';

export const metadata = METADATOS_AGENDA;

interface PropsAgendaPage {
    /** `?mensaje=reels` abre la conversación con ese mensaje ya elegido. */
    searchParams: Promise<{ mensaje?: string | string[] }>;
}

/**
 * Agenda una demo: en lugar de un formulario, una conversación en 3 pasos.
 * La persona elige el mensaje que nos escribiría, lo completa y deja sus
 * datos. El día y la hora de la reunión se coordinan después, por WhatsApp.
 */
export default async function AgendaPage({ searchParams }: PropsAgendaPage) {
    const { mensaje } = await searchParams;

    return (
        <Box component="main">
            <DatosEstructurados datos={DATOS_ESTRUCTURADOS_AGENDA} />
            <EventoMetaPixel evento="ViewContent" />
            <Conversacion interesInicial={esInteres(mensaje) ? mensaje : null} />
        </Box>
    );
}
