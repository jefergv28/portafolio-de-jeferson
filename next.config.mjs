/** @type {import('next').NextConfig} */
const nextConfig = {
  // Las páginas anteriores ahora son secciones de la portada.
  async redirects() {
    return [
      { source: "/work", destination: "/#proyectos", permanent: false },
      { source: "/resume", destination: "/#sobre-mi", permanent: false },
      { source: "/services", destination: "/#tecnologias", permanent: false },
      { source: "/contact", destination: "/#contacto", permanent: false },
    ];
  },
};

export default nextConfig;
