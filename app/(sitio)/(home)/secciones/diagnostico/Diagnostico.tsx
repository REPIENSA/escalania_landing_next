import Image from 'next/image';
import { Box, Button, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { tamanos } from '@/ui/tema/tamanos';
import { zoomFoto } from '@/ui/tema/movimiento';
import { ACCION_DEMO } from '@/ui/componentes/acciones.data';
import { DIAGNOSTICO } from './diagnostico.data';

/**
 * La pregunta que duele y la invitación a conversarlo en una demo. Título,
 * subtítulo y botón a la izquierda; una foto a la derecha. En móvil la foto va debajo.
 */
export function Diagnostico() {
    return (
        <Seccion tono="oscuro" id="diagnostico">
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                    alignItems: 'center',
                    gap: { xs: 6, md: 10 },
                }}
            >
                <Box>
                    <Typography variant="h2" sx={{ textWrap: 'balance' }}>
                        {DIAGNOSTICO.titulo}
                    </Typography>
                    <Typography variant="h4" component="p" sx={{ mt: 2, fontWeight: 400 }}>
                        {DIAGNOSTICO.texto}
                    </Typography>
                    <Button href={ACCION_DEMO.href} color="secondary" size="large" sx={{ mt: 5 }}>
                        {ACCION_DEMO.etiqueta}
                    </Button>
                </Box>
                <Box
                    sx={{
                        position: 'relative',
                        aspectRatio: '4 / 3',
                        borderRadius: tamanos.radios.tarjeta,
                        overflow: 'hidden',
                        ...zoomFoto,
                    }}
                >
                    <Image
                        src={DIAGNOSTICO.imagen}
                        alt={DIAGNOSTICO.imagenAlt}
                        fill
                        sizes="(min-width: 900px) 580px, 100vw"
                        quality={90}
                        style={{ objectFit: 'cover' }}
                    />
                </Box>
            </Box>
        </Seccion>
    );
}
