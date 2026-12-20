import { Box } from '@mui/material';
import { TopHeader } from '@/ui/componentes/TopHeader/TopHeader';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Portada } from './secciones/portada/Portada';
import { Equipo } from './secciones/equipo/Equipo';
import { UnDia } from './secciones/unDia/UnDia';
import { Reglas } from './secciones/reglas/Reglas';
import { Planes } from './secciones/planes/Planes';
import { Cierre } from './secciones/cierre/Cierre';

export const metadata = {
    title: 'Fábrica de Reels | Escalania: reels diarios con tu voz, sin grabarte',
    description:
        'Una oficina de agentes de IA escribe, produce y publica reels todos los días en tu Instagram y tu TikTok, con tu voz y tu marca. Tú solo revisas, si quieres.',
};

/**
 * Fábrica de Reels: la página del servicio. Se comparte suelta, así que
 * empieza explicando qué es a quien no conoce Escalania. La portada va en
 * verde, con la cinta de cifras y reels en video; desde ahí alterna negro y
 * blanco: quién lo hace, cómo es un día, las reglas que pone el cliente (y
 * para quién sirve), cuánto cuesta y el cierre. Un solo botón: la demo.
 */
export default function ReelsPage() {
    return (
        <Box component="main">
            <EventoMetaPixel evento="ViewContent" />
            <TopHeader />
            <Portada />
            <Equipo />
            <UnDia />
            <Reglas />
            <Planes />
            <Cierre />
        </Box>
    );
}
