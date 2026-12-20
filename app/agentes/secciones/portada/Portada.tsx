import { Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { PORTADA_AGENTES } from './portada.data';

/** Portada de Nuestros agentes: solo el titular y la bajada. Las caras van abajo, en la fila de cada agente. */
export function Portada() {
    return (
        <Seccion tono="oscuro" sx={{ pt: { xs: 6, md: 10 } }}>
            <Typography variant="titular" component="h1" sx={{ textWrap: 'balance', fontWeight: 700 }}>
                {PORTADA_AGENTES.titular}
            </Typography>
            <Typography variant="h4" component="p" sx={{ mt: { xs: 3, md: 4 }, maxWidth: 900, fontWeight: 400 }}>
                {PORTADA_AGENTES.bajada}
            </Typography>
        </Seccion>
    );
}
