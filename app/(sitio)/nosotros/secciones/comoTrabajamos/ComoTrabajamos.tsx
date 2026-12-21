import { Box, Typography } from '@mui/material';
import { FlechaViva } from '@/ui/componentes/FlechaViva';
import { coloresEstacion } from '@/ui/componentes/coloresFlecha';
import { Seccion, colorSecundario } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { rebote } from '@/ui/tema/movimiento';
import { COMO_TRABAJAMOS, PASOS } from './comoTrabajamos.data';

/** Diámetro del círculo de cada paso. La línea pasa por su centro. */
const CIRCULO = 56;
const GROSOR = 2;

/**
 * Cómo trabajamos: cinco pasos en fila (en columna en móvil) unidos por una
 * línea que pasa el último paso y termina en flecha, porque la oficina sigue.
 * Un bocado negro la recorre por dentro y cada círculo da un saltito a su paso.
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
                <FlechaViva
                    horizontalDesde="lg"
                    fondo="claro"
                    duracionS={5}
                    estaciones=".circulo-paso"
                    sx={{
                        position: 'absolute',
                        top: { xs: CIRCULO / 2, lg: CIRCULO / 2 - GROSOR / 2 },
                        left: { xs: CIRCULO / 2 - GROSOR / 2, lg: CIRCULO / 2 },
                        // Pasa el último paso y termina en punta: tu oficina sigue trabajando.
                        right: { xs: 'auto', lg: 12 },
                        bottom: { xs: -24, lg: 'auto' },
                        width: { xs: GROSOR, lg: 'auto' },
                        height: { xs: 'auto', lg: GROSOR },
                    }}
                />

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
                            className="circulo-paso"
                            sx={{
                                width: CIRCULO,
                                height: CIRCULO,
                                borderRadius: '50%',
                                display: 'grid',
                                placeItems: 'center',
                                ...coloresEstacion('claro'),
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
        </Seccion>
    );
}
