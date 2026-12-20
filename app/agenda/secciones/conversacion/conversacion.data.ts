import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import type { Acento } from '@/ui/componentes/servicio/acento';

export interface Mensaje {
    /** Lo que la persona nos escribiría, con sus palabras. */
    texto: string;
    acento: Acento;
    /** La segunda pregunta, que depende del mensaje. */
    pregunta: string;
    campo: {
        etiqueta: string;
        /** Qué se le dice si no lo llena bien. */
        error: string;
        /** Para respuestas de más de una línea. */
        largo?: boolean;
        /** Solo acepta una cuenta de Instagram o TikTok. */
        esCuenta?: boolean;
    };
    /** Suma el país y la ciudad del local. */
    pideUbicacion?: boolean;
    /** Cómo se lo resumimos al final, hablándole de tú. */
    entendimos: string;
}

/** El orden en que se muestran: los tres equipos primero. */
export const ORDEN_MENSAJES: IdInteres[] = [
    'reels',
    'caza-clientes',
    'cinco-estrellas',
    'a-medida',
    'idea',
    'alianza',
    'por-orientar',
];

export const MENSAJES: Record<IdInteres, Mensaje> = {
    reels: {
        texto: 'Quiero reels todos los días.',
        acento: 'verde',
        pregunta: '¿Cuál es tu Instagram o tu TikTok?',
        campo: { etiqueta: 'Tu cuenta, con su @', error: 'Escribe tu cuenta, por ejemplo @tunegocio.', esCuenta: true },
        entendimos: 'Quieres reels todos los días.',
    },
    'caza-clientes': {
        texto: 'Quiero más clientes.',
        acento: 'rosa',
        pregunta: '¿A qué empresas les quieres vender?',
        campo: { etiqueta: 'Por ejemplo, clínicas dentales de Lima', error: 'Escribe a qué empresas les quieres vender.' },
        entendimos: 'Quieres más clientes.',
    },
    'cinco-estrellas': {
        texto: 'Quiero más reseñas para mi restaurante.',
        acento: 'verde',
        pregunta: '¿Dónde encontramos tu restaurante?',
        campo: { etiqueta: 'Nombre del restaurante', error: 'Escribe el nombre de tu restaurante.' },
        pideUbicacion: true,
        entendimos: 'Quieres más reseñas para tu restaurante.',
    },
    'a-medida': {
        texto: 'Quiero un desarrollo a la medida.',
        acento: 'rosa',
        pregunta: '¿Qué tarea te quitarías de encima mañana mismo?',
        campo: { etiqueta: 'Esa tarea que ya no quieres hacer', error: 'Escribe esa tarea.', largo: true },
        entendimos: 'Quieres un desarrollo a la medida.',
    },
    idea: {
        texto: 'Tengo una idea.',
        acento: 'verde',
        pregunta: 'Somos todo oídos. ¿De qué va tu idea?',
        campo: { etiqueta: 'Cuéntala en dos líneas, como te salga', error: 'Cuéntanos tu idea.', largo: true },
        entendimos: 'Tienes una idea y quieres contárnosla.',
    },
    alianza: {
        texto: 'Quiero tomarme un café y ser aliados.',
        acento: 'rosa',
        pregunta: '¿A qué te dedicas y qué haríamos juntos?',
        campo: { etiqueta: 'Cuéntanos de ti', error: 'Cuéntanos a qué te dedicas.', largo: true },
        entendimos: 'Quieres tomarte un café y ser aliados.',
    },
    'por-orientar': {
        texto: 'Todavía no lo tengo claro. Ayúdenme.',
        acento: 'verde',
        pregunta: 'Para eso estamos. ¿A qué se dedica tu negocio?',
        campo: { etiqueta: 'Lo que vendes y a quién', error: 'Escribe a qué se dedica tu negocio.', largo: true },
        entendimos: 'Quieres que te ayudemos a ver qué necesita tu negocio.',
    },
};

export const TEXTOS = {
    titulo: 'Agenda tu éxito',
    mensaje: {
        titulo: 'Cuéntanos qué buscas',
        instruccion: 'Elige una de las opciones.',
        boton: 'Elegir',
    },
    detalle: {
        instruccion: 'Escribe tu respuesta y haz clic en Continuar.',
        ciudad: 'Escribe tu ciudad',
        ciudades: 'O elige una de estas:',
        boton: 'Continuar',
    },
    horario: {
        pregunta: '¿Cuándo conversamos?',
        preguntaCafe: '¿Cuándo nos tomamos ese café?',
        instruccion: 'Propón cuándo podrías y nosotros te confirmamos.',
        dias: '1. Elige 2 días tentativos',
        horas: '2. Elige 2 horarios tentativos',
        /** Los países de la región que están en UTC-5 todo el año. */
        zona: 'Hora UTC-5: Perú, Colombia, Ecuador y Panamá.',
        resumen: '3. Resumen de lo que elegiste',
        boton: 'Continuar',
    },
    datos: {
        pregunta: '¿Con quién tenemos el gusto?',
        instruccion: 'Llena tus datos y haz clic en Enviar mi mensaje.',
        boton: 'Enviar mi mensaje',
    },
    cambiar: 'Cambiar',
    errorDeRed: 'No pudimos enviar tu mensaje. Revisa tu conexión y vuelve a intentarlo.',
} as const;

export const CONFIRMACION = {
    titulo: (nombre: string) => `Ok, ${nombre}, esto es lo que entendimos.`,
    siguiente:
        'Te vamos a escribir para confirmarte si podemos estar contigo en uno de esos horarios. Si no llegamos, uno de nuestros ejecutivos te propondrá otro.',
    whatsapp: {
        etiqueta: 'Escríbenos por WhatsApp',
        href: `https://wa.me/51983059861?text=${encodeURIComponent('Hola, acabo de pedir una reunión con ustedes en la web.')}`,
    },
    inicio: { etiqueta: 'Volver al inicio', href: '/' },
} as const;
