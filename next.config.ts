import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 para lo general; 90 para las fotos grandes, que deben verse nítidas.
    qualities: [75, 90],
  },
  // Nosotros pasó a ser una sola página: las rutas viejas van a su sección.
  async redirects() {
    return [
      { source: '/nosotros/nuestra-historia', destination: '/nosotros#historia', permanent: false },
      { source: '/nosotros/equipo', destination: '/nosotros', permanent: false },
      { source: '/nosotros/como-trabajamos', destination: '/nosotros#como-trabajamos', permanent: false },
    ];
  },
};

export default nextConfig;
