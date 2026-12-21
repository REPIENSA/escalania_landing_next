import { crearImagenParaCompartir, TAMANO_IMAGEN_COMPARTIR } from '@/infrastructure/seo/imagenParaCompartir';
import { PORTADA_AGENTES } from './secciones/portada/portada.data';

/** La imagen que aparece al compartir /agentes. */

export const alt = `Escalania: ${PORTADA_AGENTES.titular}`;
export const size = TAMANO_IMAGEN_COMPARTIR;
export const contentType = 'image/png';

export default function Image() {
    return crearImagenParaCompartir({
        titular: PORTADA_AGENTES.titular,
        linea: 'Conoce a los agentes de IA de Escalania y qué domina cada uno.',
        acento: 'verde',
    });
}
