import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 para lo general; 90 para las fotos grandes, que deben verse nítidas.
    qualities: [75, 90],
  },
  async redirects() {
    return [
      {
        // www.escalania.com repetía el sitio entero: para Google eran dos
        // sitios iguales. Todo se manda, con redirección permanente, al dominio sin www.
        source: "/:ruta*",
        has: [{ type: "host", value: "www.escalania.com" }],
        destination: "https://escalania.com/:ruta*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
