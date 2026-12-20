import { Box, Typography } from '@mui/material';
import SouthRoundedIcon from '@mui/icons-material/SouthRounded';
import { colorSecundario } from '@/ui/componentes/Seccion';
import { animacionRecorrido, rebote } from '@/ui/tema/movimiento';
import { HITOS } from './historia.data';

/** Diámetro del círculo de cada hito. La línea pasa por su centro. */
const CIRCULO = 56;
const GROSOR = 2;

/**
 * Los hitos de la historia sobre una línea vertical que sigue después del
 * último y termina en flecha, porque la historia continúa. Un punto rosa la
 * recorre de arriba abajo sin parar, y el ícono de cada hito rebota al pasar el mouse.
 */
export function LineaHitos() {
    return (
        <Box component="ol" sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0, display: 'grid', gap: { xs: 6, md: 8 } }}>
            <Box
                aria-hidden="true"
                sx={{
                    position: 'absolute',
                    top: CIRCULO / 2,
                    // Sigue más allá del último hito y termina en punta: la historia continúa.
                    bottom: -56,
                    left: CIRCULO / 2 - GROSOR / 2,
                    width: GROSOR,
                    bgcolor: 'escalania.textoSobreOscuro',
                }}
            >
                <SouthRoundedIcon sx={{ position: 'absolute', bottom: -10, left: -11, color: 'escalania.textoSobreOscuro' }} />
                <Box
                    sx={{
                        position: 'absolute',
                        left: '50%',
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        bgcolor: 'escalania.acentoRosa',
                        transform: 'translate(-50%, -50%)',
                        ...animacionRecorrido('y', 6),
                    }}
                />
            </Box>

            {HITOS.map(({ id, Icono, titulo, texto }) => (
                <Box
                    component="li"
                    key={id}
                    sx={{
                        position: 'relative',
                        display: 'grid',
                        gridTemplateColumns: `${CIRCULO}px 1fr`,
                        columnGap: { xs: 3, md: 4 },
                        '@media (hover: hover)': { '&:hover .icono-hito': rebote },
                    }}
                >
                    <Box
                        aria-hidden="true"
                        sx={{
                            width: CIRCULO,
                            height: CIRCULO,
                            borderRadius: '50%',
                            display: 'grid',
                            placeItems: 'center',
                            bgcolor: 'escalania.acentoRosa',
                            color: 'escalania.textoSobreOscuro',
                        }}
                    >
                        <Icono className="icono-hito" sx={{ fontSize: 28 }} />
                    </Box>
                    <Box sx={{ pt: 1 }}>
                        <Typography variant="h3" sx={{ textWrap: 'balance' }}>
                            {titulo}
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 1.5, color: colorSecundario('oscuro') }}>
                            {texto}
                        </Typography>
                    </Box>
                </Box>
            ))}
        </Box>
    );
}
