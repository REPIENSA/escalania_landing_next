import { Typography } from '@mui/material';
import { PORTADA } from './portada.data';

/**
 * Titular gigante de lado a lado. Es el único h1 de la página.
 * Va en 700, más liviano que el 800 del tema, solo aquí.
 */
export function PortadaTitular() {
    return (
        <Typography variant="titular" component="h1" sx={{ textWrap: 'balance', fontWeight: 700 }}>
            {PORTADA.titular}
        </Typography>
    );
}
