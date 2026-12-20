import type { Components, Theme } from '@mui/material/styles';
import { tamanos } from '../tamanos';
import { colores } from '../colores';

/**
 * Botones: pastilla sin sombra, con el mismo efecto en todo el sitio.
 *
 * - `color="primary"` (por defecto): negro con texto blanco, para fondos claros.
 * - `color="secondary"`: blanco con texto negro, para fondos oscuros.
 * - `variant="outlined"`: solo borde, del color del texto.
 *
 * Al pasar el mouse, un color de acento llena el botón de a poco, de izquierda
 * a derecha, el texto pasa a negro y entra una flecha. El acento es verde; para
 * rosa, pasar `sx={{ '--relleno': colores.acentoRosa }}`.
 *
 * El botón nunca cambia de tamaño, para no mover a sus vecinos: el texto se
 * corre a la izquierda dentro del botón y la flecha ocupa el margen que deja.
 * Para cambiar el margen lateral se usa `--margen`, no `padding`.
 */

const DURACION = '0.45s';
const CURVA = 'cubic-bezier(0.65, 0, 0.35, 1)';

/** Flecha que entra al pasar el mouse. Se pinta con el color del texto. */
const FLECHA =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M14.29 5.71c-.39.39-.39 1.02 0 1.41L18.17 11H3c-.55 0-1 .45-1 1s.45 1 1 1h15.18l-3.88 3.88c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0l5.59-5.59c.39-.39.39-1.02 0-1.41l-5.6-5.58c-.38-.39-1.02-.39-1.41 0'/%3E%3C/svg%3E\")";

/** Cuánto se corre el texto: la mitad de lo que ocupan la flecha y su separación. */
const CORRIMIENTO = '(var(--flecha) + var(--separacion)) / 2';

/** Relleno, flecha y estado activo, compartidos por los botones con relleno y con borde. */
const efecto = {
    position: 'relative',
    overflow: 'hidden',
    isolation: 'isolate',
    transition: `color ${DURACION} ${CURVA}, border-color ${DURACION} ${CURVA}, padding ${DURACION} ${CURVA}`,

    // Capa de color que crece desde la izquierda.
    '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        zIndex: -1,
        backgroundColor: 'var(--relleno)',
        transform: 'scaleX(0)',
        transformOrigin: 'left',
        transition: `transform ${DURACION} ${CURVA}`,
    },
    // La flecha va siempre pegada al texto, pero su margen negativo hace que no sume ancho.
    '&::after': {
        content: '""',
        flexShrink: 0,
        width: 'var(--flecha)',
        height: 'var(--flecha)',
        marginLeft: 'var(--separacion)',
        marginRight: 'calc(-1 * (var(--flecha) + var(--separacion)))',
        opacity: 0,
        transform: 'translateX(-8px)',
        backgroundColor: 'currentColor',
        mask: `${FLECHA} center / contain no-repeat`,
        transition: `opacity ${DURACION} ${CURVA}, transform ${DURACION} ${CURVA}`,
    },
    '&:hover, &.Mui-focusVisible': {
        color: colores.textoSobreClaro,
        borderColor: 'var(--relleno)',
        // Lo que pierde un lado lo gana el otro: el ancho total no cambia.
        paddingLeft: `calc(var(--margen) - ${CORRIMIENTO})`,
        paddingRight: `calc(var(--margen) + ${CORRIMIENTO})`,
        '&::before': { transform: 'scaleX(1)' },
        '&::after': { opacity: 1, transform: 'translateX(0)' },
    },
    '@media (prefers-reduced-motion: reduce)': {
        transition: 'none',
        '&::before, &::after': { transition: 'none' },
    },
} as const;

export const boton: Components<Theme>['MuiButton'] = {
    defaultProps: {
        variant: 'contained',
        disableElevation: true,
    },
    styleOverrides: {
        root: {
            '--relleno': colores.acentoVerde,
            borderRadius: tamanos.radios.boton,
            minHeight: 52,
            '--margen': '1.6rem',
            '--flecha': '18px',
            '--separacion': '6px',
            paddingInline: 'var(--margen)',
        },
        contained: {
            ...efecto,
            // El fondo propio queda fijo; el relleno lo tapa al pasar el mouse.
            '&.MuiButton-colorPrimary:hover': { backgroundColor: colores.fondoOscuro },
            '&.MuiButton-colorSecondary:hover': { backgroundColor: colores.fondoClaro },
        },
        outlined: {
            ...efecto,
            borderColor: 'currentColor',
            color: 'inherit',
            borderWidth: 1,
            '&:hover': { ...efecto['&:hover, &.Mui-focusVisible'], backgroundColor: 'transparent' },
        },
        text: {
            color: 'inherit',
            paddingInline: '0.75rem',
            '@media (hover: hover)': {
                '&:hover': { backgroundColor: 'transparent', opacity: 0.72 },
            },
        },
        sizeLarge: {
            minHeight: 60,
            fontSize: '1.08rem',
            '--margen': '2.2rem',
            '--flecha': '20px',
            '--separacion': '8px',
            paddingInline: 'var(--margen)',
        },
        sizeSmall: {
            minHeight: 40,
            fontSize: '0.92rem',
            '--margen': '1.3rem',
            '--flecha': '16px',
            '--separacion': '4px',
            paddingInline: 'var(--margen)',
        },
    },
};
