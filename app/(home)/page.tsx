import { Box } from '@mui/material';
import { TopHeader } from '@/ui/componentes/TopHeader/TopHeader';
import { Portada } from './secciones/portada/Portada';
import { Cifras } from './secciones/cifras/Cifras';
import { Equipos } from './secciones/equipos/Equipos';
import { PorQue } from './secciones/porQue/PorQue';
import { Diagnostico } from './secciones/diagnostico/Diagnostico';
import { Cierre } from './secciones/cierre/Cierre';

export const metadata = {
    title: 'Escalania | Oficinas de agentes de IA para tu negocio',
    description:
        'Oficinas virtuales de agentes de IA que trabajan todos los días para tu negocio: reels, correos y reseñas, por una mensualidad fija.',
};

/**
 * Página de inicio. Solo ordena las secciones: cada una alterna fondo negro
 * y blanco, empezando por la portada en negro.
 */
export default function HomePage() {
    return (
        <Box component="main">
            <TopHeader />
            <Portada />
            <Cifras />
            <Diagnostico />
            <Equipos />
            <PorQue />
            <Cierre />
        </Box>
    );
}
