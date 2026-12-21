import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import MarkEmailUnreadOutlinedIcon from '@mui/icons-material/MarkEmailUnreadOutlined';
import ReplyOutlinedIcon from '@mui/icons-material/ReplyOutlined';
import { coloresApps, colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { MarcoCaptura, type PropsCaptura } from './MarcoCaptura';

const gm = coloresApps.gmail;
const letra = tamanos.textoCaptura;

export interface DatosCorreo {
    asunto: string;
    /** Quien envía. Su inicial va en el círculo de la foto de perfil. */
    remitente: string;
    para: string;
    hora: string;
    /** Carpeta de Gmail: "Enviados", "Recibidos". */
    carpeta: string;
}

interface PropsCapturaCorreo extends PropsCaptura, DatosCorreo {
    /** El cuerpo del correo. Puede llevar marcas propias, como números de referencia. */
    children: ReactNode;
    /** Lo que va al pie en lugar del botón "Responder", como el aviso de un borrador listo. */
    pie?: ReactNode;
    /** Estilos del marco, por ejemplo para que llene el alto de su celda. El cuerpo crece y el pie queda abajo. */
    sx?: SxProps<Theme>;
}

/**
 * Un correo abierto con el aspecto de Gmail: franja de colores, barra de
 * herramientas, asunto, remitente y cuerpo. El cuerpo llega como children
 * para que cada página lo arme a su manera.
 */
export function CapturaCorreo({ asunto, remitente, para, hora, carpeta, retrasoS, children, pie, sx }: PropsCapturaCorreo) {
    return (
        <MarcoCaptura retrasoS={retrasoS} sx={[{ color: gm.texto, display: 'flex', flexDirection: 'column' }, ...(Array.isArray(sx) ? sx : [sx])]}>
            {/* Franja de cuatro colores arriba: la pista visual de que es Gmail. */}
            <Box sx={{ display: 'flex', height: 4 }}>
                {[gm.azul, gm.rojo, gm.amarillo, gm.verde].map((color) => (
                    <Box key={color} sx={{ flex: 1, bgcolor: color }} />
                ))}
            </Box>

            <Box sx={{ display: 'flex', gap: 2, px: 2, py: 1, bgcolor: gm.fondo, color: gm.textoSecundario, '& svg': { fontSize: 18 } }}>
                <ArchiveOutlinedIcon />
                <DeleteOutlinedIcon />
                <MarkEmailUnreadOutlinedIcon />
            </Box>

            <Box sx={{ px: 2, pt: 1.5, pb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                    <Box sx={{ fontSize: letra.grande, fontWeight: 500 }}>{asunto}</Box>
                    <Box sx={{ fontSize: letra.mini, color: gm.textoSecundario, bgcolor: gm.fondo, borderRadius: '4px', px: 0.75, py: 0.125 }}>
                        {carpeta}
                    </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                    <Box
                        sx={{
                            width: 28,
                            height: 28,
                            flexShrink: 0,
                            borderRadius: '50%',
                            bgcolor: gm.azul,
                            color: colores.textoSobreOscuro,
                            display: 'grid',
                            placeItems: 'center',
                            fontWeight: 600,
                        }}
                    >
                        {remitente.charAt(0)}
                    </Box>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Box sx={{ fontWeight: 600 }}>{remitente}</Box>
                        <Box sx={{ fontSize: letra.chico, color: gm.textoSecundario, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            para {para}
                        </Box>
                    </Box>
                    <Box sx={{ fontSize: letra.chico, color: gm.textoSecundario, whiteSpace: 'nowrap' }}>{hora}</Box>
                </Box>
            </Box>

            <Box sx={{ px: 2, pt: 0.5, pb: 2, flexGrow: 1 }}>{children}</Box>

            <Box sx={{ display: 'flex', px: 2, pb: 2 }}>
                {pie ?? (
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                            px: 1.5,
                            py: 0.5,
                            border: '1px solid',
                            borderColor: gm.borde,
                            borderRadius: tamanos.radios.boton,
                            fontSize: letra.chico,
                            fontWeight: 500,
                        }}
                    >
                        <ReplyOutlinedIcon sx={{ fontSize: 16 }} />
                        Responder
                    </Box>
                )}
            </Box>
        </MarcoCaptura>
    );
}
