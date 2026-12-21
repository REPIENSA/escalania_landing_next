import type { Metadata } from 'next';
import Link from 'next/link';
import { Box, Button, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { TopHeader } from '@/ui/componentes/TopHeader/TopHeader';
import { PiePagina } from '@/ui/componentes/PiePagina/PiePagina';
import { EQUIPOS_BASE } from '@/ui/componentes/equipos/equipos';

/*
 * Página para las direcciones que no existen. Next ya la marca con noindex y
 * responde 404; aquí solo se le da el mismo marco que al resto del sitio y
 * caminos de vuelta, para que ni la persona ni Google se queden sin salida.
 */

export const metadata: Metadata = {
    title: 'Página no encontrada | Escalania',
};

const EQUIPOS = Object.values(EQUIPOS_BASE);

export default function NoEncontrada() {
    return (
        <>
            <TopHeader />
            <Box component="main">
                <Seccion tono="oscuro" sx={{ py: { xs: 14, md: 22 } }}>
                    <Typography variant="h1" sx={{ textWrap: 'balance' }}>
                        Esta página no existe.
                    </Typography>
                    <Typography variant="h4" component="p" sx={{ mt: 3, fontWeight: 400, maxWidth: 640 }}>
                        Puede que el enlace esté mal escrito o que la página se haya movido. Desde el inicio llegas a todo el sitio.
                    </Typography>
                    <Box sx={{ mt: 5 }}>
                        <Button href="/" color="secondary" size="large">
                            Ir al inicio
                        </Button>
                    </Box>
                    <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 6, display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                        {EQUIPOS.map((equipo) => (
                            <li key={equipo.id}>
                                <Link href={equipo.href} style={{ color: 'inherit' }}>
                                    {equipo.nombre}
                                </Link>
                            </li>
                        ))}
                    </Box>
                </Seccion>
            </Box>
            <PiePagina />
        </>
    );
}
