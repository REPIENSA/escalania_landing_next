import { Box, Typography } from '@mui/material';
import { TEXTOS } from './conversacion.data';
import { Pasos } from './Pasos';
import { numeroDePaso, TOTAL_DE_PASOS, type Paso } from './useConversacion';

/** Lo que no cambia en toda la página: su título y, debajo, en qué paso va. */
export function Encabezado({ paso }: { paso: Paso }) {
    return (
        <Box>
            <Typography variant="h3" component="h1" sx={{ mb: { xs: 2.5, md: 3 } }}>
                {TEXTOS.titulo}
            </Typography>
            <Pasos actual={numeroDePaso(paso)} total={TOTAL_DE_PASOS} />
        </Box>
    );
}
