import { Box, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import SouthRoundedIcon from '@mui/icons-material/SouthRounded';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { CIFRAS, CIFRAS_TITULO } from './cifras.data';
import { NumeroAnimado } from '@/ui/componentes/NumeroAnimado';
import { animacionRecorrido, rebote } from '@/ui/tema/movimiento';

/** Diámetro del círculo de cada ícono. La flecha pasa por su centro. */
const CIRCULO = 72;
const GROSOR_FLECHA = 2;

/**
 * Las cuatro cifras como un recorrido. Una flecha las une de
 * izquierda a derecha (de arriba abajo en móvil): empiezas, funciona, te
 * libera tiempo y otros ya lo comprobaron. Un punto rosa la recorre sin
 * parar, y cada ícono rebota al pasar el mouse.
 */
export function Cifras() {
    return (
        <Seccion tono="claro" ariaLabel="Tu negocio, sin pausa">
            <EncabezadoSeccion titulo={CIFRAS_TITULO} tono="claro" />

            <Box
                component="ol"
                sx={{
                    position: 'relative',
                    listStyle: 'none',
                    m: 0,
                    p: 0,
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: 'repeat(4, 1fr)' },
                    gap: { xs: 6, lg: 4 },
                }}
            >
                {/* La flecha del recorrido. */}
                <Box
                    aria-hidden="true"
                    sx={{
                        position: 'absolute',
                        bgcolor: 'escalania.textoSobreClaro',
                        top: { xs: CIRCULO / 2, lg: CIRCULO / 2 - GROSOR_FLECHA / 2 },
                        left: { xs: CIRCULO / 2 - GROSOR_FLECHA / 2, lg: CIRCULO / 2 },
                        right: { xs: 'auto', lg: 12 },
                        bottom: { xs: 0, lg: 'auto' },
                        width: { xs: GROSOR_FLECHA, lg: 'auto' },
                        height: { xs: 'auto', lg: GROSOR_FLECHA },
                    }}
                >
                    {/* El punto que recorre la flecha. */}
                    <Box
                        sx={{
                            position: 'absolute',
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            bgcolor: 'escalania.acentoRosa',
                            top: { xs: 0, lg: '50%' },
                            left: { xs: '50%', lg: 0 },
                            transform: 'translate(-50%, -50%)',
                            ...animacionRecorrido('y', 5),
                            '@media (min-width: 1200px)': animacionRecorrido('x', 5),
                        }}
                    />
                    <Box
                        sx={{
                            position: 'absolute',
                            display: 'flex',
                            color: 'escalania.textoSobreClaro',
                            right: { lg: -12 },
                            top: { lg: -11 },
                            bottom: { xs: -10, lg: 'auto' },
                            left: { xs: -11, lg: 'auto' },
                        }}
                    >
                        <EastRoundedIcon sx={{ display: { xs: 'none', lg: 'block' } }} />
                        <SouthRoundedIcon sx={{ display: { xs: 'block', lg: 'none' } }} />
                    </Box>
                </Box>

                {CIFRAS.map(({ id, Icono, numero, prefijo, sufijo, descripcion }) => (
                    <Box
                        component="li"
                        key={id}
                        sx={{
                            position: 'relative',
                            display: { xs: 'grid', lg: 'block' },
                            gridTemplateColumns: { xs: `${CIRCULO}px 1fr` },
                            columnGap: 3,
                            '@media (hover: hover)': { '&:hover .icono-cifra': rebote },
                        }}
                    >
                        <Box
                            aria-hidden="true"
                            sx={{
                                position: 'relative',
                                width: CIRCULO,
                                height: CIRCULO,
                                borderRadius: '50%',
                                display: 'grid',
                                placeItems: 'center',
                                bgcolor: 'escalania.acentoRosa',
                                color: 'escalania.textoSobreOscuro',
                            }}
                        >
                            <Icono className="icono-cifra" sx={{ fontSize: 36 }} />
                        </Box>

                        <Box sx={{ mt: { lg: 4 } }}>
                            <Typography variant="cifra">
                                <NumeroAnimado numero={numero} prefijo={prefijo} sufijo={sufijo} />
                            </Typography>
                            <Typography variant="body1" sx={{ mt: 1, maxWidth: 260 }}>
                                {descripcion}
                            </Typography>
                        </Box>
                    </Box>
                ))}
            </Box>
        </Seccion>
    );
}
