import { Box, Typography } from '@mui/material';
import { tamanos } from '@/ui/tema/tamanos';
import { rebote } from '@/ui/tema/movimiento';
import { NumeroAnimado } from '@/ui/componentes/NumeroAnimado';
import type { CifraReels } from './cifras.data';

/**
 * Una cifra del mosaico: tarjeta negra de media altura, con el ícono blanco
 * en círculo rosa, el número y qué significa. El ícono rebota al pasar el
 * mouse.
 */
export function TarjetaCifra({ Icono, numero, prefijo, sufijo, descripcion }: Omit<CifraReels, 'id'>) {
    return (
        <Box
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                p: 3,
                borderRadius: tamanos.radios.tarjeta,
                bgcolor: 'escalania.fondoOscuro',
                color: 'escalania.textoSobreOscuro',
                '@media (hover: hover)': { '&:hover .icono-cifra': rebote },
            }}
        >
            <Box
                aria-hidden="true"
                sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: 'escalania.acentoRosa',
                }}
            >
                <Icono className="icono-cifra" sx={{ fontSize: 24 }} />
            </Box>
            <Box>
                <Typography variant="cifra">
                    <NumeroAnimado numero={numero} prefijo={prefijo} sufijo={sufijo} />
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5 }}>
                    {descripcion}
                </Typography>
            </Box>
        </Box>
    );
}
