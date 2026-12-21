import { Box } from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import { MarcoCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { colores, coloresApps, sombras } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { animacionLupa, animacionPinHallado, animacionTramo } from '@/ui/tema/movimiento';
import { BUSQUEDA, DATOS_ESTUDIADOS, NEGOCIOS, PIN_HALLADO } from './busqueda.data';

const g = coloresApps.google;
const letra = tamanos.textoCaptura;

/**
 * Calles del dibujo, en la caja de 400 × 300: una cuadrícula recta, como en
 * cualquier ciudad, con dos avenidas más anchas que se cruzan. El fondo son
 * las manzanas y las calles se dibujan encima, así que ninguna pasa sobre
 * una casa.
 */
const CALLES = [
    { d: 'M-10 122 H410', ancho: 14, id: 'avenida' },
    { d: 'M140 -10 V310', ancho: 14 },
    { d: 'M-10 50 H410', ancho: 7 },
    { d: 'M-10 200 H410', ancho: 7 },
    { d: 'M-10 262 H410', ancho: 7 },
    { d: 'M60 -10 V310', ancho: 7 },
    { d: 'M230 -10 V310', ancho: 7 },
    { d: 'M310 -10 V310', ancho: 7 },
] as const;

/** Edificios dentro de las manzanas, siempre lejos de las calles. */
const EDIFICIOS = [
    [10, 10, 38, 28], [74, 10, 50, 28], [154, 10, 62, 28], [244, 10, 52, 28], [324, 10, 66, 28],
    [10, 62, 38, 46], [74, 62, 50, 24], [154, 64, 60, 42], [244, 62, 30, 46], [324, 62, 66, 44],
    [10, 136, 38, 52], [74, 136, 30, 52], [154, 136, 62, 24], [244, 136, 52, 52],
    [10, 212, 38, 38], [74, 212, 50, 38], [154, 212, 30, 38], [244, 212, 52, 38], [324, 212, 66, 38],
    [10, 274, 38, 30], [74, 274, 50, 30], [154, 274, 62, 30], [244, 274, 52, 30], [324, 274, 66, 30],
] as const;

/**
 * El dibujo del mapa, como el de una app de mapas: manzanas con edificios,
 * calles rectas, dos avenidas con su nombre y un parque con árboles, todo en
 * grises. Se recorta para llenar el recuadro sin deformarse.
 */
function DibujoMapa() {
    return (
        <Box component="svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" sx={{ position: 'absolute', inset: 0, width: 1, height: 1 }}>
            <rect width="400" height="300" fill={g.manzana} />
            {EDIFICIOS.map(([x, y, ancho, alto]) => (
                <rect key={`${x}-${y}`} x={x} y={y} width={ancho} height={alto} rx="2" fill={g.mapa} />
            ))}
            {/* Parque con árboles: ocupa una manzana entera. */}
            <rect x="318" y="130" width="90" height="62" rx="3" fill={g.parque} />
            {[[334, 146], [356, 160], [378, 144], [340, 176], [368, 180], [394, 166]].map(([cx, cy]) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill={g.arbol} />
            ))}

            {/* Primero el borde gris de cada calle y encima la calle blanca. */}
            <g fill="none">
                {CALLES.map(({ d, ancho }) => (
                    <path key={`borde-${d}`} d={d} stroke={g.bordeAvenida} strokeWidth={ancho + 3} />
                ))}
                {CALLES.map((calle) => (
                    <path key={calle.d} id={'id' in calle ? 'trazo-avenida' : undefined} d={calle.d} stroke={g.calle} strokeWidth={calle.ancho} />
                ))}
            </g>

            <g fill={g.nombreCalle} fontSize="8" fontFamily="inherit">
                <text dy="3">
                    <textPath href="#trazo-avenida" startOffset="4%">
                        Av. Principal
                    </textPath>
                </text>
                <text x="143" y="250" transform="rotate(-90 143 250)">
                    Av. Central
                </text>
                <text x="330" y="204" dy="3" fontSize="7">
                    Parque
                </text>
            </g>
        </Box>
    );
}

/**
 * Un mapa de la ciudad con pines de negocios. Una lupa lo recorre, se
 * detiene sobre la cafetería y su pin se enciende; arriba aparece la
 * nubecita con lo que Lupita va estudiando de ella, un dato tras otro.
 */
