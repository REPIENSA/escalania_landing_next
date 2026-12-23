/**
 * Textos de la página de agenda: a la izquierda la invitación, a la derecha
 * el formulario. Las cifras son las mismas del home (5 días, +27 empresas).
 */
export const INVITACION = {
    titulo: 'Tu empresa, con agentes trabajando en 5 días.',
    subtitulo: 'Agenda una demo de 20 minutos. Te mostramos a los agentes en acción y con qué equipo te conviene empezar.',
    texto: 'Déjanos tus datos y te escribimos por WhatsApp para coordinar el día y la hora. Más de 27 empresas ya trabajan así. La tuya puede ser la siguiente.',
} as const;

export const FORMULARIO = {
    campos: {
        nombre: 'Nombre y apellidos',
        correo: 'Correo',
        whatsapp: 'WhatsApp',
        empresa: 'Nombre de tu empresa',
    },
    boton: 'Enviar',
    errorDeRed: 'No pudimos enviar tus datos. Revisa tu conexión y vuelve a intentarlo.',
} as const;

export const CONFIRMACION = {
    titulo: (nombre: string) => `Listo, ${nombre}.`,
    texto: 'Ya tenemos tus datos. Te escribimos por WhatsApp para coordinar el día y la hora de la demo.',
    whatsapp: {
        etiqueta: 'Escríbenos por WhatsApp',
        href: `https://wa.me/51983059861?text=${encodeURIComponent('Hola, acabo de pedir una demo en la web.')}`,
    },
    inicio: { etiqueta: 'Volver al inicio', href: '/' },
} as const;
