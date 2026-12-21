import { Box, Typography } from '@mui/material';
import { PORTADA } from './portada.data';

/**
 * Titular gigante de lado a lado. Es el único h1 de la página.
 * Va en 700, más liviano que el 800 del tema, solo aquí. En dos líneas
 * fijas, una por idea, y cada una empieza con mayúscula.
 */
export function PortadaTitular() {
    return (
        <Typography variant="h1">
            {PORTADA.titular.map((linea) => (
                <Box component="span" key={linea} sx={{ display: 'block' }}>
                    {linea}
                </Box>
            ))}
        </Typography>
    );
}
