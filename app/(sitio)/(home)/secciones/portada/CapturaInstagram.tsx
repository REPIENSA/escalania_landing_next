import { Box } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import VerifiedIcon from '@mui/icons-material/Verified';
import { coloresApps } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { MarcoCaptura, type PropsCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { AvatarInstagram } from './AvatarInstagram';
import { CAPTURA_INSTAGRAM } from './portada.data';

const ig = coloresApps.instagram;
const letra = tamanos.textoCaptura;

interface PropsComentario {
    autor: string;
    texto: string;
    tiempo: string;
    meGusta: number;
    foto?: string;
    esRespuesta?: boolean;
    verificado?: boolean;
}

function Comentario({ autor, texto, tiempo, meGusta, foto, esRespuesta = false, verificado = false }: PropsComentario) {
    return (
        <Box sx={{ display: 'flex', gap: 1.25, pl: esRespuesta ? 4 : 0 }}>
            <AvatarInstagram foto={foto} tamano={esRespuesta ? 30 : 34} conHistoria={verificado} />
            <Box sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Box component="span" sx={{ fontWeight: 600 }}>{autor}</Box>
                    {verificado && <VerifiedIcon sx={{ fontSize: 13, color: ig.azul }} />}
                    <Box component="span" sx={{ color: ig.textoSecundario, fontSize: letra.chico, ml: 0.25 }}>{tiempo}</Box>
                </Box>
                <Box sx={{ mt: 0.25 }}>{texto}</Box>
            </Box>
            {/* Corazón con su número de "me gusta", como en cada comentario de Instagram. */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: ig.textoSecundario, fontSize: letra.mini }}>
                <FavoriteBorderIcon sx={{ fontSize: 14 }} />
                {meGusta}
            </Box>
        </Box>
    );
}

/**
 * Comentarios de un reel de Instagram: cada persona que escribe "AYUDA"
 * recibe una respuesta pensada para ella y la guía por mensaje directo.
 */
export function CapturaInstagram({ retrasoS }: PropsCaptura) {
    const { cuenta, hilos } = CAPTURA_INSTAGRAM;

    return (
        <MarcoCaptura retrasoS={retrasoS} sx={{ color: ig.texto }}>
            <Box sx={{ textAlign: 'center', fontWeight: 700, py: 1.25, borderBottom: '1px solid', borderColor: ig.borde }}>
                Comentarios
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, p: 2 }}>
                {hilos.map(({ comentario, respuesta }) => (
                    <Box key={comentario.autor} sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                        <Comentario {...comentario} />
                        <Comentario autor={cuenta} {...respuesta} esRespuesta verificado />
                    </Box>
                ))}

                <Box sx={{ alignSelf: 'center', fontSize: letra.chico, fontWeight: 600, color: ig.azul }}>
                    {hilos.length} mensajes directos enviados
                </Box>
            </Box>
        </MarcoCaptura>
    );
}
