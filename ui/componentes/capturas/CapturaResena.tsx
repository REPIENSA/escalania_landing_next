import { Box } from '@mui/material';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { coloresApps, colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { MarcoCaptura, type PropsCaptura } from './MarcoCaptura';

const go = coloresApps.google;
const letra = tamanos.textoCaptura;

/** Las estrellas de una reseña de Google: encendidas hasta `cantidad`. */
export function Estrellas({ cantidad, tamano = 15 }: { cantidad: number; tamano?: number }) {
    return (
        <Box sx={{ display: 'flex' }}>
            {Array.from({ length: 5 }, (_, i) => (
                <StarRoundedIcon key={i} sx={{ fontSize: tamano, color: i < cantidad ? go.estrella : colores.bordeSobreClaro }} />
            ))}
        </Box>
    );
}

export interface DatosResena {
    /** El negocio reseñado, arriba de la captura. */
    local: string;
    autor: string;
    estrellas: number;
    tiempo: string;
    texto: string;
    /** Lo que contestó el negocio. Sin ella, la reseña se ve sin responder. */
    respuesta?: { tiempo: string; texto: string };
}

/** Una reseña con el aspecto de Google, con o sin la respuesta del negocio. */
export function CapturaResena({ local, autor, estrellas, tiempo, texto, respuesta, retrasoS }: PropsCaptura & DatosResena) {
    return (
        <MarcoCaptura retrasoS={retrasoS} sx={{ color: go.texto }}>
            <Box sx={{ px: 2, py: 1.25, borderBottom: '1px solid', borderColor: go.fondoRespuesta }}>
                <Box sx={{ fontWeight: 600, fontSize: letra.mediano }}>{local}</Box>
                <Box sx={{ fontSize: letra.chico, color: go.textoSecundario }}>Reseñas de Google</Box>
            </Box>

            <Box sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                        sx={{
                            width: 32,
                            height: 32,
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

                {respuesta && (
                    <Box sx={{ mt: 1.5, p: 1.5, borderRadius: '10px', bgcolor: go.fondoRespuesta }}>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 0.75, mb: 0.5 }}>
                            <Box sx={{ fontWeight: 600 }}>Respuesta del propietario</Box>
                            <Box sx={{ fontSize: letra.chico, color: go.textoSecundario }}>{respuesta.tiempo}</Box>
                        </Box>
                        {respuesta.texto}
                    </Box>
                )}
            </Box>
        </MarcoCaptura>
    );
}
