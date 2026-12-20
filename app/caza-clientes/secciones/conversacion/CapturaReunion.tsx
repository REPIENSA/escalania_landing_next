import { Box } from '@mui/material';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import VideocamOutlinedIcon from '@mui/icons-material/VideocamOutlined';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { coloresApps, colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { MarcoCaptura, type PropsCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { REUNION } from './conversacion.data';

const go = coloresApps.google;
const letra = tamanos.textoCaptura;

/** La reunión que aceptó Andrea, con el aspecto de un calendario. */
export function CapturaReunion({ retrasoS }: PropsCaptura) {
    return (
        <MarcoCaptura retrasoS={retrasoS} sx={{ color: go.texto }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1.25, borderBottom: '1px solid', borderColor: go.fondoRespuesta, fontWeight: 500 }}>
                <CalendarMonthOutlinedIcon sx={{ fontSize: 20, color: go.azul }} />
                {REUNION.app}
            </Box>

            <Box sx={{ m: 2, p: 1.75, borderRadius: '10px', bgcolor: go.azul, color: colores.textoSobreOscuro }}>
                <Box sx={{ fontSize: letra.grande, fontWeight: 600 }}>{REUNION.titulo}</Box>
                <Box sx={{ mt: 0.5, fontSize: letra.chico }}>{REUNION.fecha}</Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1, fontSize: letra.chico }}>
                    <VideocamOutlinedIcon sx={{ fontSize: 16 }} />
                    {REUNION.lugar}
                </Box>
            </Box>

            <Box sx={{ px: 2, pb: 2, display: 'grid', gap: 1 }}>
                {REUNION.invitados.map(({ nombre, estado }) => (
                    <Box key={nombre} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box
                            sx={{
                                position: 'relative',
                                width: 28,
                                height: 28,
                                flexShrink: 0,
                                borderRadius: '50%',
                                bgcolor: nombre === 'Tú' ? go.azul : go.verde,
                                color: colores.textoSobreOscuro,
                                display: 'grid',
                                placeItems: 'center',
                                fontWeight: 600,
                            }}
                        >
                            {nombre.charAt(0)}
                            {estado === 'Aceptó' && (
                                <CheckCircleRoundedIcon
                                    sx={{ position: 'absolute', right: -4, bottom: -4, fontSize: 14, color: go.verde, bgcolor: colores.fondoClaro, borderRadius: '50%' }}
                                />
                            )}
                        </Box>
                        <Box>
                            <Box sx={{ fontWeight: 600 }}>{nombre}</Box>
                            <Box sx={{ fontSize: letra.mini, color: go.textoSecundario }}>{estado}</Box>
                        </Box>
                    </Box>
                ))}
            </Box>
        </MarcoCaptura>
    );
}
