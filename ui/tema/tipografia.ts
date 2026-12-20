import type { TypographyVariantsOptions } from '@mui/material/styles';

/**
 * Tamaños responsive con `clamp()`: crecen con el ancho de la pantalla entre
 * un mínimo y un máximo, sin escribir un breakpoint por cada variante.
 *
 * `titular` es el gigante de la portada, de lado a lado de la pantalla.
 * `cifra` es para los números grandes en fila.
 */
export const tipografia: TypographyVariantsOptions = {
    fontFamily: 'var(--font-geist-sans), Arial, sans-serif',

    titular: {
        fontWeight: 800,
        fontSize: 'clamp(2.3rem, 6.1vw, 6.6rem)',
        lineHeight: '1',
    },

    cifra: {
        fontWeight: 900,
        fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
        lineHeight: 'normal',
        fontVariantNumeric: 'tabular-nums',
    },

    h1: {
        fontWeight: 800,
        fontSize: 'clamp(2rem, 4.8vw, 4rem)',
        lineHeight: 'normal',
    },
    h2: {
        fontWeight: 800,
        fontSize: 'clamp(2.1rem, 4.6vw, 3.75rem)',
        lineHeight: 'normal',
    },
    h3: {
        fontWeight: 700,
        fontSize: 'clamp(1.5rem, 2.4vw, 2.1rem)',
        lineHeight: 'normal',
    },
    h4: {
        fontWeight: 600,
        fontSize: 'clamp(1.25rem, 1.7vw, 1.5rem)',
        lineHeight: 'normal',
    },
    h5: { fontWeight: 600, fontSize: '1.2rem', lineHeight: 'normal' },
    h6: { fontWeight: 600, fontSize: '1.05rem', lineHeight: 'normal' },

    body1: { fontSize: 'clamp(1.05rem, 1.25vw, 1.2rem)', lineHeight: 1.55 },
    body2: { fontSize: '1rem', lineHeight: 1.55 },

    button: { fontWeight: 600, fontSize: '1rem', textTransform: 'none' },
};
