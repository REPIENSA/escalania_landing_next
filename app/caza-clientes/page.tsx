import { Box } from '@mui/material';
import { TopHeader } from '@/ui/componentes/TopHeader/TopHeader';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Portada } from './secciones/portada/Portada';
import { Equipo } from './secciones/equipo/Equipo';
import { UnDia } from './secciones/unDia/UnDia';
import { Planes } from './secciones/planes/Planes';
import { Cierre } from './secciones/cierre/Cierre';

export const metadata = {
    title: 'Caza Clientes | Escalania: correos que abren conversaciones de venta',
    description:
        'Investigamos a las empresas que quieres como cliente: sitio web, Instagram, TikTok, Facebook, LinkedIn y reseñas. Luego les escribimos un correo personal desde tu casilla.',
};

/**
 * Caza Clientes: la hermana de Fábrica de Reels, con la misma forma.
 * Portada en rosa (Reels va en verde) y, en blanco, la conversación con
 * Andrea en el lugar de la cinta de Reels. Desde ahí alterna negro y blanco:
 * quién lo hace, cómo es un día, cuánto cuesta y el cierre. Un solo botón en toda la página: la demo.
 */
export default function CazaClientesPage() {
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
