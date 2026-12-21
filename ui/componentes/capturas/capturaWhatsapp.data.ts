/**
 * Chat de ejemplo de WhatsApp: Olivia agenda una cita. Lo usan la portada
 * del home y la de Nosotros.
 *
 * Pendiente: reemplazarlo por una captura real cuando la tengamos.
 */
export const CAPTURA_WHATSAPP = {
    contacto: 'tu_marca',
    estado: 'en línea',
    fecha: 'HOY',
    /** Patrón de dibujitos propio, al estilo del fondo de los chats. */
    patron: '/imagenes/capturas/patron-chat.svg',
    mensajes: [
        { de: 'cliente', texto: 'Hola, ¿tienen cita para limpieza facial este sábado?', hora: '10:41' },
        { de: 'agente', texto: 'Hola, soy Olivia, la asistente con IA del spa. Tengo libre el sábado a las 10:00 y a las 16:30. ¿Cuál prefieres?', hora: '10:41' },
        { de: 'cliente', texto: 'A las 10, porfa', hora: '10:42' },
        { de: 'agente', texto: 'Listo, quedó agendada para el sábado a las 10:00. Te envío un recordatorio el viernes.', hora: '10:42' },
    ],
} as const;
