import { Box, Button, Typography } from '@mui/material';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import { colorSecundario } from '@/ui/componentes/Seccion';
import { colorAcento, colorSobreAcento } from '@/ui/componentes/servicio/acento';
import { tamanos } from '@/ui/tema/tamanos';
import { colores } from '@/ui/tema/colores';
import { curvaSuave } from '@/ui/tema/movimiento';
import { EQUIPOS_ACCION, type Equipo } from './equipos.data';

type PropsFilaEquipo = Omit<Equipo, 'id'>;

/**
 * Un equipo como fila negra a todo el ancho: a la izquierda su ícono, nombre
 * y qué hace; al medio, cuatro razones para contratarlo; a la derecha, el precio desde
 * y la acción. En tablet el precio baja a su propia línea y
 * en móvil las tres partes se apilan.
 *
 * Al pasar el mouse la fila sube un poco y su borde se enciende con el
 * acento. Las viñetas son cohetes blancos, quietos.
 */
export function FilaEquipo({ nombre, Icono, descripcion, incluye, precio, href, acento }: PropsFilaEquipo) {
    return (
        <Box
            component="article"
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr 1.3fr', lg: '1fr 1.42fr auto' },
                alignItems: 'center',
                gap: { xs: 4, lg: 6 },
                p: { xs: 3, md: 5 },
                borderRadius: tamanos.radios.tarjeta,
                bgcolor: 'escalania.fondoOscuro',
                color: 'escalania.textoSobreOscuro',
                border: '1px solid transparent',
                transition: `transform 0.5s ${curvaSuave}, border-color 0.5s ${curvaSuave}`,
                '@media (hover: hover)': {
                    '&:hover': { transform: 'translateY(-6px)', borderColor: colorAcento(acento) },
                },
                '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
            }}
        >
            <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                        aria-hidden="true"
                        sx={{
                            flexShrink: 0,
                            width: 52,
                            height: 52,
                            borderRadius: tamanos.radios.icono,
                            display: 'grid',
                            placeItems: 'center',
                            bgcolor: colorAcento(acento),
                            color: colorSobreAcento(acento),
                        }}
                    >
                        <Icono sx={{ fontSize: 30 }} />
                    </Box>
                    <Typography variant="h3">{nombre}</Typography>
                </Box>
                <Typography variant="body1" sx={{ mt: 2.5, maxWidth: 440, color: colorSecundario('oscuro') }}>
                    {descripcion}
                </Typography>
            </Box>

            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.5 }}>
                {incluye.map((item) => (
                    <Box component="li" key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <RocketLaunchRoundedIcon aria-hidden="true" sx={{ flexShrink: 0, fontSize: 20, color: 'escalania.textoSobreOscuro' }} />
                        <Typography variant="body2">{item}</Typography>
                    </Box>
                ))}
            </Box>

            <Box
                sx={{
                    gridColumn: { md: '1 / -1', lg: 'auto' },
                    display: 'flex',
                    flexDirection: { xs: 'row', lg: 'column' },
                    flexWrap: 'wrap',
                    alignItems: { xs: 'center', lg: 'flex-start' },
                    justifyContent: 'space-between',
                    gap: 2.5,
                }}
            >
                <Typography variant="h4" component="p" sx={{ color: colorAcento(acento), whiteSpace: 'nowrap' }}>
                    Desde {precio}
                </Typography>
                <Button
                    href={href}
                    variant="outlined"
                    sx={{ '--relleno': acento === 'verde' ? colores.acentoVerde : colores.acentoRosa }}
                >
                    {EQUIPOS_ACCION}
                </Button>
            </Box>
        </Box>
    );
}
