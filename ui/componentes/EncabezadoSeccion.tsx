import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { tamanos } from '@/ui/tema/tamanos';
import { colorSecundario, type TonoSeccion } from './Seccion';

interface PropsEncabezadoSeccion {
    /** Texto, o texto con una palabra resaltada en color. */
    titulo: ReactNode;
    /** Párrafo bajo el título. */
    texto?: string;
    /** El párrafo en grande, con estilo de h4 y el color del texto: para bajadas que venden. */
    textoDestacado?: boolean;
    /** Para elegir el gris del texto según el fondo. */
    tono: TonoSeccion;
    /** Solo la portada y el cierre van centrados; el resto, a la izquierda. */
    centrado?: boolean;
    /** El título sin corte, en una sola línea desde escritorio. */
    unaLinea?: boolean;
    /** El título puede ocupar todo el ancho de la sección; corta solo si no cabe. */
    anchoCompleto?: boolean;
}

/** Título de sección (h2) con su párrafo, siempre con el mismo ritmo. */
export function EncabezadoSeccion({
    titulo,
    texto,
    textoDestacado = false,
    tono,
    centrado = false,
    unaLinea = false,
    anchoCompleto = false,
}: PropsEncabezadoSeccion) {
    return (
        <Box
            sx={{
                mb: tamanos.espacioTitulo,
                textAlign: centrado ? 'center' : 'left',
                mx: centrado ? 'auto' : 0,
                maxWidth: textoDestacado || unaLinea || anchoCompleto ? 'none' : 900,
            }}
        >
            <Typography variant="h2" sx={{ textWrap: 'balance', whiteSpace: unaLinea ? { md: 'nowrap' } : undefined }}>
                {titulo}
            </Typography>
            {texto &&
                (textoDestacado ? (
                    <Typography variant="h4" component="p" sx={{ mt: { xs: 3, md: 4 }, fontWeight: 400 }}>
                        {texto}
                    </Typography>
                ) : (
                    <Typography
                        variant="body1"
                        sx={{
                            mt: 3,
                            maxWidth: tamanos.anchoParrafo,
                            mx: centrado ? 'auto' : 0,
                            color: colorSecundario(tono),
                        }}
                    >
                        {texto}
                    </Typography>
                ))}
        </Box>
    );
}
