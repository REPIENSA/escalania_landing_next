import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Box, Button } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { colorAcento } from '@/ui/componentes/servicio/acento';
import { tamanos } from '@/ui/tema/tamanos';
import { CONTACTO, EQUIPOS, MARCA, NOSOTROS, PIE, REDES } from './piePagina.data';

/** Enlace de texto del pie: gris que pasa a blanco al pasar el mouse. */
const estiloEnlace = {
    color: 'escalania.textoSecundarioSobreOscuro',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
    '&:hover, &:focus-visible': { color: 'escalania.textoSobreOscuro' },
} as const;

/** Lista sin viñetas ni márgenes, con los items separados por `gap`. */
const estiloLista = (gap: number) => ({ listStyle: 'none', m: 0, p: 0, display: 'grid', gap }) as const;

/** Círculo de cada red social. */
const estiloRed = {
    width: 44,
    height: 44,
    display: 'grid',
    placeItems: 'center',
    borderRadius: '50%',
    border: '1px solid',
    borderColor: 'escalania.bordeSobreOscuro',
    color: 'escalania.textoSobreOscuro',
    transition: 'background-color 0.2s ease, color 0.2s ease',
} as const;

function TituloColumna({ children }: { children: ReactNode }) {
    // Mismo tamaño y grosor que el resto del pie: el h2 es solo para la estructura.
    return (
        <Box component="h2" sx={{ m: 0, mb: 2, fontSize: 'inherit', fontWeight: 'inherit' }}>
            {children}
        </Box>
    );
}

/**
 * Pie de página del sitio, en negro, con cuatro columnas: la marca, Nosotros,
 * los tres equipos y el contacto. Abajo, una línea con el año, las redes al
 * centro y el lugar. En móvil las columnas se apilan.
 */
