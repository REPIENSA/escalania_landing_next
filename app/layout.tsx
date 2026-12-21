import type { Metadata } from "next";
import { tema } from "@/ui/tema";
import { fuenteGeist } from "@/ui/tema/fuentes";
import { URL_SITIO } from "@/infrastructure/seo/configuracionSitio";
import "./globals.css";
import "@/ui/tema/movimiento.css";
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { MetaPixel } from "@/ui/componentes/metaPixel/MetaPixel";
import { DatosEstructurados, ORGANIZACION, SITIO_WEB } from "@/infrastructure/seo/datosEstructurados";

export const metadata: Metadata = {
  // Base para resolver las URLs absolutas que necesitan Open Graph y el sitemap.
  metadataBase: new URL(URL_SITIO),
  // Valores por defecto: cada página que define los suyos los reemplaza.
  title: "Escalania | Oficinas de agentes de IA para tu negocio",
  description:
    "Oficinas virtuales de agentes de IA que trabajan todos los días para tu negocio: reels, correos y reseñas, por una mensualidad fija.",
  // Lo común al compartir cualquier página. Título, descripción e imagen los
  // pone cada página; no definir `openGraph` en una página, porque reemplaza
  // este bloque entero y se pierden el nombre del sitio y el idioma.
  openGraph: {
    siteName: "Escalania",
    locale: "es_PE",
    type: "website",
  },
  // Verificación del dominio en Meta Business Manager (Seguridad de la marca → Dominios).
  verification: {
    other: {
      "facebook-domain-verification": "eu9horfqbz15ohozj361krmk184nfg",
    },
  },
};

interface PropsRootLayout {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<PropsRootLayout>) {
  return (
    <html lang="es">
      <body className={fuenteGeist.variable}>
        {/* La empresa y el sitio, en todas las páginas, para Google. */}
        <DatosEstructurados datos={ORGANIZACION} />
        <DatosEstructurados datos={SITIO_WEB} />
        <AppRouterCacheProvider>
          <ThemeProvider theme={tema}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
        <MetaPixel />
      </body>
    </html>
  );
}
