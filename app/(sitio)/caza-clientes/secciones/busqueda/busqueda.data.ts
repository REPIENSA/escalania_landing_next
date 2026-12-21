import type { SvgIconComponent } from '@mui/icons-material';
import InstagramIcon from '@mui/icons-material/Instagram';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import BakeryDiningRoundedIcon from '@mui/icons-material/BakeryDiningRounded';
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';
import LocalPharmacyRoundedIcon from '@mui/icons-material/LocalPharmacyRounded';
import HardwareRoundedIcon from '@mui/icons-material/HardwareRounded';
import ContentCutRoundedIcon from '@mui/icons-material/ContentCutRounded';
import LocalGroceryStoreRoundedIcon from '@mui/icons-material/LocalGroceryStoreRounded';
import LocalPizzaRoundedIcon from '@mui/icons-material/LocalPizzaRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import LocalLibraryRoundedIcon from '@mui/icons-material/LocalLibraryRounded';
import { TikTokIcon } from '@/ui/componentes/iconos/TikTokIcon';
import type { DatosCorreo } from '@/ui/componentes/capturas/CapturaCorreo';
import type { TramoBusqueda } from '@/ui/tema/movimiento';

/**
 * La búsqueda bajo la portada, contada con un caso que se entiende en
 * cualquier país: un fotógrafo de comida que busca cafeterías. Es inventada, pero todo lo que encuentra
 * Lupita es el tipo de dato que de verdad se encuentra en internet.
 */
export const BUSQUEDA = {
    etiqueta: 'Cómo encontramos a una empresa y le escribimos',
    empresa: 'Café Andino',
    rubro: 'Cafetería',
    buscador: 'Cafeterías en tu ciudad',
} as const;

/** El recuadro sobre las dos escenas: quién vende y a quién, para leer el ejemplo desde su lado. */
export const EJEMPLO = {
    encabezado: 'Te damos un ejemplo.',
    titulo: 'Imagina que eres fotógrafo de comida y quieres que más cafeterías te contraten.',
    texto: 'Esto es lo que Lupita y Emiliano hacen por ti.',
} as const;

export const ESCENAS = {
    mapa: {
        titulo: 'Lupita encuentra la empresa.',
        texto: 'Busca en tu ciudad las empresas que encajan con tu cliente ideal y estudia todo lo que publican.',
    },
    correo: {
        titulo: 'Emiliano le escribe.',
        texto: 'Con lo que encontró Lupita, escribe un correo que solo podría ser para esa empresa.',
    },
} as const;

/** La cafetería que encuentra la lupa, en % del ancho y del alto del mapa. */
export const PIN_HALLADO = { x: 58, y: 46 } as const;

export interface Negocio {
    nombre: string;
    x: number;
    y: number;
    Icono: SvgIconComponent;
    /** En móvil el mapa es angosto: el nombre de estos se oculta para que no se pisen. */
    soloIconoEnMovil?: true;
}

/** Los otros negocios del barrio, como los puntos de cualquier app de mapas. */
export const NEGOCIOS: Negocio[] = [
    { nombre: 'Panadería Sol', x: 20, y: 22, Icono: BakeryDiningRoundedIcon },
    { nombre: 'Gimnasio Fuerza', x: 40, y: 32, Icono: FitnessCenterRoundedIcon, soloIconoEnMovil: true },
    { nombre: 'Farmacia Vida', x: 74, y: 18, Icono: LocalPharmacyRoundedIcon },
    { nombre: 'Ferretería Tornillo', x: 88, y: 32, Icono: HardwareRoundedIcon },
    { nombre: 'Peluquería Estilo', x: 12, y: 50, Icono: ContentCutRoundedIcon },
    { nombre: 'Minimarket', x: 36, y: 62, Icono: LocalGroceryStoreRoundedIcon },
    { nombre: 'Pizzería Roma', x: 80, y: 66, Icono: LocalPizzaRoundedIcon },
    { nombre: 'Restaurante El Puerto', x: 22, y: 80, Icono: RestaurantRoundedIcon, soloIconoEnMovil: true },
    { nombre: 'Librería Lápiz', x: 60, y: 78, Icono: LocalLibraryRoundedIcon, soloIconoEnMovil: true },
];

export interface DatoEstudiado {
    red: string;
    dato: string;
    Icono: SvgIconComponent;
    /** Cuándo aparece en el ciclo: uno tras otro, como si Lupita los fuera leyendo. */
    tramo: TramoBusqueda;
}

/** Lo que Lupita estudia de la cafetería, en la nubecita sobre el pin. */
export const DATOS_ESTUDIADOS: DatoEstudiado[] = [
    { red: 'Instagram', dato: 'Fotos oscuras, tomadas con celular', Icono: InstagramIcon, tramo: 34 },
    { red: 'TikTok', dato: 'Su latte art: 180 mil vistas', Icono: TikTokIcon as SvgIconComponent, tramo: 38 },
    { red: 'Google', dato: '4,8 estrellas en reseñas', Icono: StarRoundedIcon, tramo: 42 },
    { red: 'Sitio web', dato: 'La carta no tiene fotos', Icono: LanguageRoundedIcon, tramo: 46 },
];

export const CORREO: DatosCorreo = {
    asunto: 'Andrea, el latte de Café Andino merece mejores fotos',
    remitente: 'Tú',
    para: 'andrea@cafeandino.com',
    hora: 'Hoy, 9:12 a. m.',
    carpeta: 'Borrador',
};

/** Un trozo de una línea del correo. `resalte` subraya en rosa lo que salió de la investigación. */
export interface Trozo {
    texto: string;
    resalte?: boolean;
}

/** El cuerpo del correo, línea por línea, en el orden en que se va escribiendo. */
export const LINEAS_CORREO: { trozos: Trozo[]; tramo: TramoBusqueda }[] = [
    { tramo: 50, trozos: [{ texto: 'Hola, Andrea:' }] },
    {
        tramo: 54,
        trozos: [{ texto: 'En Google le dan a ' }, { texto: 'Café Andino', resalte: true }, { texto: ' ' }, { texto: '4,8 estrellas', resalte: true }, { texto: ' y su latte art suma ' }, { texto: '180 mil vistas', resalte: true }, { texto: ' en TikTok.' }],
    },
    { tramo: 58, trozos: [{ texto: 'Pero en Instagram sus fotos se ven ' }, { texto: 'oscuras', resalte: true }, { texto: ' y en su web ' }, { texto: 'la carta no tiene fotos', resalte: true }, { texto: '.' }] },
    { tramo: 62, trozos: [{ texto: 'Soy fotógrafo de comida: hago que sus platos se vean tan bien como saben.' }] },
    { tramo: 66, trozos: [{ texto: '¿Le mando tres fotos que hice para cafeterías como la suya?' }] },
];

export const LISTO_PARA_ENVIAR = 'Listo para salir desde tu casilla';
