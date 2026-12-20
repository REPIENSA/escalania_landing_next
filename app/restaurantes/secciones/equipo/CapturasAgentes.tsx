import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import type { SvgIconComponent } from '@mui/icons-material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ErrorRoundedIcon from '@mui/icons-material/ErrorRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import { Estrellas } from '@/ui/componentes/capturas/CapturaResena';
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

function Fila({ children, Icono, color }: { children: ReactNode; Icono: SvgIconComponent; color: string }) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 0.75, '& + &': { borderTop: '1px solid', borderColor: 'escalania.bordeSobreClaro' } }}>
            <Icono sx={{ fontSize: 16, color, flexShrink: 0 }} />
            {children}
        </Box>
    );
}

/** Una reseña en inglés y la respuesta de Estrella, en el mismo idioma. */
function CapturaRespuesta() {
    const { autor, estrellas, resena, respuesta, estado } = CAPTURAS_AGENTES.estrella;
    return (
        <Panel>
            <Box sx={{ px: 1.5, pt: 1.25, pb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontWeight: 600 }}>
                    {autor}
                    <Estrellas cantidad={estrellas} />
                </Box>
                <Box lang="en">{resena}</Box>
                <Box lang="en" sx={{ mt: 1, px: 1.25, py: 0.75, borderRadius: '8px', bgcolor: 'escalania.superficieClara' }}>
                    {respuesta}
                </Box>
            </Box>
            <Box sx={{ borderTop: '1px solid', borderColor: 'escalania.bordeSobreClaro' }}>
                <Fila Icono={CheckCircleRoundedIcon} color={colores.acentoVerde}>
                    {estado}
                </Fila>
            </Box>
        </Panel>
    );
}

/** El mensaje de los lunes de Calixto: lo bueno, la queja y qué corregir. */
function CapturaInforme() {
    const { titulo, hallazgos, queja, accion } = CAPTURAS_AGENTES.calixto;
    return (
        <Panel>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 1, fontWeight: 600, borderBottom: '1px solid', borderColor: 'escalania.bordeSobreClaro' }}>
                <BarChartRoundedIcon sx={{ fontSize: 16 }} />
                {titulo}
            </Box>
            {hallazgos.map((hallazgo) => (
                <Fila key={hallazgo} Icono={CheckCircleRoundedIcon} color={colores.acentoVerde}>
                    {hallazgo}
                </Fila>
            ))}
            <Fila Icono={ErrorRoundedIcon} color={colores.acentoRosa}>
                {queja}
            </Fila>
            <Box sx={{ px: 1.5, py: 0.75, fontWeight: 600, bgcolor: 'escalania.superficieClara' }}>{accion}</Box>
        </Panel>
    );
}

/** La captura que corresponde a cada agente. */
export function CapturaAgente({ id }: { id: IdAgente }) {
    return id === 'estrella' ? <CapturaRespuesta /> : <CapturaInforme />;
}
