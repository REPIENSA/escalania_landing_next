import { Box, Typography } from '@mui/material';
import { FlechaViva } from '@/ui/componentes/FlechaViva';
import { coloresEstacion } from '@/ui/componentes/coloresFlecha';
import { colorSecundario } from '@/ui/componentes/Seccion';
import { rebote } from '@/ui/tema/movimiento';
import { HITOS } from './historia.data';

/** Diámetro del círculo de cada hito. La línea pasa por su centro. */
const CIRCULO = 56;
const GROSOR = 2;

/**
 * Los hitos de la historia sobre una línea vertical que sigue después del
 * último y termina en flecha, porque la historia continúa. Un bocado blanco la
 * recorre de arriba abajo sin parar, cada círculo da un saltito cuando el
 * bocado pasa por él, y el ícono de cada hito rebota al pasar el mouse.
 */
export function LineaHitos() {
    return (
        <Box component="ol" sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0, display: 'grid', gap: { xs: 6, md: 8 } }}>
            <FlechaViva
                horizontalDesde="nunca"
                fondo="oscuro"
                duracionS={6}
                estaciones=".circulo-hito"
                sx={{
                    position: 'absolute',
                    top: CIRCULO / 2,
                    // Sigue más allá del último hito y termina en punta: la historia continúa.
                    bottom: -56,
                    left: CIRCULO / 2 - GROSOR / 2,
                    width: GROSOR,
                }}
            />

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
                        className="circulo-hito"
                        sx={{
                            width: CIRCULO,
                            height: CIRCULO,
                            borderRadius: '50%',
                            display: 'grid',
                            placeItems: 'center',
                            ...coloresEstacion('oscuro'),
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
