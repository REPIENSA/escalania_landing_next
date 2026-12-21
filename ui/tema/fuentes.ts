import { Geist } from 'next/font/google';

/**
 * Una sola familia para todo el sitio: Geist. Es variable, así que el mismo
 * archivo sirve del peso 400 del texto al 900 de las cifras grandes.
 *
 * `variable` expone la fuente como variable CSS; `tipografia.ts` la usa.
 */
export const fuenteGeist = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
    display: 'swap',
});

/**
 * Letra monoespaciada del sistema, solo para el código de la captura del
 * editor. No se usa para datos ni textos del sitio.
 */
export const familiaCodigo = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
