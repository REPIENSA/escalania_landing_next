import { Box } from '@mui/material';
import { coloresApps } from '@/ui/tema/colores';
import { familiaCodigo } from '@/ui/tema/fuentes';
import { tamanos } from '@/ui/tema/tamanos';
import { animacionCursor } from '@/ui/tema/movimiento';
import { MarcoCaptura, type PropsCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { CAPTURA_EDITOR, type TipoCodigo } from './portada.data';

const ed = coloresApps.editor;

const COLOR_POR_TIPO: Record<TipoCodigo, string> = {
    texto: ed.texto,
    comentario: ed.comentario,
    palabraClave: ed.palabraClave,
    funcion: ed.funcion,
    tipo: ed.tipo,
    variable: ed.variable,
    cadena: ed.cadena,
};

/**
 * Un editor de código oscuro con la función de agenda que Olivia hoy resuelve
 * conversando. Es el "antes" de la historia: quince años escribiendo esto.
 */
export function CapturaEditor({ retrasoS }: PropsCaptura) {
    const ultima = CAPTURA_EDITOR.lineas.length - 1;

    return (
        <MarcoCaptura
            retrasoS={retrasoS}
            sx={{ bgcolor: ed.fondo, color: ed.texto, height: '100%', display: 'flex', flexDirection: 'column' }}
        >
            {/* Barra de la ventana: los tres botones y el nombre del archivo. */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1.25, bgcolor: ed.barra }}>
                {[ed.cerrar, ed.minimizar, ed.ampliar].map((color) => (
                    <Box key={color} sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: color }} />
                ))}
                <Box sx={{ ml: 1.5, fontSize: tamanos.textoCaptura.chico, color: ed.numeroLinea }}>{CAPTURA_EDITOR.archivo}</Box>
            </Box>

            <Box
                component="pre"
                sx={{
                    flexGrow: 1,
                    m: 0,
                    py: 2,
                    pr: 2,
                    fontFamily: familiaCodigo,
                    fontSize: tamanos.textoCaptura.chico,
                    lineHeight: 1.75,
                    overflowX: 'auto',
                }}
            >
                {CAPTURA_EDITOR.lineas.map((linea, indice) => (
                    <Box key={indice} sx={{ display: 'flex' }}>
                        <Box
                            component="span"
                            sx={{ width: 36, flexShrink: 0, textAlign: 'right', pr: 2, color: ed.numeroLinea, userSelect: 'none' }}
                        >
                            {indice + 1}
                        </Box>
                        <Box component="span" sx={{ whiteSpace: 'pre' }}>
                            {linea.map(([tipo, texto], parte) => (
                                <Box component="span" key={parte} sx={{ color: COLOR_POR_TIPO[tipo] }}>
                                    {texto}
                                </Box>
                            ))}
                            {indice === ultima && (
                                <Box
                                    component="span"
                                    sx={{
                                        display: 'inline-block',
                                        width: '0.55em',
                                        height: '1.1em',
                                        ml: 0.25,
                                        verticalAlign: 'text-bottom',
                                        bgcolor: ed.cursor,
                                        ...animacionCursor,
                                    }}
                                />
                            )}
                        </Box>
                    </Box>
                ))}
            </Box>
        </MarcoCaptura>
    );
}
