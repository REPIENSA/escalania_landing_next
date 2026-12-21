import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import { EjemploServicio } from '@/ui/componentes/servicio/EjemploServicio';
import { EscenasAlternadas } from './EscenasAlternadas';
import { EJEMPLO } from './ejemplo.data';

/**
 * Bajo la portada, en blanco, lo que hace 5 Estrellas con un ejemplo: el
 * cliente escanea el QR de su mesa y deja su reseña. Si es buena, Estrella
 * la responde; si es mala, le escribe al gerente por WhatsApp.
 */
export function Ejemplo() {
    return (
        <EjemploServicio etiqueta={EJEMPLO.etiqueta} encabezado={EJEMPLO.encabezado} caso={`${EJEMPLO.caso} ${EJEMPLO.quien}`} Icono={RestaurantRoundedIcon} acento="verde">
            <EscenasAlternadas />
        </EjemploServicio>
    );
}
