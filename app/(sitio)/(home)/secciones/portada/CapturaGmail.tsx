import { Box } from '@mui/material';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import MarkEmailUnreadOutlinedIcon from '@mui/icons-material/MarkEmailUnreadOutlined';
import ReplyOutlinedIcon from '@mui/icons-material/ReplyOutlined';
import ForwardOutlinedIcon from '@mui/icons-material/ForwardOutlined';
import { coloresApps, colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { MarcoCaptura, type PropsCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { CAPTURA_GMAIL } from './portada.data';

const gm = coloresApps.gmail;
const letra = tamanos.textoCaptura;

const ACCIONES_PIE = [
    { etiqueta: 'Responder', Icono: ReplyOutlinedIcon },
    { etiqueta: 'Reenviar', Icono: ForwardOutlinedIcon },
];

/** Correo de prospección ya enviado, con el aspecto de Gmail. */
export function CapturaGmail({ retrasoS }: PropsCaptura) {
    return (
        <MarcoCaptura retrasoS={retrasoS} sx={{ color: gm.texto }}>
            {/* Franja de cuatro colores arriba: la pista visual de que es Gmail. */}
            <Box sx={{ display: 'flex', height: 4 }}>
                {[gm.azul, gm.rojo, gm.amarillo, gm.verde].map((color) => (
                    <Box key={color} sx={{ flex: 1, bgcolor: color }} />
                ))}
            </Box>

            {/* Barra de herramientas: archivar, eliminar y marcar como no leído. */}
            <Box sx={{ display: 'flex', gap: 2, px: 2, py: 1, bgcolor: gm.fondo, color: gm.textoSecundario, '& svg': { fontSize: 18 } }}>
                <ArchiveOutlinedIcon />
                <DeleteOutlinedIcon />
                <MarkEmailUnreadOutlinedIcon />
            </Box>

            <Box sx={{ px: 2, pt: 1.5, pb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                    <Box sx={{ fontSize: letra.grande, fontWeight: 500 }}>{CAPTURA_GMAIL.asunto}</Box>
                    <Box sx={{ fontSize: letra.mini, color: gm.textoSecundario, bgcolor: gm.fondo, borderRadius: '4px', px: 0.75, py: 0.125 }}>
                        {CAPTURA_GMAIL.carpeta}
                    </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                    <Box sx={{ width: 28, height: 28, borderRadius: '50%', bgcolor: gm.azul, color: colores.textoSobreOscuro, display: 'grid', placeItems: 'center', fontWeight: 600 }}>
                        {CAPTURA_GMAIL.remitente.charAt(0)}
                    </Box>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Box sx={{ fontWeight: 600 }}>{CAPTURA_GMAIL.remitente}</Box>
                        <Box sx={{ fontSize: letra.chico, color: gm.textoSecundario, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            para {CAPTURA_GMAIL.para}
                        </Box>
                    </Box>
                    <Box sx={{ fontSize: letra.chico, color: gm.textoSecundario, whiteSpace: 'nowrap' }}>{CAPTURA_GMAIL.hora}</Box>
                </Box>
            </Box>

            <Box sx={{ px: 2, pt: 0.5, pb: 1.5 }}>{CAPTURA_GMAIL.cuerpo}</Box>

            <Box sx={{ display: 'flex', gap: 1, px: 2, pb: 2 }}>
                {ACCIONES_PIE.map(({ etiqueta, Icono }) => (
                    <Box
                        key={etiqueta}
                        sx={{ display: 'flex', alignItems: 'center', gap: 0.5, px: 1.5, py: 0.5, border: '1px solid', borderColor: gm.borde, borderRadius: tamanos.radios.boton, fontSize: letra.chico, fontWeight: 500 }}
                    >
                        <Icono sx={{ fontSize: 16 }} />
                        {etiqueta}
                    </Box>
                ))}
            </Box>
        </MarcoCaptura>
    );
}
