import { Box, Button, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { ACCION_DEMO } from '@/ui/componentes/acciones.data';
import { CIERRE_NOSOTROS } from './cierre.data';

/** Cierre centrado en negro: el título y el botón de la demo. */
export function Cierre() {
    return (
        <Seccion tono="oscuro" sx={{ py: { xs: 12, md: 20 } }}>
            <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h1" component="h2" sx={{ textWrap: 'balance' }}>
                    {CIERRE_NOSOTROS.titulo}
                </Typography>
                <Typography variant="h4" component="p" sx={{ mt: 3, fontWeight: 400 }}>
                    {CIERRE_NOSOTROS.texto}
                </Typography>
                <Box sx={{ mt: 5, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5 }}>
                    <Button href={ACCION_DEMO.href} variant="outlined" size="large">
                        {ACCION_DEMO.etiqueta}
                    </Button>
                </Box>
            </Box>
        </Seccion>
    );
}
