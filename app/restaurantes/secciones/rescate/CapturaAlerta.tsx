import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { coloresApps, colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { CaraAgente } from '@/ui/componentes/agentes/CaraAgente';
import { MarcoCaptura, type PropsCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { ALERTA } from './rescate.data';

const wa = coloresApps.whatsapp;
const letra = tamanos.textoCaptura;

function Burbuja({ children, hora, propia = false }: { children: ReactNode; hora: string; propia?: boolean }) {
    return (
        <Box
            sx={{
                alignSelf: propia ? 'flex-end' : 'flex-start',
                maxWidth: '92%',
                px: 1.25,
                pt: 0.75,
                pb: 0.5,
                borderRadius: '8px',
                bgcolor: propia ? wa.burbujaPropia : wa.burbujaAjena,
                boxShadow: wa.sombraBurbuja,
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

/** El WhatsApp del gerente: Estrella avisa, propone la respuesta y él la aprueba. */
export function CapturaAlerta({ retrasoS }: PropsCaptura) {
    return (
        <MarcoCaptura retrasoS={retrasoS}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 2, py: 1.25, bgcolor: wa.cabecera, color: colores.textoSobreOscuro }}>
                <CaraAgente id="estrella" acento="verde" tamano={34} />
                <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ fontWeight: 600 }}>{ALERTA.contacto}</Box>
                    <Box sx={{ fontSize: letra.chico, opacity: 0.8 }}>{ALERTA.estado}</Box>
                </Box>
                <MoreVertIcon sx={{ fontSize: 19 }} />
            </Box>

            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.75,
                    p: 1.5,
                    bgcolor: wa.fondoChat,
                    backgroundImage: `url(${ALERTA.patron})`,
                    backgroundSize: '120px',
                    color: wa.texto,
                }}
            >
                <Burbuja hora={ALERTA.horaAviso}>{ALERTA.aviso}</Burbuja>
                <Burbuja hora={ALERTA.horaAviso}>
                    <Box sx={{ fontWeight: 600 }}>{ALERTA.propuesta.etiqueta}</Box>
                    {ALERTA.propuesta.texto}
                </Burbuja>
                <Burbuja hora={ALERTA.horaGerente} propia>
                    {ALERTA.gerente}
                </Burbuja>
            </Box>
        </MarcoCaptura>
    );
}
