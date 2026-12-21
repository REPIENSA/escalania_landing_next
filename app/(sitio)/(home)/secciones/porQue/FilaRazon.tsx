import Image from 'next/image';
import { Box, Typography } from '@mui/material';
import { colorSecundario } from '@/ui/componentes/Seccion';
import { tamanos } from '@/ui/tema/tamanos';
import { zoomFoto } from '@/ui/tema/movimiento';
import type { RazonPorQue } from './porQue.data';

interface PropsFilaRazon extends Omit<RazonPorQue, 'id'> {
    /** Pone la imagen a la derecha, para alternar lados entre filas. */
    imagenDerecha: boolean;
}

/** Una razón: imagen a un lado y título con párrafo al otro. */
export function FilaRazon({ titulo, texto, imagen, imagenAlt, imagenDerecha }: PropsFilaRazon) {
    return (
        <Box
            component="article"
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                alignItems: 'center',
                gap: { xs: 4, md: 10 },
            }}
        >
            <Box
                sx={{
                    position: 'relative',
                    // 20 % más chica que su columna, pegada al borde de afuera.
                    width: { xs: '100%', md: '80%' },
                    justifySelf: { md: imagenDerecha ? 'end' : 'start' },
                    aspectRatio: '4 / 3',
                    borderRadius: tamanos.radios.tarjeta,
                    overflow: 'hidden',
                    ...zoomFoto,
                    order: { md: imagenDerecha ? 2 : 0 },
                }}
            >
                <Image src={imagen} alt={imagenAlt} fill sizes="(min-width: 900px) 470px, 100vw" quality={90} style={{ objectFit: 'cover' }} />
            </Box>
            <Box>
                <Typography variant="h3" sx={{ textWrap: 'balance' }}>
                    {titulo}
                </Typography>
                <Typography variant="body1" sx={{ mt: 2.5, color: colorSecundario('oscuro') }}>
                    {texto}
                </Typography>
            </Box>
        </Box>
    );
}
