import { Box, Button, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { tamanos } from '@/ui/tema/tamanos';
import { ACCION_DEMO, ACCION_DIAGNOSTICO } from '@/ui/componentes/acciones.data';
import { PORTADA } from './portada.data';
import { PortadaTitular } from './PortadaTitular';
import { PortadaCapturas } from './PortadaCapturas';

/** Portada: titular, las capturas de las oficinas trabajando y las dos acciones. */
export function Portada() {
    return (
        <Seccion tono="oscuro" sx={{ pt: { xs: 6, md: 10 } }}>
            <PortadaTitular />
            
            <PortadaCapturas />

            <Box
                sx={{
                    mt: { xs: 7, md: 10, lg: 12 },
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '1fr auto' },
                    alignItems: 'end',
                    gap: { xs: 4, md: 8 },
                }}
            >
                <Typography variant="h4" component="p" sx={{ maxWidth: tamanos.anchoParrafo, fontWeight: 400 }}>
                    {PORTADA.bajada}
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
