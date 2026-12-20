import { Box } from '@mui/material';
import { TopHeader } from '@/ui/componentes/TopHeader/TopHeader';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Portada } from './secciones/portada/Portada';
import { Equipo } from './secciones/equipo/Equipo';
import { UnDia } from './secciones/unDia/UnDia';
import { Planes } from './secciones/planes/Planes';
import { Cierre } from './secciones/cierre/Cierre';

export const metadata = {
    title: '5 Estrellas | Escalania: más reseñas en Google para tu restaurante',
    description:
        'Conseguimos más reseñas para tu restaurante en Google, respondemos todas en menos de 30 minutos y avisamos a tu gerente por WhatsApp apenas entra una mala.',
};

/**
 * 5 Estrellas: el equipo de reputación, con la misma forma que Fábrica de
 * Reels y Caza Clientes. Portada en verde, el color que lleva en el
 * home, y debajo, en blanco, una reseña mala atendida de principio a fin.
 * Desde ahí alterna negro y blanco: quién lo hace, cómo es un día, cuánto
 * cuesta y el cierre. Un solo botón en toda la página: la demo.
 */
export default function RestaurantesPage() {
    return (
        <Box component="main">
            <EventoMetaPixel evento="ViewContent" />
            <TopHeader />
            <Portada />
            <Equipo />
            <UnDia />
            <Planes />
            <Cierre />
        </Box>
    );
}
