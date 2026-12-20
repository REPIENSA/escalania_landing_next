import { Box } from '@mui/material';
import { TopHeader } from '@/ui/componentes/TopHeader/TopHeader';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Portada } from './secciones/portada/Portada';
import { SeccionEquipo } from './secciones/equipos/SeccionEquipo';
import { EQUIPOS_DE_AGENTES } from './secciones/equipos/equipos.data';

export const metadata = {
    title: 'Nuestros agentes | Escalania: ocho expertos de IA para tu negocio',
    description:
        'Conoce a los ocho agentes de IA de Escalania: quién es cada uno, qué domina y qué deja hecho. Guion, edición, redes, ventas por correo y reseñas en Google.',
};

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
            <EventoMetaPixel evento="ViewContent" />
            <TopHeader />
            <Portada />
            {EQUIPOS_DE_AGENTES.map((equipo, indice) => (
                <SeccionEquipo key={equipo.id} {...equipo} tono={indice % 2 === 0 ? 'claro' : 'oscuro'} />
            ))}
        </Box>
    );
}
