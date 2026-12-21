import { tamanos } from '@/ui/tema/tamanos';
import type { EstilosCampo } from '@/ui/componentes/formularioContacto/estilosCampo';

/** Los campos de esta página: gris claro sobre el mensaje blanco, con borde negro al escribir. */
export const estilosCampoConversacion: EstilosCampo = (theme) => ({
    '& .MuiOutlinedInput-root': {
        borderRadius: tamanos.radios.campo,
        backgroundColor: theme.palette.escalania.superficieClara,
        '& fieldset': { borderColor: 'transparent' },
        '&:hover fieldset': { borderColor: theme.palette.escalania.bordeSobreClaro },
        '&.Mui-focused fieldset': { borderColor: theme.palette.escalania.textoSobreClaro },
        '&.Mui-error fieldset': { borderColor: theme.palette.error.main },
    },
    '& .MuiInputLabel-root, & .MuiInputLabel-root.Mui-focused': {
        color: theme.palette.escalania.textoSecundarioSobreClaro,
    },
});