export function PiePagina() {
    const anio = new Date().getFullYear();

    return (
        <Box
            component="footer"
            sx={{
                px: tamanos.margenLateral,
                pt: { xs: 8, md: 11.2 },
                pb: { xs: 3.2, md: 4 },
                bgcolor: 'escalania.fondoOscuro',
                color: 'escalania.textoSobreOscuro',
                // Un solo tamaño para todo el texto del pie, sin negritas.
                fontSize: '0.95rem',
                borderTop: '1px solid',
                borderColor: 'escalania.bordeSobreOscuro',
            }}
        >
            <Box sx={{ maxWidth: tamanos.anchoMaximo, mx: 'auto' }}>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1.3fr 0.9fr 1.2fr 1.1fr' },
                        columnGap: { sm: 6, md: 8 },
                        rowGap: { xs: 5.6, md: 0 },
                    }}
                >
                    {/* 1. Marca */}
                    <div>
                        <Link href="/" aria-label="Escalania, ir al inicio" style={{ display: 'inline-flex' }}>
                            <Image
                                src="/imagenes/logotipo-escalania.svg"
                                alt="Escalania"
                                width={160}
                                height={32}
                                style={{ width: 'auto', height: 32 }}
                            />
                        </Link>
                        <Box component="p" sx={{ m: 0, mt: 2.4, maxWidth: 300 }}>
                            {MARCA.frase}
                        </Box>
                    </div>

                    {/* 2. Nosotros */}
                    <nav aria-label={NOSOTROS.titulo}>
                        <TituloColumna>{NOSOTROS.titulo}</TituloColumna>
                        <Box component="ul" sx={[estiloLista(1.4), { '& a': estiloEnlace }]}>
                            {NOSOTROS.enlaces.map(({ etiqueta, href }) => (
                                <li key={href}>
                                    <Link href={href}>{etiqueta}</Link>
                                </li>
                            ))}
                        </Box>
                    </nav>

                    {/* 3. Equipos */}
                    <nav aria-label={EQUIPOS.titulo}>
                        <TituloColumna>{EQUIPOS.titulo}</TituloColumna>
                        <Box
                            component="ul"
                            sx={[
                                estiloLista(2),
                                {
                                    '& a': { display: 'flex', gap: 1.5, color: 'inherit', textDecoration: 'none' },
                                    '& a:hover .nombre, & a:focus-visible .nombre': {
                                        textDecoration: 'underline',
                                        textUnderlineOffset: '4px',
                                    },
                                    '& .nombre, & .descripcion': { display: 'block' },
                                    '& .descripcion': { color: 'escalania.textoSecundarioSobreOscuro' },
                                },
                            ]}
                        >
                            {EQUIPOS.lista.map(({ id, nombre, descripcion, href, Icono, acento }) => (
                                <li key={id}>
                                    <Link href={href}>
                                        <Icono aria-hidden sx={{ fontSize: 22, mt: '1px', color: colorAcento(acento) }} />
                                        <span>
                                            <span className="nombre">{nombre}</span>
                                            <span className="descripcion">{descripcion}</span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </Box>
                    </nav>

                    {/* 4. Contacto */}
                    <div>
                        <TituloColumna>{CONTACTO.titulo}</TituloColumna>
                        <Button
                            href={CONTACTO.whatsapp.href}
                            target="_blank"
                            rel="noopener"
                            variant="outlined"
                            size="small"
                            startIcon={<WhatsAppIcon />}
                            sx={{ whiteSpace: 'nowrap' }}
                        >
                            {CONTACTO.whatsapp.etiqueta}
                        </Button>

                        <Box component="ul" sx={[estiloLista(1.2), { mt: 2.4 }]}>
                            {[
                                { ...CONTACTO.telefono, Icono: PhoneOutlinedIcon },
                                { ...CONTACTO.correo, Icono: EmailOutlinedIcon },
                            ].map(({ etiqueta, href, Icono }) => (
                                <li key={href}>
                                    <Box
                                        component="a"
                                        href={href}
                                        sx={{ ...estiloEnlace, display: 'inline-flex', alignItems: 'center', gap: 1.25 }}
                                    >
                                        <Icono aria-hidden sx={{ fontSize: 20 }} />
                                        {etiqueta}
                                    </Box>
                                </li>
                            ))}
                        </Box>
                    </div>
                </Box>

                {/* Línea final: año, redes al centro y lugar. En móvil, las redes primero. */}
                <Box
                    sx={{
                        mt: { xs: 6.4, md: 8 },
                        pt: 3.2,
                        borderTop: '1px solid',
                        borderColor: 'escalania.bordeSobreOscuro',
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '1fr auto 1fr' },
                        alignItems: 'center',
                        justifyItems: { xs: 'center', sm: 'stretch' },
                        gap: 3,
                        color: 'escalania.textoSecundarioSobreOscuro',
                    }}
                >
                    <Box component="span" sx={{ justifySelf: { sm: 'start' } }}>
                        © {anio} {PIE.empresa}
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1.25, order: { xs: -1, sm: 0 } }}>
                        {REDES.map(({ nombre, Icono, href }) =>
                            href ? (
                                <Box
                                    key={nombre}
                                    component="a"
                                    href={href}
                                    target="_blank"
                                    rel="noopener"
                                    aria-label={`Escalania en ${nombre}`}
                                    sx={{
                                        ...estiloRed,
                                        '&:hover, &:focus-visible': {
                                            bgcolor: 'escalania.textoSobreOscuro',
                                            color: 'escalania.textoSobreClaro',
                                        },
                                    }}
                                >
                                    <Icono aria-hidden sx={{ fontSize: 20 }} />
                                </Box>
                            ) : (
                                // Sin perfil todavía: el ícono queda a la vista, pero no lleva a ninguna parte.
                                <Box key={nombre} component="span" title={nombre} sx={estiloRed}>
                                    <Icono aria-hidden sx={{ fontSize: 20 }} />
                                </Box>
                            ),
                        )}
                    </Box>

                    <Box component="span" sx={{ justifySelf: { sm: 'end' } }}>
                        {PIE.lugar}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
