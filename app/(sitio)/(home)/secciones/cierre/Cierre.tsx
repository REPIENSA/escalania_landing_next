import { Box, Button, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { ACCION_DEMO } from '@/ui/componentes/acciones.data';
import { CIERRE } from './cierre.data';

/** Cierre centrado: el título, un párrafo del mismo ancho y la demo. */
export function Cierre() {
    return (
        <Seccion tono="claro" sx={{ py: { xs: 12, md: 20 } }}>
            <Box sx={{ textAlign: 'center' }}>
                {/* El bloque toma el ancho del título; el párrafo lo iguala sin ensancharlo. */}
                <Box sx={{ display: 'inline-block', maxWidth: '100%' }}>
                    <Typography variant="h1" component="h2" sx={{ textWrap: 'balance' }}>
                        {CIERRE.titulo}
                    </Typography>
                    <Typography variant="h4" component="p" sx={{ mt: 3, width: 0, minWidth: '100%', fontWeight: 400 }}>
                        {CIERRE.texto.map((linea, i) => (
                            <Box component="span" key={linea} sx={{ display: { md: 'block' } }}>
                                {i > 0 && ' '}
                                {linea}
                            </Box>
                        ))}
                    </Typography>
                </Box>
                <Box sx={{ mt: 5 }}>
                    <Button href={ACCION_DEMO.href} size="large">
                        {ACCION_DEMO.etiqueta}
                    </Button>
                </Box>
            </Box>
        </Seccion>
    );
}
