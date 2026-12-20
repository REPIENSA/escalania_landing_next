import { Box, Typography } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import SouthRoundedIcon from '@mui/icons-material/SouthRounded';
import { CapturaWhatsapp } from '@/ui/componentes/capturas/CapturaWhatsapp';
import { animacionRecorrido } from '@/ui/tema/movimiento';
import { CapturaEditor } from './CapturaEditor';
import { PORTADA_NOSOTROS } from './portada.data';

const GROSOR = 2;

/**
 * La historia en una imagen: a la izquierda, el código de agenda que
 * escribimos durante años; a la derecha, Olivia haciendo lo mismo en
 * WhatsApp. Una línea con un punto rosa que viaja las une.
 *
 * En móvil van una debajo de la otra y la línea baja.
 */
export function DelCodigoAlChat() {
    return (
        <Box
            sx={{
                mt: { xs: 5, md: 7, lg: 8 },
                display: 'grid',
                // minmax(0, 1fr): el código no ensancha la columna; se desplaza dentro del editor.
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) 160px minmax(0, 1fr)' },
                alignItems: 'center',
                gap: { xs: 0, md: 2 },
                maxWidth: 1080,
                mx: 'auto',
            }}
        >
            <Box sx={{ mt: { md: -6 } }}>
                <CapturaEditor retrasoS={0} />
            </Box>

            {/* La unión: una línea con un punto que la recorre y la frase debajo. */}
            <Box sx={{ display: 'grid', justifyItems: 'center', gap: 2, py: { xs: 3, md: 0 } }}>
                <Box
                    aria-hidden="true"
                    sx={{
                        position: 'relative',
                        bgcolor: 'escalania.textoSobreOscuro',
                        width: { xs: GROSOR, md: '100%' },
                        height: { xs: 64, md: GROSOR },
                    }}
                >
                    <Box
                        sx={{
                            position: 'absolute',
                            width: 18,
                            height: 18,
                            borderRadius: '50%',
                            bgcolor: 'escalania.acentoRosa',
                            top: { xs: 0, md: '50%' },
                            left: { xs: '50%', md: 0 },
                            transform: 'translate(-50%, -50%)',
                            ...animacionRecorrido('y', 3),
                            '@media (min-width: 900px)': animacionRecorrido('x', 3),
                        }}
                    />
                    <Box
                        sx={{
                            position: 'absolute',
                            display: 'flex',
                            color: 'escalania.textoSobreOscuro',
                            right: { md: -12 },
                            top: { md: -11 },
                            bottom: { xs: -12, md: 'auto' },
                            left: { xs: -11, md: 'auto' },
                        }}
                    >
                        <EastRoundedIcon sx={{ display: { xs: 'none', md: 'block' } }} />
                        <SouthRoundedIcon sx={{ display: { xs: 'block', md: 'none' } }} />
                    </Box>
                </Box>
                <Typography variant="body2" sx={{ textAlign: 'center', maxWidth: 200, display: { xs: 'none', md: 'block' } }}>
                    {PORTADA_NOSOTROS.union}
                </Typography>
            </Box>

            <Box sx={{ mt: { md: 6 } }}>
                <CapturaWhatsapp retrasoS={1.5} />
            </Box>
        </Box>
    );
}