export function MapaBusqueda() {
    const hallada = PIN_HALLADO;

    return (
        <MarcoCaptura sx={{ color: g.texto, height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Buscador, como en una app de mapas. */}
            <Box sx={{ p: 1.5 }}>
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 1.5,
                        py: 0.75,
                        borderRadius: '999px',
                        border: '1px solid',
                        borderColor: coloresApps.gmail.borde,
                        fontSize: letra.base,
                    }}
                >
                    <SearchRoundedIcon sx={{ fontSize: 18, color: g.textoSecundario }} />
                    {BUSQUEDA.buscador}
                </Box>
            </Box>

            <Box sx={{ position: 'relative', flexGrow: 1, minHeight: { xs: 272, md: 306 }, bgcolor: g.mapa, overflow: 'hidden' }}>
                <DibujoMapa />

                {/* Los negocios del barrio: un círculo gris con su ícono y el nombre al lado. */}
                {NEGOCIOS.map(({ nombre, x, y, Icono, soloIconoEnMovil }) => (
                    <Box
                        key={nombre}
                        sx={{
                            position: 'absolute',
                            left: `${x}%`,
                            top: `${y}%`,
                            transform: 'translate(-11px, -50%)',
                            display: 'flex',
                            alignItems: 'center',
                            flexDirection: x > 70 ? 'row-reverse' : 'row',
                            ...(x > 70 && { transform: 'translate(calc(-100% + 11px), -50%)' }),
                            gap: 0.5,
                            zIndex: 1,
                        }}
                    >
                        <Box sx={{ width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: g.pin, color: g.calle, flexShrink: 0 }}>
                            <Icono sx={{ fontSize: 14 }} />
                        </Box>
                        <Box
                            component="span"
                            sx={{
                                fontSize: letra.mini,
                                fontWeight: 600,
                                color: g.nombreCalle,
                                whiteSpace: 'nowrap',
                                display: soloIconoEnMovil ? { xs: 'none', sm: 'inline' } : 'inline',
                                textShadow: `0 0 3px ${g.calle}, 0 0 3px ${g.calle}, 0 0 3px ${g.calle}`,
                            }}
                        >
                            {nombre}
                        </Box>
                    </Box>
                ))}

                {/* La cafetería: el único pin rosa, que se enciende cuando llega la lupa. */}
                <Box
                    sx={{
                        position: 'absolute',
                        left: `${hallada.x}%`,
                        top: `${hallada.y}%`,
                        display: 'flex',
                        color: 'escalania.acentoRosa',
                        zIndex: 2,
                        ...animacionPinHallado,
                    }}
                >
                    <PlaceRoundedIcon sx={{ fontSize: 32 }} />
                </Box>

                {/* El nombre de la cafetería, bajo su pin, cuando la lupa llega. */}
                <Box
                    sx={{
                        position: 'absolute',
                        left: `${hallada.x}%`,
                        top: `${hallada.y}%`,
                        ml: 2.5,
                        mt: -2.5,
                        px: 1,
                        py: 0.25,
                        borderRadius: '6px',
                        bgcolor: g.calle,
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.25)',
                        fontSize: letra.base,
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        zIndex: 3,
                        ...animacionTramo(26),
                    }}
                >
                    {BUSQUEDA.empresa}
                </Box>

                {/* La nubecita con lo que Lupita estudia, abajo para no tapar el pin. */}
                <Box
                    sx={{
                        position: 'absolute',
                        left: { xs: '4%', sm: '8%' },
                        right: { xs: '4%', sm: '8%' },
                        bottom: 12,
                        p: 1.5,
                        borderRadius: '14px',
                        bgcolor: 'escalania.fondoOscuro',
                        color: 'escalania.textoSobreOscuro',
                        boxShadow: sombras.captura,
                        zIndex: 4,
                        ...animacionTramo(30),
                    }}
                >
                    <Box sx={{ fontSize: letra.chico, color: 'escalania.textoSobreOscuro' }}>
                        Estudiando {BUSQUEDA.empresa}, {BUSQUEDA.rubro.toLowerCase()}
                    </Box>
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mt: 1, display: 'grid', gap: 0.75 }}>
                        {DATOS_ESTUDIADOS.map(({ red, dato, Icono, tramo }) => (
                            <Box
                                component="li"
                                key={red}
                                sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: letra.base, ...animacionTramo(tramo) }}
                            >
                                <Icono sx={{ fontSize: 18, flexShrink: 0 }} />
                                <Box component="span" sx={{ fontWeight: 600 }}>
                                    {red}:
                                </Box>
                                <Box component="span">{dato}</Box>
                            </Box>
                        ))}
                    </Box>
                </Box>

                {/* La lupa que busca. Su lente queda centrada sobre el punto que mira. */}
                <Box
                    sx={{
                        position: 'absolute',
                        width: 64,
                        height: 64,
                        ml: '-22px',
                        mt: '-22px',
                        zIndex: 5,
                        ...animacionLupa,
                    }}
                >
                    <Box component="svg" viewBox="0 0 64 64" sx={{ width: 1, height: 1, display: 'block' }}>
                        <circle cx="22" cy="22" r="17" fill="rgba(255,255,255,0.35)" stroke={colores.fondoOscuro} strokeWidth="5" />
                        <path d="M35 35 L58 58" stroke={colores.fondoOscuro} strokeWidth="8" strokeLinecap="round" />
                    </Box>
                </Box>
            </Box>
        </MarcoCaptura>
    );
}
