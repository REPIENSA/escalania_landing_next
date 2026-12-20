import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { CAPTURAS_AGENTES, type IdAgente } from './equipo.data';

const letra = tamanos.textoCaptura;

/** Panel blanco de app donde va lo que dejó cada agente. */
function Panel({ children }: { children: ReactNode }) {
    return (
        <Box sx={{ bgcolor: 'escalania.fondoClaro', color: 'escalania.textoSobreClaro', borderRadius: tamanos.radios.captura, fontSize: letra.base, overflow: 'hidden' }}>
            {children}
        </Box>
    );
}

function Fila({ children, Icono, color }: { children: ReactNode; Icono: typeof CheckCircleRoundedIcon; color: string }) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 0.75, '& + &': { borderTop: '1px solid', borderColor: 'escalania.bordeSobreClaro' } }}>
            <Icono sx={{ fontSize: 16, color, flexShrink: 0 }} />
            {children}
        </Box>
    );
}

/** La ficha de Lupita: tres hallazgos con check y una empresa descartada. */
function CapturaFicha() {
    const { archivo, hallazgos, descartada } = CAPTURAS_AGENTES.lupita;
    return (
        <Panel>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 1, fontWeight: 600, borderBottom: '1px solid', borderColor: 'escalania.bordeSobreClaro' }}>
                <DescriptionOutlinedIcon sx={{ fontSize: 16 }} />
                {archivo}
            </Box>
            {hallazgos.map((hallazgo) => (
                <Fila key={hallazgo} Icono={CheckCircleRoundedIcon} color={colores.acentoVerde}>
                    {hallazgo}
                </Fila>
            ))}
            <Fila Icono={CancelRoundedIcon} color={colores.acentoRosa}>
                <Box component="span" sx={{ color: 'escalania.textoSecundarioSobreClaro' }}>{descartada}</Box>
            </Fila>
        </Panel>
    );
}

/** El borrador de Emiliano y lo que deja listo. */
function CapturaBorrador() {
    const { asunto, inicio, listos } = CAPTURAS_AGENTES.emiliano;
    return (
        <Box sx={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 1.5, alignItems: 'center' }}>
            <Panel>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 1, fontWeight: 600, borderBottom: '1px solid', borderColor: 'escalania.bordeSobreClaro' }}>
                    <EditOutlinedIcon sx={{ fontSize: 16 }} />
                    {asunto}
                </Box>
                <Box sx={{ px: 1.5, py: 1, color: 'escalania.textoSecundarioSobreClaro' }}>{inicio}</Box>
            </Panel>
            <Panel>
                {listos.map((listo) => (
                    <Fila key={listo} Icono={CheckCircleRoundedIcon} color={colores.acentoVerde}>
                        {listo}
                    </Fila>
                ))}
            </Panel>
        </Box>
    );
}

/** La captura que corresponde a cada agente. */
export function CapturaAgente({ id }: { id: IdAgente }) {
    return id === 'lupita' ? <CapturaFicha /> : <CapturaBorrador />;
}
