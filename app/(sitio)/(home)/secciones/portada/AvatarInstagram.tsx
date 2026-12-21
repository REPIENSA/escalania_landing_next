import Image from 'next/image';
import { Box } from '@mui/material';
import { coloresApps, colores } from '@/ui/tema/colores';
import { LogoTuMarca } from '@/ui/componentes/capturas/LogoTuMarca';

const ig = coloresApps.instagram;

interface PropsAvatarInstagram {
    /** Foto de perfil. Sin foto, se muestra el logotipo de la cuenta del negocio. */
    foto?: string;
    /** Tamaño total, anillo incluido. */
    tamano?: number;
    /** Muestra el anillo de colores de las historias. Solo lo lleva la cuenta del negocio. */
    conHistoria?: boolean;
}

/** Foto de perfil de un comentario de Instagram. */
export function AvatarInstagram({ foto, tamano = 34, conHistoria = false }: PropsAvatarInstagram) {
    const contenido = foto ? (
        <Box sx={{ position: 'relative', width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden' }}>
            <Image src={foto} alt="" fill sizes={`${tamano}px`} style={{ objectFit: 'cover' }} />
        </Box>
    ) : (
        <LogoTuMarca tamano={conHistoria ? tamano - 8 : tamano} />
    );

    if (!conHistoria) {
        return <Box sx={{ flexShrink: 0, width: tamano, height: tamano }}>{contenido}</Box>;
    }

    return (
        <Box sx={{ flexShrink: 0, width: tamano, height: tamano, borderRadius: '50%', p: '2px', background: ig.anillo }}>
            <Box sx={{ width: '100%', height: '100%', borderRadius: '50%', bgcolor: colores.fondoClaro, p: '2px' }}>{contenido}</Box>
        </Box>
    );
}
