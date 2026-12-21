import { Box, Typography } from '@mui/material';
import { FlechaViva } from '@/ui/componentes/FlechaViva';
import { coloresEstacion } from '@/ui/componentes/coloresFlecha';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { CIFRAS, CIFRAS_TITULO } from './cifras.data';
import { NumeroAnimado } from '@/ui/componentes/NumeroAnimado';
import { rebote } from '@/ui/tema/movimiento';

/** Diámetro del círculo de cada ícono. La flecha pasa por su centro. */
const CIRCULO = 72;
const GROSOR_FLECHA = 2;
/** Cuánto sigue la flecha, en móvil, después de la última cifra. */
const PASE_FINAL = 48;

/**
 * Las cuatro cifras como un recorrido. Una flecha las une de
 * izquierda a derecha (de arriba abajo en móvil): empiezas, funciona, te
 * libera tiempo y otros ya lo comprobaron. Un bocado negro la recorre sin
 * parar, cada círculo da un saltito cuando el bocado pasa por él, y cada
 * ícono rebota al pasar el mouse.
 */
export function Cifras() {
    return (
        <Seccion tono="claro">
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
                <FlechaViva
                    horizontalDesde="lg"
                    fondo="claro"
                    duracionS={5}
                    estaciones=".circulo-cifra"
                    sx={{
                        position: 'absolute',
                        top: { xs: CIRCULO / 2, lg: CIRCULO / 2 - GROSOR_FLECHA / 2 },
                        left: { xs: CIRCULO / 2 - GROSOR_FLECHA / 2, lg: CIRCULO / 2 },
                        right: { xs: 'auto', lg: 12 },
                        // En móvil pasa de largo el último círculo, para que la punta no quede pegada a él.
                        bottom: { xs: -PASE_FINAL, lg: 'auto' },
                        width: { xs: GROSOR_FLECHA, lg: 'auto' },
                        height: { xs: 'auto', lg: GROSOR_FLECHA },
                    }}
                />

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
                            className="circulo-cifra"
                            sx={{
                                position: 'relative',
                                width: CIRCULO,
                                height: CIRCULO,
                                borderRadius: '50%',
                                display: 'grid',
                                placeItems: 'center',
                                ...coloresEstacion('claro'),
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
