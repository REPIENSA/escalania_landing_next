/**
 * El color propio de cada página de servicio: Fábrica de Reels y 5 Estrellas
 * son verdes y Caza Clientes es rosa. Solo existen estos dos acentos.
 */
export type Acento = 'verde' | 'rosa';

/** El acento como color del tema, para usarlo en `sx`. */
export function colorAcento(acento: Acento) {
    return acento === 'verde' ? 'escalania.acentoVerde' : 'escalania.acentoRosa';
}

/** Ícono sobre un círculo del acento: negro sobre verde, blanco sobre rosa. */
export function colorSobreAcento(acento: Acento) {
    return acento === 'verde' ? 'escalania.textoSobreClaro' : 'escalania.textoSobreOscuro';
}
