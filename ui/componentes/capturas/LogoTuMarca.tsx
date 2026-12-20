import { Box } from '@mui/material';
import { colores } from '@/ui/tema/colores';

/**
 * Logotipo de ejemplo del negocio cliente ("tu_marca"): monograma blanco
 * sobre negro con un punto verde. Es la foto de perfil del negocio en las
 * capturas de Instagram y de WhatsApp, para que se vea que es la misma marca.
 */
export function LogoTuMarca({ tamano = 28 }: { tamano?: number }) {
    return (
        <Box
            sx={{
                position: 'relative',
                width: tamano,
                height: tamano,
                flexShrink: 0,
                borderRadius: '50%',
                bgcolor: colores.fondoOscuro,
                color: colores.textoSobreOscuro,
                display: 'grid',
                placeItems: 'center',
                fontWeight: 900,
                fontSize: tamano * 0.4,
            }}
        >
            tm
            <Box sx={{ position: 'absolute', top: '22%', right: '22%', width: tamano * 0.14, height: tamano * 0.14, borderRadius: '50%', bgcolor: colores.acentoVerde }} />
        </Box>
    );
}
