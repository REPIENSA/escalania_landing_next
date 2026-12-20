import { Box } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { TarjetaAgente } from '@/ui/componentes/agentes/TarjetaAgente';
import { CapturaAgente } from './CapturasAgentes';
import { AGENTES, EQUIPO } from './equipo.data';

/** El equipo: Estrella y Calixto, cada uno con la captura de lo que deja hecho. */
export function Equipo() {
    return (
        <Seccion tono="oscuro" id="equipo">
            <EncabezadoSeccion tono="oscuro" titulo={EQUIPO.titulo} texto={EQUIPO.texto} textoDestacado />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: { xs: 2, md: 3 } }}>
                {AGENTES.map((agente) => (
                    <TarjetaAgente key={agente.id} {...agente} amplia>
                        <CapturaAgente id={agente.id} />
                    </TarjetaAgente>
                ))}
            </Box>
        </Seccion>
    );
}
