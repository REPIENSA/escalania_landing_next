'use client';

import { createTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';
import { colores, tonos, type RolColor } from './colores';
import { tipografia } from './tipografia';
import { boton } from './componentes/boton';
import { paletaMarca } from './legado';

declare module '@mui/material/styles' {
    interface Palette {
        /** Roles de color del diseño nuevo. En `sx`: `bgcolor: 'escalania.fondoOscuro'`. */
        escalania: Record<RolColor, string>;
        /** Paleta anterior, solo para páginas sin migrar. Ver `legado.ts`. */
        marca: {
            principal: string;
            secundario: string;
            acento: string;
            fondo1: string;
            fondo2: string;
            fondo3: string;
        };
    }
    interface PaletteOptions {
        escalania?: Record<RolColor, string>;
        marca?: Partial<Palette['marca']>;
    }
    interface TypographyVariants {
        titular: CSSProperties;
        cifra: CSSProperties;
    }
    interface TypographyVariantsOptions {
        titular?: CSSProperties;
        cifra?: CSSProperties;
    }
}

declare module '@mui/material/Typography' {
    interface TypographyPropsVariantOverrides {
        titular: true;
        cifra: true;
    }
}

/**
 * El tema de MUI: junta colores, tipografía y componentes en un solo objeto.
 *
 * Este archivo es 'use client' porque el tema lleva funciones y solo puede
 * vivir del lado del cliente. Por eso los componentes importan los colores,
 * tamaños y movimientos desde su archivo (`@/ui/tema/tamanos`), no desde aquí.
 */
export const tema = createTheme({
    palette: {
        primary: { main: tonos.negro, contrastText: tonos.blanco, dark: tonos.gris700 },
        secondary: { main: tonos.blanco, contrastText: tonos.negro, dark: tonos.gris300 },
        success: { main: tonos.verde },
        text: {
            primary: colores.textoSobreClaro,
            secondary: colores.textoSecundarioSobreClaro,
        },
        background: { default: colores.fondoClaro, paper: colores.fondoClaro },
        divider: colores.bordeSobreClaro,
        escalania: { ...colores },
        marca: {
            principal: paletaMarca.principal,
            secundario: paletaMarca.secundario,
            acento: paletaMarca.acento,
            fondo1: paletaMarca.fondo1,
            fondo2: paletaMarca.fondo2,
            fondo3: paletaMarca.fondo3,
        },
    },
    typography: tipografia,
    components: {
        MuiButton: boton,
        MuiTypography: {
            defaultProps: {
                variantMapping: { titular: 'h1', cifra: 'p' },
            },
        },
    },
});
