import type { Metadata } from 'next';
import { Box } from '@mui/material';
import { DatosEstructurados } from '@/infrastructure/seo/datosEstructurados';
import { Portada } from './secciones/portada/Portada';
import { Cifras } from './secciones/cifras/Cifras';
import { Equipos } from './secciones/equipos/Equipos';
import { PorQue } from './secciones/porQue/PorQue';
import { Diagnostico } from './secciones/diagnostico/Diagnostico';
import { Cierre } from './secciones/cierre/Cierre';
import { DATOS_ESTRUCTURADOS_EQUIPOS } from './home.seo';

export const metadata: Metadata = {
    title: 'Escalania | Oficinas de agentes de IA para tu negocio',
    description:
        'Oficinas virtuales de agentes de IA que trabajan todos los días para tu negocio: reels, correos y reseñas, por una mensualidad fija.',
    alternates: { canonical: '/' },
};

/**
 * Página de inicio. Solo ordena las secciones: cada una alterna fondo negro
 * y blanco, empezando por la portada en negro.
 */
export default function HomePage() {
    return (
        <Box component="main">
            <DatosEstructurados datos={DATOS_ESTRUCTURADOS_EQUIPOS} />
            <Portada />
            <Cifras />
            <Diagnostico />
            <Equipos />
            <PorQue />
            <Cierre />
        </Box>
    );
}
