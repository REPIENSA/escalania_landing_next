import type { ReactNode } from 'react';
import { TopHeader } from '@/ui/componentes/TopHeader/TopHeader';
import { PiePagina } from '@/ui/componentes/PiePagina/PiePagina';

/**
 * Marco de las páginas del sitio: el header arriba, el contenido de cada
 * página (su propio `<main>`) y el pie abajo, fuera del `<main>`. Las páginas
 * de este grupo no comparten URL: los paréntesis solo agrupan.
 */
export default function LayoutSitio({ children }: { children: ReactNode }) {
    return (
        <>
            <TopHeader />
            {children}
            <PiePagina />
        </>
    );
}
