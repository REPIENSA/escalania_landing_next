import Image from 'next/image';
import { Box, Typography } from '@mui/material';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import { tamanos } from '@/ui/tema/tamanos';
import { zoomFoto } from '@/ui/tema/movimiento';
import { colorBorde, colorSecundario, type TonoSeccion } from './Seccion';

export interface DatosFoto {
    /** Ruta en public/. Vacía mientras la foto no llega: se muestra un recuadro que la pide. */
    src?: string;
    /** Qué muestra la foto. Se usa como texto alternativo y en el recuadro de espera. */
    descripcion: string;
}

interface PropsFoto extends DatosFoto {
    tono: TonoSeccion;
    /** `sizes` de next/image según el ancho que ocupa la foto. */
    sizes?: string;
}

/**
 * Foto en 4:3 con esquinas redondeadas y zoom lento al pasar el mouse.
 *
 * Si todavía no hay archivo, dibuja un recuadro con borde punteado que dice
 * qué foto va ahí, para que nadie la olvide antes de publicar.
 */
export function Foto({ src, descripcion, tono, sizes = '(min-width: 900px) 580px, 100vw' }: PropsFoto) {
    const marco = {
        position: 'relative',
        aspectRatio: '4 / 3',
        borderRadius: tamanos.radios.tarjeta,
        overflow: 'hidden',
    } as const;

    if (!src) {
        return (
            <Box
                sx={{
                    ...marco,
                    display: 'grid',
                    placeItems: 'center',
                    textAlign: 'center',
                    p: 3,
                    border: '2px dashed',
                    borderColor: colorBorde(tono),
                    color: colorSecundario(tono),
                }}
            >
                <Box>
                    <PhotoCameraOutlinedIcon aria-hidden="true" sx={{ fontSize: 40 }} />
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        Foto pendiente (4:3): {descripcion}
                    </Typography>
                </Box>
            </Box>
        );
    }

    return (
        <Box sx={{ ...marco, ...zoomFoto }}>
            <Image src={src} alt={descripcion} fill sizes={sizes} quality={90} style={{ objectFit: 'cover' }} />
        </Box>
    );
}
