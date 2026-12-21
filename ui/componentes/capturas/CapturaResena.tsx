import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { coloresApps, colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { MarcoCaptura, type PropsCaptura } from './MarcoCaptura';

const go = coloresApps.google;
const letra = tamanos.textoCaptura;
const medidas = tamanos.capturaResena;

/** Las estrellas de una reseña de Google: encendidas hasta `cantidad`. */
export function Estrellas({ cantidad, tamano = medidas.estrella }: { cantidad: number; tamano?: number }) {
    return (
        <Box sx={{ display: 'flex' }}>
            {Array.from({ length: 5 }, (_, i) => (
                <StarRoundedIcon key={i} sx={{ fontSize: tamano, color: i < cantidad ? go.estrella : colores.bordeSobreClaro }} />
            ))}
        </Box>
    );
}

interface DatosResena {
    /** El negocio reseñado, arriba de la captura. */
    local: string;
    autor: string;
    estrellas: number;
    tiempo: string;
    texto: string;
}

interface PropsCapturaResena extends PropsCaptura, DatosResena {
    /** Lo que va en el recuadro gris de la respuesta del negocio. Sin ella, la reseña se ve sin responder. */
    respuesta?: ReactNode;
    /** Lo que va al pie, abajo de todo. */
    pie?: ReactNode;
    /** Estilos del marco, por ejemplo para que llene el alto de su celda. */
    sx?: SxProps<Theme>;
}

/** Una reseña con el aspecto de Google, con o sin la respuesta del negocio. */
export function CapturaResena({ local, autor, estrellas, tiempo, texto, respuesta, pie, retrasoS, sx }: PropsCapturaResena) {
    return (
        <MarcoCaptura retrasoS={retrasoS} sx={[{ display: 'flex', flexDirection: 'column', color: go.texto }, ...(Array.isArray(sx) ? sx : [sx])]}>
            <Box sx={{ px: 2, py: 1.25, borderBottom: '1px solid', borderColor: go.fondoRespuesta }}>
                <Box sx={{ fontWeight: 600, fontSize: letra.mediano }}>{local}</Box>
                <Box sx={{ fontSize: letra.chico, color: go.textoSecundario }}>Reseñas de Google</Box>
            </Box>

            <Box sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                        sx={{
                            width: medidas.avatar,
                            height: medidas.avatar,
                            flexShrink: 0,
                            borderRadius: '50%',
                            bgcolor: go.azul,
                            color: colores.textoSobreOscuro,
                            display: 'grid',
                            placeItems: 'center',
                            fontWeight: 600,
                        }}
                    >
                        {autor.charAt(0)}
                    </Box>
                    <Box>
                        <Box sx={{ fontWeight: 600 }}>{autor}</Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                            <Estrellas cantidad={estrellas} />
                            <Box sx={{ fontSize: letra.chico, color: go.textoSecundario }}>{tiempo}</Box>
                        </Box>
                    </Box>
                </Box>
                <Box sx={{ mt: 1.25, fontSize: letra.mediano }}>{texto}</Box>

                {respuesta && <Box sx={{ mt: 1.5, p: 1.5, borderRadius: medidas.radioRespuesta, bgcolor: go.fondoRespuesta }}>{respuesta}</Box>}

                {pie && <Box sx={{ mt: 'auto', pt: 2 }}>{pie}</Box>}
            </Box>
        </MarcoCaptura>
    );
}
