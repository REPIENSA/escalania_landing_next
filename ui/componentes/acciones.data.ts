import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import type { EnlaceNavegacion } from '@/ui/componentes/TopHeader/navegacion.data';

/**
 * Las dos acciones del sitio. Todas las secciones del home empujan a una de
 * ellas, así que los textos y las rutas viven en un solo lugar.
 *
 * La página /diagnostico todavía no existe.
 */
export const ACCION_DIAGNOSTICO: EnlaceNavegacion = {
    etiqueta: 'Haz tu diagnóstico gratis',
    href: '/diagnostico',
};

export const ACCION_DEMO: EnlaceNavegacion = {
    etiqueta: 'Agenda una demo',
    href: '/agenda',
};

/** La demo con un mensaje ya elegido: quien viene de un equipo no tiene que repetir qué le interesó. */
export function enlaceDemo(interes: IdInteres): string {
    return `${ACCION_DEMO.href}?mensaje=${interes}`;
}
