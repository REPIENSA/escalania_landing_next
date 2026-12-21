import { crearImagenParaCompartir, TAMANO_IMAGEN_COMPARTIR } from '@/infrastructure/seo/imagenParaCompartir';
import { PORTADA_CAZADOR } from './secciones/portada/portada.data';

/** La imagen que aparece al compartir /caza-clientes. */

export const alt = `${PORTADA_CAZADOR.producto}: ${PORTADA_CAZADOR.titular}`;
export const size = TAMANO_IMAGEN_COMPARTIR;
export const contentType = 'image/png';

export default function Image() {
    return crearImagenParaCompartir({
        producto: PORTADA_CAZADOR.producto,
        titular: PORTADA_CAZADOR.titular,
        linea: 'Correos personales a las empresas que quieres como cliente.',
        acento: 'rosa',
    });
}
