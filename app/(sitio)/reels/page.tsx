import { Box } from '@mui/material';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Portada } from './secciones/portada/Portada';
import { Equipo } from './secciones/equipo/Equipo';
import { UnDia } from './secciones/unDia/UnDia';
import { Reglas } from './secciones/reglas/Reglas';
import { Planes } from './secciones/planes/Planes';
import { Cierre } from './secciones/cierre/Cierre';
import { DatosEstructurados } from '@/infrastructure/seo/datosEstructurados';
import { DATOS_ESTRUCTURADOS_REELS, METADATOS_REELS } from './reels.seo';

export const metadata = METADATOS_REELS;

/**
 * Fábrica de Reels: la página del servicio. Se comparte suelta, así que
 * empieza explicando qué es a quien no conoce Escalania. La portada va en
 * verde y debajo, en blanco, la cinta de reels en video y cifras. Desde ahí
 * alterna negro y blanco: el equipo de agentes, un día con la oficina, las
 * reglas que pone el cliente, los planes y el cierre. Un solo botón: la demo.
 */
export default function ReelsPage() {
    return (
        <Box component="main">
            <DatosEstructurados datos={DATOS_ESTRUCTURADOS_REELS} />
            <EventoMetaPixel evento="ViewContent" />
            <Portada />
            <Equipo />
            <UnDia />
            <Reglas />
            <Planes />
            <Cierre />
        </Box>
    );
}
