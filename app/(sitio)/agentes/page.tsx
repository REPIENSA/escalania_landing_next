import { Box } from '@mui/material';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Portada } from './secciones/portada/Portada';
import { SeccionEquipo } from './secciones/equipos/SeccionEquipo';
import { EQUIPOS_DE_AGENTES } from './secciones/equipos/equipos.data';
import { DatosEstructurados } from '@/infrastructure/seo/datosEstructurados';
import { DATOS_ESTRUCTURADOS_AGENTES, METADATOS_AGENTES } from './agentes.seo';

export const metadata = METADATOS_AGENTES;

/**
 * Nuestros agentes: responde a quien ya no pregunta por un servicio, sino
 * qué tan buenos son los agentes. La portada en negro dice cuántos son y qué
 * son; debajo, un bloque por equipo, alternando blanco y negro,
 * con un agente por fila. No hay precios: la única acción es ir a conocer
 * el equipo.
 */
export default function AgentesPage() {
    return (
        <Box component="main">
            <DatosEstructurados datos={DATOS_ESTRUCTURADOS_AGENTES} />
            <EventoMetaPixel evento="ViewContent" />
            <Portada />
            {EQUIPOS_DE_AGENTES.map((equipo, indice) => (
                <SeccionEquipo key={equipo.id} {...equipo} tono={indice % 2 === 0 ? 'claro' : 'oscuro'} />
            ))}
        </Box>
    );
}
