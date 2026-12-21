import { coloresIlustracion as ci } from '@/ui/tema/colores';
import { MarcoCaptura, type PropsCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { Oficina } from './oficina/Oficina';

/** La tarjeta de la oficina virtual: fondo negro y la oficina centrada a lo alto. */
export function CapturaOficina({ retrasoS }: PropsCaptura) {
    return (
        <MarcoCaptura
            retrasoS={retrasoS}
            sx={{
                bgcolor: ci.fondo,
                color: ci.texto,
                border: '1px solid',
                borderColor: ci.borde,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}
        >
            <Oficina />
        </MarcoCaptura>
    );
}
