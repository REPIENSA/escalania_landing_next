
import { Box } from '@mui/material';

export const metadata = {
    title: 'Escalania | Nuestra historia: 15 años de software, hoy IA',
	description:'Más de 15 años construyendo software a la medida. Hoy diseñamos y entrenamos agentes de IA que conocen tu negocio y atienden a tus clientes.',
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
