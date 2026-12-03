import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: { qualities: [75, 90] },
  // Todo el portafolio vive en la portada: las rutas antiguas bajan a su sección.
  async redirects() {
    return [
      { source: "/proyectos", destination: "/#proyectos", permanent: false },
      { source: "/reconocimientos", destination: "/#concursos", permanent: false },
      { source: "/competencias", destination: "/#competencias", permanent: false },
      { source: "/sobre-mi", destination: "/#sobre-mi", permanent: false },
      { source: "/formacion", destination: "/#formacion", permanent: false },
      { source: "/trayectoria", destination: "/#trayectoria", permanent: false },
      { source: "/contacto", destination: "/#contacto", permanent: false },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
