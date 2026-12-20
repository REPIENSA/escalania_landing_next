import { Box, Button, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { ACCION_DEMO, ACCION_DIAGNOSTICO } from '@/ui/componentes/acciones.data';
import { tamanos } from '@/ui/tema/tamanos';
import { PORTADA_NOSOTROS } from './portada.data';
import { DelCodigoAlChat } from './DelCodigoAlChat';

/**
 * Portada de Nosotros: el titular que responde la duda de fondo ("¿y estos
 * de dónde salieron?"), el código que se volvió conversación y las acciones.
 */
export function Portada() {
    return (
        <Seccion tono="oscuro" sx={{ pt: { xs: 6, md: 10 } }}>
            <Typography variant="titular" component="h1" sx={{ textWrap: 'balance', fontWeight: 700 }}>
                {PORTADA_NOSOTROS.titular}
            </Typography>

            <DelCodigoAlChat />

            <Box
                sx={{
                    mt: { xs: 7, md: 10 },
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '1fr auto' },
                    alignItems: 'end',
                    gap: { xs: 4, md: 8 },
                }}
            >
                <Typography variant="h4" component="p" sx={{ maxWidth: tamanos.anchoParrafo, fontWeight: 400 }}>
                    {PORTADA_NOSOTROS.bajada}
                </Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                    <Button href={ACCION_DIAGNOSTICO.href} color="secondary" size="large">
                        {ACCION_DIAGNOSTICO.etiqueta}
                    </Button>
                    <Button href={ACCION_DEMO.href} variant="outlined" size="large">
                        {ACCION_DEMO.etiqueta}
                    </Button>
                </Box>
            </Box>
        </Seccion>
    );
}
