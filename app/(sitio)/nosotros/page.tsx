import { Box } from '@mui/material';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Portada } from './secciones/portada/Portada';
import { Trayectoria } from './secciones/trayectoria/Trayectoria';
import { Historia } from './secciones/historia/Historia';
import { ComoTrabajamos } from './secciones/comoTrabajamos/ComoTrabajamos';
import { Cierre } from './secciones/cierre/Cierre';
import { DatosEstructurados } from '@/infrastructure/seo/datosEstructurados';
import { DATOS_ESTRUCTURADOS_NOSOTROS, METADATOS_NOSOTROS } from './nosotros.seo';

export const metadata = METADATOS_NOSOTROS;

/**
 * Nosotros, en una sola página. La leen sobre todo quienes nos conocieron
 * por un correo o por Instagram y todavía dudan: cada sección responde una
 * parte de "¿quiénes son y por qué confiar?". Alterna negro y blanco.
 */
export default function NosotrosPage() {
    return (
        <Box component="main">
            <DatosEstructurados datos={DATOS_ESTRUCTURADOS_NOSOTROS} />
            <EventoMetaPixel evento="ViewContent" />
            <Portada />
            <Trayectoria />
            <Historia />
            <ComoTrabajamos />
            <Cierre />
        </Box>
    );
}
