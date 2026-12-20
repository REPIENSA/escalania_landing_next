import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { colores } from '@/ui/tema/colores';
import type { Acento } from '@/ui/componentes/servicio/acento';

/** Los ocho agentes con cara: cuatro de Fábrica de Reels, dos de Caza Clientes y dos de 5 Estrellas. */
export type IdCara = 'lupita' | 'emiliano' | 'guionardo' | 'videncio' | 'ignacio' | 'tito' | 'estrella' | 'calixto';

/** Rasgos en blanco y pupilas en negro, sobre el acento de cada agente. */
const R = colores.textoSobreOscuro;
const P = colores.fondoOscuro;
const trazo = { fill: 'none', stroke: R, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/**
 * Los rasgos de cada cara, dibujados por Paul en una caja de 160 × 160.
 * Solo cambian los colores: el fondo es el acento del agente.
 */
const RASGOS: Record<IdCara, (fondo: string) => ReactNode> = {
    // Lupita, la investigadora: anteojos redondos que la ayudan a ver lo que otros no ven.
    lupita: () => (
        <>
            <circle cx="52" cy="80" r="24" fill={R} />
            <circle cx="52" cy="80" r="10" fill={P} />
            <circle cx="108" cy="80" r="24" fill={R} />
            <circle cx="108" cy="80" r="10" fill={P} />
            <path d="M71.7 54.8 A32 32 0 1 0 71.7 105.2" {...trazo} strokeWidth={5} />
            <path d="M88.3 54.8 A32 32 0 1 1 88.3 105.2" {...trazo} strokeWidth={5} />
            <path d="M71.7 54.8 Q80 45.8 88.3 54.8" {...trazo} strokeWidth={5} />
            <path d="M21.9 69.1 L9 66.1" {...trazo} strokeWidth={5} />
            <path d="M138.1 69.1 L151 66.1" {...trazo} strokeWidth={5} />
            <rect x="66" y="128" width="28" height="9" rx="4.5" fill={R} />
        </>
    ),
    // Emiliano, el redactor: párpados a media asta, concentrado, y media sonrisa.
    emiliano: (fondo) => (
        <>
            <circle cx="52" cy="80" r="24" fill={R} />
            <circle cx="59" cy="86" r="10" fill={P} />
            <circle cx="108" cy="80" r="24" fill={R} />
            <circle cx="115" cy="86" r="10" fill={P} />
            <rect x="26" y="54" width="52" height="26" fill={fondo} />
            <rect x="82" y="54" width="52" height="26" fill={fondo} />
            <path d="M28 80 H76" {...trazo} strokeWidth={7} />
            <path d="M84 80 H132" {...trazo} strokeWidth={7} />
            <path d="M62 124 Q82 134 102 118" {...trazo} strokeWidth={9} />
        </>
    ),
    guionardo: () => (
        <>
            <circle cx="52" cy="80" r="24" fill={R} />
            <circle cx="45" cy="71" r="10" fill={P} />
            <circle cx="108" cy="80" r="24" fill={R} />
            <circle cx="101" cy="71" r="10" fill={P} />
            <path d="M88 42 L130 33" {...trazo} strokeWidth={9} />
            <path d="M42 126 Q58 102 80 112 Q102 102 118 126 Q100 134 80 127 Q60 134 42 126 Z" fill={R} />
        </>
    ),
    videncio: () => (
        <>
            <path d="M14 50 A80 80 0 0 1 146 50" {...trazo} strokeWidth={7} />
            <rect x="5" y="38" width="18" height="40" rx="9" fill={R} />
            <rect x="137" y="38" width="18" height="40" rx="9" fill={R} />
            <circle cx="52" cy="80" r="24" fill={R} />
            <circle cx="52" cy="88" r="10" fill={P} />
            <circle cx="108" cy="80" r="24" fill={R} />
            <circle cx="108" cy="88" r="10" fill={P} />
            <rect x="66" y="126" width="28" height="9" rx="4.5" fill={R} />
        </>
    ),
    ignacio: () => (
        <>
            <circle cx="52" cy="80" r="24" fill={R} />
            <circle cx="52" cy="80" r="10" fill={P} />
            <circle cx="108" cy="80" r="24" fill={R} />
            <circle cx="108" cy="80" r="10" fill={P} />
            <circle cx="56" cy="76" r="3.5" fill={R} />
            <circle cx="112" cy="76" r="3.5" fill={R} />
            <path d="M58 116 H102 A22 22 0 0 1 58 116 Z" fill={R} />
        </>
    ),
    tito: () => (
        <>
            <circle cx="52" cy="80" r="24" fill={R} />
            <circle cx="55" cy="82" r="10" fill={P} />
            <path d="M84 82 Q108 64 132 82" {...trazo} strokeWidth={10} />
            <path d="M46 112 H114 Q114 140 80 140 Q46 140 46 112 Z" fill={R} />
        </>
    ),
    // Estrella, la que cuida la reputación: pestañas, una estrella en la frente y sonrisa amplia.
    estrella: () => (
        <>
            <circle cx="52" cy="80" r="24" fill={R} />
            <circle cx="59" cy="78" r="10" fill={P} />
            <circle cx="108" cy="80" r="24" fill={R} />
            <circle cx="115" cy="78" r="10" fill={P} />
            <path d="M31 63 L23 55" {...trazo} strokeWidth={5} />
            <path d="M38 58 L33 48" {...trazo} strokeWidth={5} />
            <path d="M129 63 L137 55" {...trazo} strokeWidth={5} />
            <path d="M122 58 L127 48" {...trazo} strokeWidth={5} />
            <path
                d="M80 15 L85.3 25.7 L97.1 27.4 L88.6 35.7 L90.6 47.4 L80 41.9 L69.4 47.4 L71.4 35.7 L62.9 27.4 L74.7 25.7 Z"
                {...trazo}
                fill={R}
                strokeWidth={3}
            />
            <path d="M60 118 Q80 136 100 118" {...trazo} strokeWidth={9} />
        </>
    ),
    // Calixto, el analista: monóculo con su cordón y corbata de moño.
    calixto: () => (
        <>
            <circle cx="52" cy="80" r="24" fill={R} />
            <circle cx="52" cy="84" r="10" fill={P} />
            <circle cx="108" cy="80" r="24" fill={R} />
            <circle cx="108" cy="84" r="10" fill={P} />
            <circle cx="108" cy="80" r="31" {...trazo} strokeWidth={5} />
            <path d="M131 101 Q143 118 134 136" {...trazo} strokeWidth={3.5} />
            <path d="M68 113 Q80 121 92 113" {...trazo} strokeWidth={8} />
            <path d="M78 141 L61 131 Q57 141 61 151 Z" {...trazo} fill={R} strokeWidth={3} />
            <path d="M82 141 L99 131 Q103 141 99 151 Z" {...trazo} fill={R} strokeWidth={3} />
            <rect x="74" y="135" width="12" height="12" rx="4" fill={R} />
        </>
    ),
};

interface PropsCaraAgente {
    id: IdCara;
    /** Color de fondo de la cara: el acento del agente. */
    acento: Acento;
    /** Lado en píxeles. */
    tamano?: number;
    /** Para animarla desde la tarjeta, como el rebote al pasar el mouse. */
    className?: string;
    sx?: SxProps<Theme>;
}

/**
 * La cara de un agente: un cuadrado redondeado del color de su acento, con
 * ojos y boca en blanco y pupilas en negro. Es decorativa: el nombre del
 * agente siempre va escrito al lado.
 */
export function CaraAgente({ id, acento, tamano = 56, className, sx }: PropsCaraAgente) {
    const fondo = acento === 'verde' ? colores.acentoVerde : colores.acentoRosa;

    return (
        <Box
            component="svg"
            className={className}
            viewBox="0 0 160 160"
            aria-hidden="true"
            sx={[{ width: tamano, height: tamano, display: 'block', flexShrink: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}
        >
            <rect width="160" height="160" rx="36" fill={fondo} />
            {RASGOS[id](fondo)}
        </Box>
    );
}
