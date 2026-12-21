import type { Acento } from '@/ui/componentes/servicio/acento';

export const EQUIPO = {
    titulo: 'Tu nuevo equipo comercial.',
    texto: 'Agentes de IA tan especializados en investigar y escribir para vender que nadie notará que tu equipo comercial no es humano.',
} as const;

export type IdAgente = 'lupita' | 'emiliano';

export interface Agente {
    id: IdAgente;
    nombre: string;
    rol: string;
    texto: string;
    acento: Acento;
}

/**
 * Los dos agentes, en el orden en que se pasan el trabajo. Como en Fábrica
 * de Reels, cada uno se presenta por su talento, nunca por las herramientas
 * con las que trabaja.
 */
export const AGENTES: Agente[] = [
    {
        id: 'lupita',
        nombre: 'Lupita',
        rol: 'Investigadora',
        texto: 'De cada empresa revisa la web, el Instagram, el TikTok, el Facebook, el LinkedIn, las reseñas en Google, los avisos de empleo y los portales donde la mencionan. Así descubre qué les duele, quién decide y cuál es su correo.',
        acento: 'verde',
    },
    {
        id: 'emiliano',
        nombre: 'Emiliano',
        rol: 'Redactor comercial',
        texto: 'Toma el mejor dato de Lupita, como un local nuevo o un video viral, y escribe un correo corto en tu tono que termina en una pregunta fácil de contestar. Deja listos dos seguimientos.',
        acento: 'rosa',
    },
];
