import { Box } from '@mui/material';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Portada } from './secciones/portada/Portada';
import { Equipo } from './secciones/equipo/Equipo';
import { UnDia } from './secciones/unDia/UnDia';
import { Planes } from './secciones/planes/Planes';
import { Cierre } from './secciones/cierre/Cierre';
import { DatosEstructurados } from '@/infrastructure/seo/datosEstructurados';
import { DATOS_ESTRUCTURADOS_CAZA_CLIENTES, METADATOS_CAZA_CLIENTES } from './cazaClientes.seo';

export const metadata = METADATOS_CAZA_CLIENTES;

/**
 * Caza Clientes: la hermana de Fábrica de Reels, con la misma forma.
 * Portada en rosa (Reels va en verde) y, en blanco, la conversación con
 * Andrea en el lugar de la cinta de Reels. Desde ahí alterna negro y blanco:
 * quién lo hace, cómo es un día, cuánto cuesta y el cierre. Un solo botón en toda la página: la demo.
 */
export default function CazaClientesPage() {
    return (
        <Box component="main">
            <DatosEstructurados datos={DATOS_ESTRUCTURADOS_CAZA_CLIENTES} />
            <EventoMetaPixel evento="ViewContent" />
            <Portada />
            <Equipo />
            <UnDia />
            <Planes />
            <Cierre />
        </Box>
    );
}
