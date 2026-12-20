import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import { colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { LogoTuMarca } from '@/ui/componentes/capturas/LogoTuMarca';
import { CAPTURAS_AGENTES, type IdAgente } from './equipo.data';

const letra = tamanos.textoCaptura;

/** Panel blanco de app donde va lo que dejó cada agente. */
function Panel({ children }: { children: ReactNode }) {
    return (
        <Box
            sx={{
                bgcolor: 'escalania.fondoClaro',
                color: 'escalania.textoSobreClaro',
                borderRadius: tamanos.radios.captura,
                fontSize: letra.base,
                overflow: 'hidden',
            }}
        >
            {children}
        </Box>
    );
}

/** El guion del reel, como documento: gancho, primera toma y cierre. */
function CapturaGuion() {
    const { archivo, filas } = CAPTURAS_AGENTES.guionardo;
    return (
        <Panel>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 1, fontWeight: 600, borderBottom: '1px solid', borderColor: 'escalania.bordeSobreClaro' }}>
                <DescriptionOutlinedIcon sx={{ fontSize: 16 }} />
                {archivo}
            </Box>
            <Box sx={{ display: 'grid', gap: 0.75, p: 1.5 }}>
                {filas.map(({ etiqueta, texto }) => (
                    <Box key={etiqueta}>
                        <Box component="span" sx={{ fontWeight: 700 }}>{etiqueta}: </Box>
                        {texto}
                    </Box>
                ))}
            </Box>
        </Panel>
    );
}

/** Un cuadro del video con el subtítulo pintándose, y los archivos listos. */
function CapturaVideo() {
    const { frase, archivos } = CAPTURAS_AGENTES.videncio;
    return (
        <Box sx={{ display: 'grid', gridTemplateColumns: '96px 1fr', gap: 1.5, alignItems: 'center' }}>
            <Box
                sx={{
                    aspectRatio: '9 / 16',
                    borderRadius: tamanos.radios.icono,
                    bgcolor: 'escalania.fondoOscuro',
                    border: '1px solid',
                    borderColor: 'escalania.bordeSobreOscuro',
                    color: 'escalania.textoSobreOscuro',
                    display: 'grid',
                    placeItems: 'center',
                    textAlign: 'center',
                    px: 1,
                    fontSize: letra.mini,
                    fontWeight: 600,
                }}
            >
                <span>
                    {frase.antes}
                    <Box component="span" sx={{ color: colores.acentoVerde }}>{frase.palabra}</Box>
                    {frase.despues}
                </span>
            </Box>
            <Panel>
                {archivos.map((archivo) => (
                    <Box key={archivo} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 1, '& + &': { borderTop: '1px solid', borderColor: 'escalania.bordeSobreClaro' } }}>
                        <CheckCircleRoundedIcon sx={{ fontSize: 16, color: colores.acentoVerde }} />
                        {archivo}
                    </Box>
                ))}
            </Panel>
        </Box>
    );
}

/** Aviso de publicación en una red, con la cuenta del negocio. */
function CapturaPublicado({ id }: { id: 'ignacio' | 'tito' }) {
    const datos = CAPTURAS_AGENTES[id];
    return (
        <Panel>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 1.25 }}>
                <LogoTuMarca tamano={30} />
                <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ fontWeight: 600 }}>tu_marca en {datos.red}</Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: letra.chico, color: 'escalania.textoSecundarioSobreClaro' }}>
                        <CheckCircleRoundedIcon sx={{ fontSize: 14, color: colores.acentoVerde }} />
                        {datos.estado}
                    </Box>
                </Box>
                <Box sx={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{datos.hora}</Box>
            </Box>
            {'extra' in datos && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 1, borderTop: '1px solid', borderColor: 'escalania.bordeSobreClaro', fontSize: letra.chico }}>
                    <TrendingUpRoundedIcon sx={{ fontSize: 16, color: colores.acentoRosa }} />
                    {datos.extra}
                </Box>
            )}
        </Panel>
    );
}

/** La captura que corresponde a cada agente. */
export function CapturaAgente({ id }: { id: IdAgente }) {
    switch (id) {
        case 'guionardo':
            return <CapturaGuion />;
        case 'videncio':
            return <CapturaVideo />;
        default:
            return <CapturaPublicado id={id} />;
    }
}
