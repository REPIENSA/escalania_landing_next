import { Box } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { TarjetaAgente } from '@/ui/componentes/agentes/TarjetaAgente';
import { CapturaAgente } from './CapturasAgentes';
import { AGENTES, EQUIPO } from './equipo.data';

/**
 * El equipo: los agentes, cada uno con la captura de lo que deja hecho.
 * Tarjetas en fila en escritorio, de dos en dos en tablet y una debajo de
 * otra en móvil.
 */
export function Equipo() {
    return (
        <Seccion tono="oscuro" id="equipo">
            <EncabezadoSeccion tono="oscuro" titulo={EQUIPO.titulo} texto={EQUIPO.texto} textoDestacado />

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
                    gap: { xs: 2, md: 3 },
                }}
            >
                {AGENTES.map((agente) => (
                    <TarjetaAgente key={agente.id} {...agente}>
                        <CapturaAgente id={agente.id} />
                    </TarjetaAgente>
                ))}
            </Box>
        </Seccion>
    );
}
