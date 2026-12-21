import { Box } from '@mui/material';
import { CapturaWhatsapp } from '@/ui/componentes/capturas/CapturaWhatsapp';
import { CapturaGmail } from './CapturaGmail';
import { CapturaInstagram } from './CapturaInstagram';
import { CapturaResenaGoogle } from './CapturaResenaGoogle';
import { curvaSuave } from '@/ui/tema/movimiento';
import { tamanos } from '@/ui/tema/tamanos';
import { LineaVida } from './LineaVida';

/** Margen lateral del móvil: la fila lo cruza para deslizarse de borde a borde. */
const MARGEN_MOVIL = tamanos.margenLateral.xs;

/**
 * Las cuatro oficinas trabajando, en capturas que flotan bajo el titular.
 * Cada una arranca la flotación con un desfase.
 *
 * En móvil van en una fila que se desliza con el dedo, empezando por
 * WhatsApp; la siguiente se asoma por el borde para que se note que hay más.
 * En tablet quedan el correo y el chat, y en escritorio las cuatro.
 *
 * Aquí flotan un poco más y más rápido que en el resto del sitio. Al pasar el
 * mouse, la captura señalada crece; las demás no cambian.
 * Detrás corre la línea de vida, fuera de la grilla para que el efecto no la toque.
 */
export function PortadaCapturas() {
    return (
        <Box
            sx={{
                position: 'relative',
                zIndex: 1,
                // Espacio propio entre el titular y las capturas: no se montan.
                mt: { xs: 5, md: 7, lg: 8 },
            }}
        >
            <LineaVida />
            <Box
                data-capturas=""
                sx={{
                    position: 'relative',
                    display: { xs: 'flex', sm: 'grid' },
                    gridTemplateColumns: { sm: 'repeat(2, 1fr)', lg: '1.1fr 1fr 1.1fr 1fr' },
                    alignItems: 'start',
                    gap: { xs: 2, md: 3 },
                    // Móvil: fila deslizable de borde a borde que se detiene en cada captura.
                    // El espacio de arriba y abajo deja ver la flotación y la sombra.
                    overflowX: { xs: 'auto', sm: 'visible' },
                    scrollSnapType: { xs: 'x mandatory', sm: 'none' },
                    mx: { xs: -MARGEN_MOVIL, sm: 0 },
                    px: { xs: MARGEN_MOVIL, sm: 0 },
                    my: { xs: -3, sm: 0 },
                    py: { xs: 3, sm: 0 },
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': { display: 'none' },
                    '--flotar': '16px',
                    '--ciclo-flotar': '4s',
                    '& > *': {
                        flex: { xs: '0 0 80%', sm: 'initial' },
                        minWidth: 0,
                        scrollSnapAlign: 'center',
                        transition: `transform 0.5s ${curvaSuave}`,
                    },
                    '@media (hover: hover)': {
                        '& > *:hover': { transform: 'scale(1.05)', zIndex: 1 },
                    },
                    '@media (prefers-reduced-motion: reduce)': { '& > *:hover': { transform: 'none' } },
                }}
            >
                <Box sx={{ mt: { lg: 9 } }}>
                    <CapturaGmail retrasoS={0} />
                </Box>
                <Box sx={{ mt: { lg: 5 }, display: { sm: 'none', lg: 'block' } }}>
                    <CapturaInstagram retrasoS={1.2} />
                </Box>
                <Box sx={{ mt: { lg: 3 }, order: { xs: -1, sm: 0 } }}>
                    <CapturaWhatsapp retrasoS={2.4} />
                </Box>
                <Box sx={{ mt: { lg: 12 }, display: { sm: 'none', lg: 'block' } }}>
                    <CapturaResenaGoogle retrasoS={3.6} />
                </Box>
            </Box>
        </Box>
    );
}
