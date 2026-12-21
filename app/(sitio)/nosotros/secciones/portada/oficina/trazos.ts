import { coloresIlustracion as ci } from '@/ui/tema/colores';

/*
 * Trazos de la oficina. Ninguna línea pasa de 1 de grosor: el blanco marca lo
 * que importa y los grises, lo que va en segundo plano.
 */

/** Trazo blanco, para muebles, agentes y objetos. */
export const TRAZO = { stroke: ci.linea, strokeWidth: 1, strokeLinejoin: 'round' as const };

/** Trazo gris, para lo que va detrás, como el respaldo de la silla. */
export const TRAZO_SUAVE = { stroke: ci.gris, strokeWidth: 1, strokeLinejoin: 'round' as const };

/** Contorno de paredes, piso, retícula y ventanal: gris casi negro y fino. */
export const CONTORNO = { stroke: ci.reticula, strokeWidth: 0.8, strokeLinejoin: 'round' as const };

/** Para un grupo escalado: sus líneas no cambian de grosor con la escala. */
export const TRAZO_FIJO = { '& *': { vectorEffect: 'non-scaling-stroke' } } as const;
