import { Box, Typography } from '@mui/material';
import { FlechaViva } from '@/ui/componentes/FlechaViva';
import { CapturaEditor } from './CapturaEditor';
import { CapturaOficina } from './CapturaOficina';
import { PORTADA_NOSOTROS } from './portada.data';

const GROSOR = 2;

/**
 * La historia en una imagen: a la izquierda, el código de agenda que
 * escribimos durante años; a la derecha, la oficina virtual de agentes
 * que hoy construimos con ese mismo oficio. Las une una flecha viva, con un
 * bocado blanco que la recorre.
 *
 * En móvil van una debajo de la otra y la línea baja.
 */
export function DelCodigoAlChat() {
    return (
        <Box
            sx={{
                mt: { xs: 5, md: 7, lg: 8 },
                display: 'grid',
                // minmax(0, 1fr): el código no ensancha su columna; se desplaza dentro del editor.
                // Cada tarjeta va pegada a su borde y la flecha ocupa todo el medio.
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(160px, 240px) minmax(0, 1fr)' },
                // stretch: las dos tarjetas toman el alto de la más alta.
                alignItems: 'stretch',
                gap: { xs: 0, md: 3 },
            }}
        >
            <CapturaEditor />

            {/* La unión: la flecha y, desde tablet, la frase debajo. */}
            <Box sx={{ alignSelf: 'center', display: 'grid', justifyItems: 'center', gap: 2, py: { xs: 3, md: 0 } }}>
                <FlechaViva
                    horizontalDesde="md"
                    fondo="oscuro"
                    duracionS={3}
                    sx={{
                        position: 'relative',
                        width: { xs: GROSOR, md: '100%' },
                        height: { xs: 64, md: GROSOR },
                    }}
                />
                <Typography variant="body2" sx={{ textAlign: 'center', maxWidth: 200, display: { xs: 'none', md: 'block' } }}>
                    {PORTADA_NOSOTROS.union}
                </Typography>
            </Box>

            <CapturaOficina />
        </Box>
    );
}
