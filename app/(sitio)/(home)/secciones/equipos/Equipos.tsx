import { Box } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { FilaEquipo } from './FilaEquipo';
import { EQUIPOS, EQUIPOS_TITULO } from './equipos.data';

/** Los tres equipos, uno por fila y a todo el ancho. */
export function Equipos() {
    return (
        <Seccion tono="claro" id="equipos">
            <EncabezadoSeccion tono="claro" titulo={EQUIPOS_TITULO} />

            <Box sx={{ display: 'grid', gap: { xs: 2, md: 3 } }}>
                {EQUIPOS.map(({ id, ...equipo }) => (
                    <FilaEquipo key={id} {...equipo} />
                ))}
            </Box>
        </Seccion>
    );
}
