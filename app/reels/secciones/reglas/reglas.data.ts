import type { DatosFoto } from '@/ui/componentes/Foto';

export const REGLAS = {
    titulo: 'Tu marca, tus reglas.',
    texto: 'Tus reels suenan a ti, aunque no los grabes.',
    /** Foto en 4:3, recortada al centro desde la original que mandó Paul. */
    foto: {
        src: '/imagenes/reels/claqueta.webp',
        descripcion: 'Una mano anota la toma en una claqueta de cine antes de grabar',
    } satisfies DatosFoto,
};

/** Lo que decide el cliente, del documento del servicio. El tono y los temas, primero. */
export const DECISIONES: string[] = [
    'El tono: más desafiante, más cálido o una mezcla de los dos.',
    'De qué temas se habla y cuáles están prohibidos.',
    'Cuántos reels invitan a escribirte, y a dónde llevan.',
    'Si revisas cada reel o dejas que la oficina trabaje sola. Puedes pausar cualquiera hasta su hora.',
    'Tus cuentas y tus videos son tuyos desde el primer día. Si te vas, te llevas todo.',
];

/** Rubros donde mejor funciona, en pastillas bajo la lista. */
export const RUBROS: string[] = [
    'Coaches',
    'Clínicas estéticas',
    'Inmobiliarias',
    'Academias',
    'Abogados y contadores',
    'Consultoras',
    'Marcas personales',
];
