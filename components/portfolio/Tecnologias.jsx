"use client";

import { motion } from "framer-motion";
import Cinta from "@/components/portfolio/Cinta";
import { FaJava } from "react-icons/fa6";
import {
  SiFastapi, SiGit, SiGooglegemini, SiJavascript, SiMysql, SiNextdotjs,
  SiPostgresql, SiPython, SiReact, SiTailwindcss, SiTypescript, SiVercel,
} from "react-icons/si";

const grupos = [
  { titulo: "Frontend", radio: 200, giro: 45, items: [[SiReact, "React"], [SiNextdotjs, "Next.js"], [SiTypescript, "TypeScript"], [SiJavascript, "JavaScript"], [SiTailwindcss, "Tailwind"]] },
  { titulo: "Backend y datos", radio: 135, giro: -34, items: [[SiPython, "Python"], [SiFastapi, "FastAPI"], [FaJava, "Java"], [SiPostgresql, "PostgreSQL"], [SiMysql, "MySQL"]] },
  { titulo: "IA y herramientas", radio: 70, giro: 26, items: [[SiGooglegemini, "Gemini API"], [SiGit, "Git"], [SiVercel, "Vercel"]] },
];

function Orbita({ radio, giro, items }) {
  const vuelta = { duration: Math.abs(giro), repeat: Infinity, ease: "linear" };
  const sentido = giro > 0 ? 360 : -360;
  return (
    <motion.div
      animate={{ rotate: sentido }}
      transition={vuelta}
      style={{ width: radio * 2, height: radio * 2, marginLeft: -radio, marginTop: -radio }}
      className="absolute left-1/2 top-1/2 rounded-full border border-white/10"
    >
      {items.map(([Icono, nombre], i) => {
        // Redondeado para que el servidor y el navegador generen el mismo valor.
        const a = (i / items.length) * 2 * Math.PI;
        const left = (50 + 50 * Math.cos(a)).toFixed(2);
        const top = (50 + 50 * Math.sin(a)).toFixed(2);
        return (
          <div key={nombre} title={nombre} className="absolute" style={{ left: `${left}%`, top: `${top}%`, marginLeft: -24, marginTop: -24 }}>
            <motion.div animate={{ rotate: -sentido }} transition={vuelta} className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-surface text-2xl text-accent shadow-lg shadow-accent/20">
              <Icono />
            </motion.div>
          </div>
        );
      })}
    </motion.div>
  );
}

export default function Tecnologias() {
  return (
    <section id="tecnologias" className="tecnologias overflow-hidden bg-primary pb-24 pt-10">
      <div className="mb-20">
        <Cinta
          arriba={[...grupos[0].items, ...grupos[2].items]}
          abajo={grupos[1].items}
        />
      </div>
      <div className="container mx-auto grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-accent">// Tecnologías</p>
          <h2 className="h2 mb-10">Con qué construyo</h2>
          <div className="space-y-8">
            {grupos.map((g) => (
              <motion.div key={g.titulo} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h3 className="mb-3 font-semibold">{g.titulo}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map(([Icono, nombre]) => (
                    <li key={nombre} className="flex items-center gap-2 rounded-full border border-white/10 bg-surface px-4 py-1 text-sm">
                      <Icono className="text-accent" /> {nombre}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Órbitas inclinadas, solo como adorno */}
        <div aria-hidden="true" className="relative mx-auto h-[450px] w-[450px] origin-top scale-[0.7] max-sm:left-1/2 max-sm:mx-0 max-sm:-mb-[135px] max-sm:-ml-[225px] sm:scale-100">
          {grupos.map((g) => (
            <Orbita key={g.titulo} {...g} />
          ))}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-accent">&lt;/&gt;</div>
        </div>
      </div>
    </section>
  );
}
