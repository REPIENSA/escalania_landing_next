import { Box } from '@mui/material';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Portada } from './secciones/portada/Portada';
import { Equipo } from './secciones/equipo/Equipo';
import { UnDia } from './secciones/unDia/UnDia';
import { Planes } from './secciones/planes/Planes';
import { Cierre } from './secciones/cierre/Cierre';
import { DatosEstructurados } from '@/infrastructure/seo/datosEstructurados';
import { DATOS_ESTRUCTURADOS_ESTRELLAS, METADATOS_ESTRELLAS } from './restaurantes.seo';

export const metadata = METADATOS_ESTRELLAS;

/**
 * 5 Estrellas: el equipo de reputación, con la misma forma que Fábrica de
 * Reels y Caza Clientes. Portada en verde, el color que lleva en el
 * home, y debajo, en blanco, el ejemplo de la cevichería: una reseña buena
 * respondida y una mala avisada al gerente.
 * Desde ahí alterna negro y blanco: quién lo hace, cómo es un día, cuánto
 * cuesta y el cierre. Un solo botón en toda la página: la demo.
 */
export default function RestaurantesPage() {
    return (
        <Box component="main">
            <DatosEstructurados datos={DATOS_ESTRUCTURADOS_ESTRELLAS} />
            <EventoMetaPixel evento="ViewContent" />
            <Portada />
            <Equipo />
            <UnDia />
            <Planes />
            <Cierre />
        </Box>
    );
}
