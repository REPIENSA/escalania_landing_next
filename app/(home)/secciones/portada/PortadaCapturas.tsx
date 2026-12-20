import { Box } from '@mui/material';
import { CapturaWhatsapp } from '@/ui/componentes/capturas/CapturaWhatsapp';
import { CapturaGmail } from './CapturaGmail';
import { CapturaInstagram } from './CapturaInstagram';
import { CapturaResenaGoogle } from './CapturaResenaGoogle';
import { curvaSuave } from '@/ui/tema/movimiento';

/**
 * Las cuatro oficinas trabajando, en capturas que flotan bajo el titular.
 * Cada una arranca la flotación con un desfase.
 *
 * En móvil solo queda el chat de WhatsApp y en tablet se suma el correo:
 * las cuatro no entran sin achicarse hasta no leerse.
 *
 * Al pasar el mouse, la captura señalada se adelanta y las demás se atenúan.
 */
export function PortadaCapturas() {
    return (
        <Box
            sx={{
                position: 'relative',
                zIndex: 1,
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: '1.1fr 1fr 1.1fr 1fr' },
                alignItems: 'start',
                gap: { xs: 2, md: 3 },
                // Espacio propio entre el titular y las capturas: no se montan.
                mt: { xs: 5, md: 7, lg: 8 },
                '& > *': { transition: `opacity 0.5s ${curvaSuave}, transform 0.5s ${curvaSuave}` },
                '@media (hover: hover)': {
                    '&:hover > *': { opacity: 0.45 },
                    '& > *:hover': { opacity: 1, transform: 'translateY(-8px) scale(1.03)', zIndex: 1 },
                },
                '@media (prefers-reduced-motion: reduce)': { '& > *:hover': { transform: 'none' } },
            }}
        >
            <Box sx={{ mt: { lg: 9 }, display: { xs: 'none', sm: 'block' } }}>
                <CapturaGmail retrasoS={0} />
            </Box>
            <Box sx={{ mt: { lg: 5 }, display: { xs: 'none', lg: 'block' } }}>
                <CapturaInstagram retrasoS={1.2} />
            </Box>
            <Box sx={{ mt: { lg: 3 } }}>
                <CapturaWhatsapp retrasoS={2.4} />
            </Box>
            <Box sx={{ mt: { lg: 12 }, display: { xs: 'none', lg: 'block' } }}>
                <CapturaResenaGoogle retrasoS={3.6} />
            </Box>
        </Box>
    );
}
