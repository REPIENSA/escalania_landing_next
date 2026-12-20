import { Box } from '@mui/material';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import VideocamOutlinedIcon from '@mui/icons-material/VideocamOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { coloresApps, colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { MarcoCaptura, type PropsCaptura } from './MarcoCaptura';
import { LogoTuMarca } from './LogoTuMarca';
import { CAPTURA_WHATSAPP } from './capturaWhatsapp.data';

const wa = coloresApps.whatsapp;
const letra = tamanos.textoCaptura;

/** Chat de WhatsApp en el que Olivia agenda una cita, con los colores de la app. */
export function CapturaWhatsapp({ retrasoS }: PropsCaptura) {
    return (
        <MarcoCaptura retrasoS={retrasoS}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 2, py: 1.25, bgcolor: wa.cabecera, color: colores.textoSobreOscuro }}>
                {/* Olivia escribe desde el número del negocio: lleva su logotipo. */}
                <Box sx={{ borderRadius: '50%', border: '2px solid', borderColor: wa.avatar }}>
                    <LogoTuMarca tamano={30} />
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ fontWeight: 600 }}>{CAPTURA_WHATSAPP.contacto}</Box>
                    <Box sx={{ fontSize: letra.chico, opacity: 0.8 }}>{CAPTURA_WHATSAPP.estado}</Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1.5, '& svg': { fontSize: 19 } }}>
                    <VideocamOutlinedIcon />
                    <CallOutlinedIcon />
                    <MoreVertIcon />
                </Box>
            </Box>

            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.75,
                    p: 1.5,
                    bgcolor: wa.fondoChat,
                    backgroundImage: `url(${CAPTURA_WHATSAPP.patron})`,
                    backgroundSize: '120px',
                    color: wa.texto,
                }}
            >
                <Box sx={{ alignSelf: 'center', px: 1.25, py: 0.25, borderRadius: '8px', bgcolor: wa.burbujaAjena, boxShadow: wa.sombraBurbuja, fontSize: letra.mini, color: wa.textoSecundario }}>
                    {CAPTURA_WHATSAPP.fecha}
                </Box>

                {CAPTURA_WHATSAPP.mensajes.map((mensaje) => {
                    // En el teléfono del negocio, los mensajes de Olivia son los propios.
                    const esPropio = mensaje.de === 'agente';
                    return (
                        <Box
                            key={mensaje.texto}
                            sx={{
                                alignSelf: esPropio ? 'flex-end' : 'flex-start',
                                maxWidth: '85%',
                                px: 1.25,
                                pt: 0.75,
                                pb: 0.5,
                                borderRadius: '8px',
                                bgcolor: esPropio ? wa.burbujaPropia : wa.burbujaAjena,
                                boxShadow: wa.sombraBurbuja,
                            }}
                        >
                            {mensaje.texto}
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 0.25, mt: 0.25, fontSize: letra.mini, color: wa.textoSecundario }}>
                                {mensaje.hora}
                                {esPropio && <DoneAllIcon sx={{ fontSize: 14, color: wa.visto }} />}
                            </Box>
                        </Box>
                    );
                })}
            </Box>
        </MarcoCaptura>
    );
}
