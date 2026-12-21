import { Box } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { TarjetaPlan } from '@/ui/componentes/servicio/TarjetaPlan';
import { LISTA_PLANES, PLANES } from './planes.data';

/**
 * Precios a la vista: los cuatro planes en tarjetas negras sobre blanco.
 * Sin botón: el de la demo está justo debajo, en el cierre.
 */
export function Planes() {
    return (
        <Seccion tono="claro" id="planes">
            <EncabezadoSeccion tono="claro" titulo={PLANES.titulo} texto={PLANES.texto} textoDestacado />

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
                    gap: { xs: 2, md: 3 },
                }}
            >
                {LISTA_PLANES.map(({ id, reelsAlDia, ...plan }) => (
                    <TarjetaPlan key={id} {...plan} cifra={reelsAlDia} etiquetaCifra="reels al día" acento="verde" sobre="claro" />
                ))}
            </Box>
        </Seccion>
    );
}
