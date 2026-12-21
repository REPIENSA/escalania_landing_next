import { Box, Typography } from '@mui/material';
import { Seccion, colorSecundario } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { TarjetaPlan } from '@/ui/componentes/servicio/TarjetaPlan';
import { LISTA_PLANES, PLANES } from './planes.data';

/**
 * Precios a la vista: cuatro planes del mismo tamaño, según cuántos locales
 * tiene el cliente. Sin botón: la demo está justo debajo, en el cierre.
 */
export function Planes() {
    return (
        <Seccion tono="oscuro" id="planes">
            <EncabezadoSeccion tono="oscuro" titulo={PLANES.titulo} texto={PLANES.texto} textoDestacado />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: { xs: 2, md: 3 } }}>
                {LISTA_PLANES.map(({ id, locales, etiquetaLocales, ...plan }) => (
                    <TarjetaPlan key={id} {...plan} cifra={locales} etiquetaCifra={etiquetaLocales} acento="verde" sobre="oscuro" />
                ))}
            </Box>
            <Typography variant="body2" sx={{ mt: 2.5, color: colorSecundario('oscuro') }}>
                {PLANES.letraChica}
            </Typography>
        </Seccion>
    );
}
