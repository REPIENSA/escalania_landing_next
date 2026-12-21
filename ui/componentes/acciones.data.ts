import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import type { EnlaceNavegacion } from '@/ui/componentes/TopHeader/navegacion.data';

/**
 * La única acción del sitio: agendar una demo. El texto y la ruta viven aquí
 * para que todos los botones digan lo mismo.
 */
export const ACCION_DEMO: EnlaceNavegacion = {
    etiqueta: 'Agenda una demo',
    href: '/agenda',
};

/** La demo con un mensaje ya elegido: quien viene de un equipo no tiene que repetir qué le interesó. */
export function enlaceDemo(interes: IdInteres): string {
    return `${ACCION_DEMO.href}?mensaje=${interes}`;
}
