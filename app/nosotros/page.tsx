import { Box } from '@mui/material';
import { TopHeader } from '@/ui/componentes/TopHeader/TopHeader';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { Portada } from './secciones/portada/Portada';
import { Trayectoria } from './secciones/trayectoria/Trayectoria';
import { Historia } from './secciones/historia/Historia';
import { ComoTrabajamos } from './secciones/comoTrabajamos/ComoTrabajamos';
import { Cierre } from './secciones/cierre/Cierre';

export const metadata = {
    title: 'Nosotros | Escalania: 15 años de software peruano, hoy agentes de IA',
    description:
        'Somos una empresa peruana con más de 15 años desarrollando software a la medida. Hoy construimos oficinas virtuales de agentes de IA para tu negocio.',
};

/**
 * Nosotros, en una sola página. La leen sobre todo quienes nos conocieron
 * por un correo o por Instagram y todavía dudan: cada sección responde una
 * parte de "¿quiénes son y por qué confiar?". Alterna negro y blanco.
 *
 * Las rutas viejas (/nosotros/nuestra-historia, /equipo, /como-trabajamos)
 * redirigen aquí, desde next.config.ts.
 */
export default function NosotrosPage() {
    return (
        <Box component="main">
            <EventoMetaPixel evento="ViewContent" />
            <TopHeader />
            <Portada />
            <Trayectoria />
            <Historia />
            <ComoTrabajamos />
            <Cierre />
        </Box>
    );
}
