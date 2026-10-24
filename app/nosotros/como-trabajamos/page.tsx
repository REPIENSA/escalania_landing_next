
import { Box } from '@mui/material';

export const metadata = {
    title: 'Cómo trabajamos: tu agente de IA paso a paso | Escalania',
    description: 'Los 5 pasos para tener tu agente de IA trabajando: conversamos, lo configuramos, lo pruebas y empieza a atender. Configuración incluida.',
};

import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import Header from './components/Header';
import { TopHeader } from '@/ui/componentes/TopHeader/TopHeader';


export default async function HomePage() {


    return (
        <Box>
            {/* Marca la visita a la landing como evento propio (PageView se dispara en todas las páginas). */}
            <EventoMetaPixel evento="ViewContent" />
            <TopHeader/>
            <Header/>

        </Box>
    );
}
