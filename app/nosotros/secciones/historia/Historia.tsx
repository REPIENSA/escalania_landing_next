import { Box } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { Foto } from '@/ui/componentes/Foto';
import { tamanos } from '@/ui/tema/tamanos';
import { HISTORIA } from './historia.data';
import { LineaHitos } from './LineaHitos';

/**
 * Nuestra historia. A la izquierda el título, el párrafo y una foto, que se
 * quedan quietos mientras a la derecha se recorren los hitos.
 */
export function Historia() {
    return (
        <Seccion tono="oscuro" id="historia">
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                    gap: { xs: 6, md: 10 },
                    alignItems: 'start',
                }}
            >
                <Box sx={{ position: { md: 'sticky' }, top: { md: tamanos.altoHeader.md + 32 } }}>
                    <EncabezadoSeccion tono="oscuro" titulo={HISTORIA.titulo} texto={HISTORIA.texto} />
                    {HISTORIA.foto.src && <Foto tono="oscuro" {...HISTORIA.foto} />}
                </Box>
                <LineaHitos />
            </Box>
        </Seccion>
    );
}
