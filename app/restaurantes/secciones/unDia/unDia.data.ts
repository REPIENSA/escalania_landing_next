import type { MomentoDia } from '@/ui/componentes/servicio/UnDiaServicio';
import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
import MarkChatReadOutlinedIcon from '@mui/icons-material/MarkChatReadOutlined';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';

export const UN_DIA = {
    /** "tu" va en el acento, como en los otros equipos: la oficina es del cliente. */
    titulo: { antes: 'Un día con ', resalte: 'tu', despues: ' oficina virtual.' },
    texto: 'Mientras tú atiendes las mesas, Estrella atiende Google. El lunes, Calixto te cuenta qué dijeron de ti.',
} as const;

/**
 * El recorrido de una reseña, desde que se pide hasta el informe. Se le pide
 * a todos por igual: Google prohíbe pedirla solo a los contentos.
 */
export const MOMENTOS: MomentoDia[] = [
    {
        id: 'pedido',
        cuando: 'Al traer la cuenta',
        titulo: 'Tus clientes opinan',
        texto: 'Un QR en la mesa, en la cuenta y en la bolsa de delivery los lleva directo a tu página de reseñas.',
        Icono: QrCode2RoundedIcon,
    },
    {
        id: 'lectura',
        cuando: 'Apenas entra',
        titulo: 'Estrella la lee',
        texto: 'Reconoce si es un elogio, una queja o un caso delicado que tiene que pasar por ti.',
        Icono: RateReviewOutlinedIcon,
    },
    {
        id: 'alerta',
        cuando: 'En minutos',
        titulo: 'Si es mala, te enteras',
        texto: 'A tu gerente le llega un WhatsApp con la queja y la respuesta escrita. La aprueba o la cambia ahí mismo.',
        Icono: NotificationsActiveOutlinedIcon,
    },
    {
        id: 'respuesta',
        cuando: 'Antes de 30 min',
        titulo: 'Tu respuesta, publicada',
        texto: 'Con tu tono y hablando de lo que ese cliente vivió, para que también convenza al próximo que la lea.',
        Icono: MarkChatReadOutlinedIcon,
    },
    {
        id: 'informe',
        cuando: 'Cada lunes',
        titulo: 'Calixto te pone al día',
        texto: 'Un mensaje corto en tu WhatsApp: qué elogian, qué se repite y qué corregir esta semana.',
        Icono: BarChartRoundedIcon,
    },
];
