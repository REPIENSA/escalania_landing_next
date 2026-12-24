import { Box } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { colores } from '@/ui/tema/colores';
import { ColumnaEquipo, FILAS_EQUIPO } from './ColumnaEquipo';
import { EQUIPOS, EQUIPOS_TITULO } from './equipos.data';

/** La línea fina entre equipos: vertical en escritorio, horizontal al apilarse. */
const LINEA = `1px solid ${colores.bordeSobreClaro}`;

/**
 * Los tres equipos de un vistazo: tres columnas separadas por una línea
 * fina, sin cajas. En escritorio sus partes comparten filas para quedar
 * alineadas; en móvil y tablet se apilan.
 */
export function Equipos() {
    return (
        <Seccion tono="claro" id="equipos">
            <EncabezadoSeccion tono="claro" titulo={EQUIPOS_TITULO} unaLinea />

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: 'repeat(3, minmax(0, 1fr))' },
                    gridTemplateRows: { lg: `repeat(${FILAS_EQUIPO}, auto)` },
                    '& > *': {
                        py: { xs: 6, lg: 0 },
                        px: { lg: 5 },
                        borderTop: { xs: LINEA, lg: 'none' },
                        borderLeft: { lg: LINEA },
                    },
                    '& > :first-of-type': { pt: 0, pl: 0, border: 'none' },
                    '& > :last-of-type': { pb: 0, pr: 0 },
                }}
            >
                {EQUIPOS.map(({ id, ...equipo }) => (
                    <ColumnaEquipo key={id} {...equipo} />
                ))}
            </Box>
        </Seccion>
    );
}
