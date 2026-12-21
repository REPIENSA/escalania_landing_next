import { crearImagenParaCompartir, TAMANO_IMAGEN_COMPARTIR } from '@/infrastructure/seo/imagenParaCompartir';
import { PORTADA_NOSOTROS } from './secciones/portada/portada.data';

/** La imagen que aparece al compartir /nosotros. */

export const alt = `Escalania: ${PORTADA_NOSOTROS.titular}`;
export const size = TAMANO_IMAGEN_COMPARTIR;
export const contentType = 'image/png';

export default function Image() {
    return crearImagenParaCompartir({
        titular: PORTADA_NOSOTROS.titular,
        linea: 'Empresa de software en Perú desde 2011. Hoy, agentes de IA.',
        acento: 'verde',
    });
}
