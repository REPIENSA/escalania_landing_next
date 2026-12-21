import { crearImagenParaCompartir, TAMANO_IMAGEN_COMPARTIR } from '@/infrastructure/seo/imagenParaCompartir';
import { PORTADA_ESTRELLAS } from './secciones/portada/portada.data';

/** La imagen que aparece al compartir /restaurantes. */

export const alt = `${PORTADA_ESTRELLAS.producto}: ${PORTADA_ESTRELLAS.titular}`;
export const size = TAMANO_IMAGEN_COMPARTIR;
export const contentType = 'image/png';

export default function Image() {
    return crearImagenParaCompartir({
        producto: PORTADA_ESTRELLAS.producto,
        titular: PORTADA_ESTRELLAS.titular,
        linea: 'Más reseñas para tu restaurante y todas respondidas.',
        acento: 'verde',
    });
}
