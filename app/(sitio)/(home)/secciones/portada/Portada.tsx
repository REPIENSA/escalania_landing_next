import { Box, Button, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { tamanos } from '@/ui/tema/tamanos';
import { ACCION_DEMO } from '@/ui/componentes/acciones.data';
import { PORTADA } from './portada.data';
import { PortadaTitular } from './PortadaTitular';
import { PortadaCapturas } from './PortadaCapturas';

/** Portada: titular, las capturas de las oficinas trabajando, la frase y, debajo, la demo. */
export function Portada() {
    return (
        <Seccion tono="oscuro" sx={{ pt: { xs: 6, md: 10 }, overflowX: 'clip' }}>
            <PortadaTitular />

            <PortadaCapturas />

            <Box
                sx={{
                    mt: { xs: 7, md: 10, lg: 12 },
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: { xs: 4, md: 5 },
                }}
            >
                <Typography variant="h4" component="p" sx={{ maxWidth: tamanos.anchoParrafo, fontWeight: 400 }}>
                    {PORTADA.bajada}
                </Typography>

                <Button href={ACCION_DEMO.href} color="secondary" size="large">
                    {ACCION_DEMO.etiqueta}
                </Button>
            </Box>
        </Seccion>
    );
}
