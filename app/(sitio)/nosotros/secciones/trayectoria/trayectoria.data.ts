export const TRAYECTORIA_TITULO = 'Cifras que nos gusta presumir.';

export interface CifraTrayectoria {
    id: string;
    numero: number;
    prefijo?: string;
    sufijo?: string;
    descripcion: string;
}

/** Solo cifras reales, dadas por Paul. */
export const CIFRAS_TRAYECTORIA: CifraTrayectoria[] = [
    {
        id: 'anios',
        numero: 15,
        prefijo: '+',
        // "años" va en la frase: junto al número no entra en una línea.
        descripcion: 'años desarrollando software a la medida en Perú',
    },
    {
        id: 'proyectos',
        numero: 300,
        prefijo: '+',
        descripcion: 'proyectos entregados y funcionando',
    },
    {
        id: 'confianza',
        numero: 50,
        prefijo: '+',
        descripcion: 'empresas confían en nosotros',
    },
    {
        id: 'ia',
        numero: 27,
        prefijo: '+',
        descripcion: 'empresas ya trabajan con nuestros agentes de IA',
    },
];
