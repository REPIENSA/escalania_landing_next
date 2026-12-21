import { Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { PORTADA_NOSOTROS } from './portada.data';
import { DelCodigoAlChat } from './DelCodigoAlChat';

/**
 * Portada de Nosotros: el titular que responde la duda de fondo ("¿y estos
 * de dónde salieron?"), quiénes somos y el código que hoy es una oficina virtual.
 */
export function Portada() {
    return (
        <Seccion tono="oscuro" sx={{ pt: { xs: 6, md: 10 } }}>
            <Typography variant="h1" sx={{ textWrap: 'balance' }}>
                {PORTADA_NOSOTROS.titular}
            </Typography>

            <Typography variant="h4" component="p" sx={{ mt: { xs: 3, md: 4 }, fontWeight: 400 }}>
                {PORTADA_NOSOTROS.bajada}
            </Typography>

            <DelCodigoAlChat />
        </Seccion>
    );
}
