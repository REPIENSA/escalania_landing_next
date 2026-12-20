import { Box, Typography } from '@mui/material';
import { TEXTOS } from './conversacion.data';
import { Pasos } from './Pasos';
import { numeroDePaso, TOTAL_DE_PASOS, type Paso } from './useConversacion';

/** Lo que no cambia en toda la página: su título y, debajo, en qué paso va. */
export function Encabezado({ paso }: { paso: Paso }) {
    return (
        <Box>
            <Typography variant="h2" component="h1" sx={{ mb: { xs: 3, md: 4 } }}>
                {TEXTOS.titulo}
            </Typography>
            <Pasos actual={numeroDePaso(paso)} total={TOTAL_DE_PASOS} />
        </Box>
    );
}
