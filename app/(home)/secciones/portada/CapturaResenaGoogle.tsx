import { Box } from '@mui/material';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import { coloresApps, colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { MarcoCaptura, type PropsCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { CAPTURA_LOCAL_GOOGLE, CAPTURA_RESENAS_GOOGLE } from './portada.data';

const go = coloresApps.google;
const letra = tamanos.textoCaptura;

function Estrellas({ cantidad, tamano }: { cantidad: number; tamano: number }) {
    return (
        <Box sx={{ display: 'flex' }}>
            {Array.from({ length: 5 }, (_, i) => (
                <StarRoundedIcon key={i} sx={{ fontSize: tamano, color: i < cantidad ? go.estrella : go.fondoRespuesta }} />
            ))}
        </Box>
    );
}

/** Reseñas de Google Maps respondidas por el local, con la ficha del local arriba. */
export function CapturaResenaGoogle({ retrasoS }: PropsCaptura) {
    return (
        <MarcoCaptura retrasoS={retrasoS} sx={{ color: go.texto }}>
            {/* Ficha del local: nombre, nota y cantidad de reseñas. */}
            <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid', borderColor: go.fondoRespuesta }}>
                <Box sx={{ fontWeight: 600, fontSize: letra.mediano }}>{CAPTURA_LOCAL_GOOGLE.nombre}</Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.25 }}>
                    <Box sx={{ fontWeight: 500 }}>{CAPTURA_LOCAL_GOOGLE.nota}</Box>
                    <Estrellas cantidad={5} tamano={14} />
                    <Box sx={{ fontSize: letra.chico, color: go.textoSecundario }}>({CAPTURA_LOCAL_GOOGLE.resenas})</Box>
                </Box>
            </Box>

            {CAPTURA_RESENAS_GOOGLE.map((resena) => (
                <Box key={resena.autor} sx={{ px: 2, py: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 28, height: 28, borderRadius: '50%', bgcolor: go.verde, color: colores.textoSobreOscuro, display: 'grid', placeItems: 'center', fontWeight: 600 }}>
                            {resena.autor.charAt(0)}
                        </Box>
                        <Box>
                            <Box sx={{ fontWeight: 600 }}>{resena.autor}</Box>
                            <Box sx={{ display: 'flex', gap: 0.75, fontSize: letra.mini, color: go.textoSecundario }}>
                                <span>{resena.perfil}</span>
                                <span>{resena.totalResenas}</span>
                            </Box>
                        </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.75 }}>
                        <Estrellas cantidad={resena.estrellas} tamano={15} />
                        <Box sx={{ fontSize: letra.chico, color: go.textoSecundario }}>{resena.tiempo}</Box>
                    </Box>
                    <Box sx={{ mt: 0.5 }}>{resena.texto}</Box>

                    <Box sx={{ display: 'flex', gap: 2, mt: 1, fontSize: letra.chico, color: go.textoSecundario, '& svg': { fontSize: 15 } }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><ThumbUpOutlinedIcon /> Útil</Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><ShareOutlinedIcon /> Compartir</Box>
                    </Box>

                    <Box sx={{ mt: 1.25, p: 1.25, borderRadius: '8px', bgcolor: go.fondoRespuesta }}>
                        <Box sx={{ fontWeight: 600, fontSize: letra.chico, color: go.azul, mb: 0.25 }}>Respuesta del propietario</Box>
                        {resena.respuesta}
                    </Box>
                </Box>
            ))}
        </MarcoCaptura>
    );
}
