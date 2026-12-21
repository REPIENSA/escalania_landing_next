import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import { MarcoCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { colores, coloresApps } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { transicionAparecer } from '@/ui/tema/movimiento';
import { CHAT_GERENTE } from './ejemplo.data';

const wa = coloresApps.whatsapp;
const letra = tamanos.textoCaptura;

/** Una burbuja del chat que entra cuando le toca. Las propias son las de Estrella. */
function Burbuja({ children, hora, visible, propia = false }: { children: ReactNode; hora: string; visible: boolean; propia?: boolean }) {
    return (
        <Box
            sx={{
                alignSelf: propia ? 'flex-end' : 'flex-start',
                maxWidth: '88%',
                px: 1.25,
                pt: 0.75,
                pb: 0.5,
                borderRadius: '8px',
                bgcolor: propia ? wa.burbujaPropia : wa.burbujaAjena,
                boxShadow: wa.sombraBurbuja,
                ...transicionAparecer(visible),
            }}
        >
            {children}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 0.25, mt: 0.25, fontSize: letra.mini, color: wa.textoSecundario }}>
                {hora}
                {propia && <DoneAllIcon sx={{ fontSize: 14, color: wa.visto }} />}
            </Box>
        </Box>
    );
}

/**
 * Segunda escena del caso malo: el WhatsApp con el gerente del local. Estrella
 * le escribe dos mensajes, qué pasó y qué hacer, como en cualquier chat.
 */
export function ChatGerente({ segundo }: { segundo: number }) {
    const visto = (momento: number) => segundo >= momento;
    const escribiendo = CHAT_GERENTE.mensajes.some(({ escribe, momento }) => segundo >= escribe && segundo < momento);
    return (
        <MarcoCaptura sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 2, py: 1.25, bgcolor: wa.cabecera, color: colores.textoSobreOscuro }}>
                <Box sx={{ width: 34, height: 34, borderRadius: '50%', bgcolor: wa.avatar, display: 'grid', placeItems: 'center' }}>
                    <PersonRoundedIcon sx={{ fontSize: 22 }} />
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ fontWeight: 600 }}>{CHAT_GERENTE.contacto}</Box>
                    {/* "escribiendo..." mientras Estrella teclea cada mensaje; "en línea" el resto del tiempo. */}
                    <Box sx={{ fontSize: letra.chico, opacity: 0.8 }}>{escribiendo ? CHAT_GERENTE.escribiendo : CHAT_GERENTE.estado}</Box>
                </Box>
                <MoreVertIcon sx={{ fontSize: 19 }} />
            </Box>

            <Box
                sx={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.75,
                    p: 1.5,
                    bgcolor: wa.fondoChat,
                    backgroundImage: `url(${CHAT_GERENTE.patron})`,
                    backgroundSize: '120px',
                    color: wa.texto,
                }}
            >
                {CHAT_GERENTE.mensajes.map(({ momento, texto, hora }) => (
                    <Burbuja key={momento} visible={visto(momento)} hora={hora} propia>
                        {texto}
                    </Burbuja>
                ))}
            </Box>
        </MarcoCaptura>
    );
}
