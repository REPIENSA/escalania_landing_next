/**
 * Textos de la página de agenda: a la izquierda la invitación, a la derecha
 * el formulario.
 */
export const INVITACION = {
    titulo: 'Agenda tu éxito',
    subtitulo: 'Te mostramos a los agentes en acción y con qué equipo te conviene empezar.',
    texto:
        'Más que una llamada de ventas, es una clase práctica sobre tu negocio. Te mostramos cómo piensan y trabajan los agentes, qué tareas tuyas ya pueden hacer solos y cómo se arma una oficina virtual paso a paso. Te llevas ese mapa aunque decidas no empezar con nosotros.',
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
