import { Box, Button, Typography } from '@mui/material';
import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import { Seccion } from '@/ui/componentes/Seccion';
import { ACCION_DEMO, enlaceDemo } from '@/ui/componentes/acciones.data';

interface PropsCierreServicio {
    /** El equipo de la página: la demo se abre con su mensaje ya elegido. */
    interes: IdInteres;
    titulo: string;
    texto: string;
    /** El contrario del tono de la sección anterior, para seguir alternando. */
    tono: 'claro' | 'oscuro';
}

/** Cierre de una página de servicio, centrado: el título, una línea y un solo botón, la demo. */
export function CierreServicio({ interes, titulo, texto, tono }: PropsCierreServicio) {
    return (
        <Seccion tono={tono} sx={{ py: { xs: 12, md: 20 } }}>
            <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h1" component="h2" sx={{ textWrap: 'balance' }}>
                    {titulo}
                </Typography>
                <Typography variant="h4" component="p" sx={{ mt: 3, fontWeight: 400, textWrap: 'balance' }}>
                    {texto}
                </Typography>
                <Box sx={{ mt: 5 }}>
                    <Button href={enlaceDemo(interes)} color={tono === 'oscuro' ? 'secondary' : 'primary'} size="large">
                        {ACCION_DEMO.etiqueta}
                    </Button>
                </Box>
            </Box>
        </Seccion>
    );
}
