import { Box, Typography } from '@mui/material';
import type { OpcionMenu } from './navegacion.data';

interface PropsContenidoOpcion {
    opcion: OpcionMenu;
}

/**
 * Lo que se ve dentro de cada equipo del menú, en escritorio y en móvil:
 * ícono a la izquierda, título y descripción corta. Todo hereda el color de
 * la fila, para que se invierta completo al pasar el mouse.
 */
export function ContenidoOpcion({ opcion }: PropsContenidoOpcion) {
    const { Icono } = opcion;

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Icono aria-hidden sx={{ flexShrink: 0, fontSize: 26 }} />
            <Box>
                <Typography
                    component="span"
                    sx={{ display: 'block', fontSize: '1rem', fontWeight: 600, color: 'inherit' }}
                >
                    {opcion.etiqueta}
                </Typography>
                <Typography
                    component="span"
                    sx={{ display: 'block', fontSize: '0.875rem', color: 'inherit', opacity: 0.75 }}
                >
                    {opcion.descripcion}
                </Typography>
            </Box>
        </Box>
    );
}
