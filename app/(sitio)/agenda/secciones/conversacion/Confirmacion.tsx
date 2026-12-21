import { Box, Button, Typography } from '@mui/material';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { colores } from '@/ui/tema/colores';
import { CONFIRMACION } from './conversacion.data';
import { Turno } from './Turno';

interface PropsConfirmacion {
    nombre: string;
    /** Lo que la persona eligió, una línea por cosa. */
    resumen: string[];
}

/** La respuesta final: qué entendimos y qué pasa ahora. Llegar aquí es la conversión. */
export function Confirmacion({ nombre, resumen }: PropsConfirmacion) {
    const { titulo, siguiente, whatsapp, inicio } = CONFIRMACION;

    return (
        <>
            <EventoMetaPixel evento="Lead" />
            <Turno pregunta={titulo(nombre)} enfocar>
                <Box component="ul" sx={{ m: 0, pl: 3, display: 'grid', gap: 1.5 }}>
                    {resumen.map((linea) => (
                        <Typography key={linea} variant="h4" component="li">
                            {linea}
                        </Typography>
                    ))}
                </Box>
                <Typography variant="body1" sx={{ mt: 4 }}>
                    {siguiente}
                </Typography>
            </Turno>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <Button href={whatsapp.href} target="_blank" rel="noopener" color="secondary" size="large">
                    {whatsapp.etiqueta}
                </Button>
                <Button href={inicio.href} variant="outlined" size="large" sx={{ '--relleno': colores.fondoClaro }}>
                    {inicio.etiqueta}
                </Button>
            </Box>
        </>
    );
}
