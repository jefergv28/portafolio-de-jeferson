"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const frase =
  "Soy tecnólogo en Análisis y Desarrollo de Software del SENA. Aprendo construyendo: cada proyecto que ves aquí se puede probar en línea o revisar en GitHub.";

function Palabra({ texto, progreso, rango }) {
  const opacity = useTransform(progreso, rango, [0.15, 1]);
  return <motion.span style={{ opacity }}>{texto} </motion.span>;
}

export default function SobreMi() {
  const ref = useRef(null);
  // Se lee después de cargar para que el servidor y el navegador muestren lo mismo al inicio.
  const [quieto, setQuieto] = useState(false);
  useEffect(() => {
    setQuieto(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const palabras = frase.split(" ");

  return (
    <section id="sobre-mi" className="py-28 xl:py-40">
      <div className="container mx-auto max-w-[960px]">
        <p className="mb-6 text-accent">// Sobre mí</p>
        <p ref={ref} className="text-2xl font-semibold leading-snug sm:text-3xl xl:text-4xl xl:leading-snug">
          {quieto
            ? frase
            : palabras.map((p, i) => (
                <Palabra
                  key={i}
                  texto={p}
                  progreso={scrollYProgress}
                  rango={[i / palabras.length, (i + 1) / palabras.length]}
                />
              ))}
        </p>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2">
          <li className="rounded-2xl border border-white/10 bg-surface p-6">
            <p className="text-sm text-accent">Formación</p>
            <p className="font-semibold">Tecnólogo en Análisis y Desarrollo de Software</p>
            <p className="text-sm text-white/60">SENA · 2026</p>
          </li>
          <li className="rounded-2xl border border-white/10 bg-surface p-6">
            <p className="text-sm text-accent">Cursos</p>
            <p className="font-semibold">React, JavaScript, HTML y CSS</p>
            <p className="text-sm text-white/60">Academy Hello World · 29 horas</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
