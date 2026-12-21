import { Box } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { TarjetaAgente } from '@/ui/componentes/agentes/TarjetaAgente';
import { AGENTES, EQUIPO } from './equipo.data';

/** El equipo: Lupita y Emiliano, presentados como personas: cara, nombre, oficio y talento, como en Fábrica de Reels. */
export function Equipo() {
    return (
        <Seccion tono="oscuro" id="equipo">
            <EncabezadoSeccion tono="oscuro" titulo={EQUIPO.titulo} texto={EQUIPO.texto} textoDestacado />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: { xs: 2, md: 3 } }}>
                {AGENTES.map((agente) => (
                    <TarjetaAgente key={agente.id} {...agente} amplia />
                ))}
            </Box>
        </Seccion>
    );
}
