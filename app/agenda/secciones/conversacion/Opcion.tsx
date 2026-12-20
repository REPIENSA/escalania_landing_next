import type { ReactNode } from 'react';
import { ButtonBase } from '@mui/material';
import { colorAcento, type Acento } from '@/ui/componentes/servicio/acento';
import { curvaSuave } from '@/ui/tema/movimiento';
import { tamanos } from '@/ui/tema/tamanos';

interface PropsOpcion {
    elegida: boolean;
    acento: Acento;
    onClick: () => void;
    /** Alta, como la hoja de un calendario, o en una sola línea. */
    forma: 'hoja' | 'linea';
    children: ReactNode;
}

/** Una opción que se marca y se desmarca: gris en reposo y del acento al elegirla. */
export function Opcion({ elegida, acento, onClick, forma, children }: PropsOpcion) {
    const esHoja = forma === 'hoja';

    return (
        <ButtonBase
            aria-pressed={elegida}
            onClick={onClick}
            sx={{
                flexDirection: 'column',
                px: esHoja ? 0.5 : 2.25,
                py: esHoja ? 1.5 : 0,
                minHeight: 48,
                borderRadius: esHoja ? tamanos.radios.captura : tamanos.radios.boton,
                typography: 'body2',
                fontWeight: 500,
                bgcolor: elegida ? colorAcento(acento) : 'escalania.superficieClara',
                border: '2px solid',
                borderColor: elegida ? 'escalania.textoSobreClaro' : 'transparent',
                transition: `background-color 0.25s ${curvaSuave}, border-color 0.25s ${curvaSuave}`,
                '@media (hover: hover)': { '&:hover': { borderColor: 'escalania.textoSobreClaro' } },
                '&.Mui-focusVisible': { borderColor: 'escalania.textoSobreClaro' },
            }}
        >
            {children}
        </ButtonBase>
    );
}
