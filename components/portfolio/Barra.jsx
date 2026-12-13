"use client";

import { motion, useScroll } from "framer-motion";

const secciones = [
  ["sobre-mi", "Sobre mí"],
  ["proyectos", "Proyectos"],
  ["tecnologias", "Tecnologías"],
  ["contacto", "Contacto"],
];

export default function Barra() {
  const { scrollYProgress } = useScroll();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-primary/80 backdrop-blur">
      <nav className="container mx-auto flex h-16 items-center justify-between gap-4">
        <a href="#inicio" aria-label="Inicio" className="text-xl font-bold">
          <span className="text-accent">&lt;</span>JG<span className="text-accent"> /&gt;</span>
        </a>
        <ul className="flex gap-4 text-xs sm:gap-8 sm:text-sm">
          {secciones.map(([id, nombre]) => (
            <li key={id} className={id === "tecnologias" ? "hidden sm:block" : ""}>
              <a href={`#${id}`} className="text-white/70 transition-colors hover:text-accent">
                {nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <motion.div style={{ scaleX: scrollYProgress }} className="h-[2px] origin-left bg-accent" />
    </header>
  );
}
