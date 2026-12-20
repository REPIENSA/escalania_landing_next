import { Box, Button, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import SouthRoundedIcon from '@mui/icons-material/SouthRounded';
import { Seccion, colorSecundario } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { ACCION_DIAGNOSTICO } from '@/ui/componentes/acciones.data';
import { animacionRecorrido, rebote } from '@/ui/tema/movimiento';
import { COMO_TRABAJAMOS, PASOS } from './comoTrabajamos.data';

/** Diámetro del círculo de cada paso. La línea pasa por su centro. */
const CIRCULO = 56;
const GROSOR = 2;

/**
 * Cómo trabajamos: cinco pasos en fila (en columna en móvil) unidos por una
 * línea que pasa el último paso y termina en flecha, porque la oficina sigue.
 * Un punto rosa la recorre (el punto que se mueve es rosa en todo el sitio).
 * Al final, el botón del diagnóstico, que es el primer paso.
 */
export function ComoTrabajamos() {
    return (
        <Seccion tono="claro" id="como-trabajamos">
            <EncabezadoSeccion tono="claro" titulo={COMO_TRABAJAMOS.titulo} texto={COMO_TRABAJAMOS.texto} />

            <Box
                component="ol"
                sx={{
                    position: 'relative',
                    listStyle: 'none',
                    m: 0,
                    p: 0,
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: `repeat(${PASOS.length}, 1fr)` },
                    gap: { xs: 5, lg: 4 },
                }}
            >
                <Box
                    aria-hidden="true"
                    sx={{
                        position: 'absolute',
                        bgcolor: 'escalania.textoSobreClaro',
                        top: { xs: CIRCULO / 2, lg: CIRCULO / 2 - GROSOR / 2 },
                        left: { xs: CIRCULO / 2 - GROSOR / 2, lg: CIRCULO / 2 },
                        // Pasa el último paso y termina en punta: tu oficina sigue trabajando.
                        right: { xs: 'auto', lg: 12 },
                        bottom: { xs: -24, lg: 'auto' },
                        width: { xs: GROSOR, lg: 'auto' },
                        height: { xs: 'auto', lg: GROSOR },
                    }}
                >
                    <Box
                        sx={{
                            position: 'absolute',
                            width: 16,
                            height: 16,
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

                {PASOS.map(({ id, titulo, texto }, indice) => (
                    <Box
                        component="li"
                        key={id}
                        sx={{
                            position: 'relative',
                            display: { xs: 'grid', lg: 'block' },
                            gridTemplateColumns: { xs: `${CIRCULO}px 1fr` },
                            columnGap: 3,
                            '@media (hover: hover)': { '&:hover .numero-paso': rebote },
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
                            <Typography className="numero-paso" variant="h4" component="span" sx={{ fontWeight: 900 }}>
                                {indice + 1}
                            </Typography>
                        </Box>
                        <Box sx={{ mt: { lg: 3 }, pt: { xs: 1.5, lg: 0 } }}>
                            <Typography variant="h4" component="h3">
                                {titulo}
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 1, color: colorSecundario('claro') }}>
                                {texto}
                            </Typography>
                        </Box>
                    </Box>
                ))}
            </Box>

            <Button href={ACCION_DIAGNOSTICO.href} size="large" sx={{ mt: { xs: 6, md: 8 } }}>
                {ACCION_DIAGNOSTICO.etiqueta}
            </Button>
        </Seccion>
    );
}
