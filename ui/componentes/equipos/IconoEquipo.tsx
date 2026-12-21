import { Box } from '@mui/material';
import type { SvgIconComponent } from '@mui/icons-material';
import { colorAcento, colorSobreAcento, type Acento } from '@/ui/componentes/servicio/acento';
import { tamanos } from '@/ui/tema/tamanos';

/** El ícono de un equipo sobre un cuadrado de su color, junto a su nombre: en el home y en Nuestros agentes. */
export function IconoEquipo({ Icono, acento }: { Icono: SvgIconComponent; acento: Acento }) {
    return (
        <Box
            aria-hidden="true"
            sx={{
                flexShrink: 0,
                width: tamanos.iconoEquipo.caja,
                height: tamanos.iconoEquipo.caja,
                borderRadius: tamanos.radios.icono,
                display: 'grid',
                placeItems: 'center',
                bgcolor: colorAcento(acento),
                color: colorSobreAcento(acento),
            }}
        >
            <Icono sx={{ fontSize: tamanos.iconoEquipo.glifo }} />
        </Box>
    );
}
