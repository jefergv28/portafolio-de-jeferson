"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { proyectos, otrosProyectos } from "@/lib/datos";

function Enlaces({ demo, codigo }) {
  return (
    <div className="flex flex-wrap gap-3 text-sm">
      {demo && (
        <a href={demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-semibold text-primary transition hover:bg-accent-hover">
          Ver demo <BsArrowUpRight />
        </a>
      )}
      <a href={codigo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 transition hover:border-accent hover:text-accent">
        <BsGithub /> Código
      </a>
    </div>
  );
}

function Portatil({ imagen, nombre }) {
  return (
    <div className="w-full">
      <div className="rounded-t-2xl border border-white/15 bg-black p-2 shadow-2xl shadow-accent/10 sm:p-3">
        <motion.div
          variants={{ oculto: { clipPath: "inset(0 0 100% 0)" }, visible: { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } } }}
          className="relative aspect-[16/10] overflow-hidden rounded-md bg-slate-50"
        >
          <Image src={imagen} alt={`Pantalla de ${nombre}`} fill sizes="(min-width: 960px) 55vw, 100vw" className="object-cover object-top" />
        </motion.div>
      </div>
      <div className="mx-[-4%] h-3 rounded-b-2xl bg-gradient-to-b from-slate-500 to-slate-800" />
    </div>
  );
}

const subir = {
  oculto: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// Cada letra del nombre sube por separado.
function NombreLetras({ texto }) {
  return (
    <motion.h3
      aria-label={texto}
      variants={{ visible: { transition: { staggerChildren: 0.035 } } }}
      className="mb-3 overflow-hidden text-2xl font-bold xl:text-4xl"
    >
      {texto.split(" ").map((palabra, j) => (
        <span key={j} aria-hidden="true" className="mr-[0.3em] inline-block whitespace-nowrap">
          {palabra.split("").map((l, k) => (
            <motion.span
              key={k}
              className="inline-block"
              variants={{ oculto: { y: "110%" }, visible: { y: "0%", transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}
            >
              {l}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h3>
  );
}

// Se repite cada vez que el proyecto entra en pantalla.
function Ficha({ p, i }) {
  return (
    <motion.div
      initial="oculto"
      whileInView="visible"
      viewport={{ amount: 0.45 }}
      variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      className="container mx-auto grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16"
    >
      <motion.div variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="order-2 lg:order-1">
        <motion.p variants={subir} className="mb-2 text-5xl font-extrabold text-accent/30">0{i + 1}</motion.p>
        <NombreLetras texto={p.nombre} />
        {p.estado && <motion.p variants={subir} className="mb-3 inline-block rounded-full border border-amber-300/40 px-3 text-xs text-amber-200">{p.estado}</motion.p>}
        <motion.p variants={subir} className="mb-4 text-white/70">{p.texto}</motion.p>
        <motion.ul variants={{ visible: { transition: { staggerChildren: 0.06 } } }} className="mb-6 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <motion.li key={s} variants={{ oculto: { opacity: 0, scale: 0.6 }, visible: { opacity: 1, scale: 1 } }} className="rounded-full bg-accent/10 px-3 py-1 text-xs text-accent">{s}</motion.li>
          ))}
        </motion.ul>
        <motion.div variants={subir}>
          <Enlaces demo={p.demo} codigo={p.codigo} />
        </motion.div>
      </motion.div>
      <div className="order-1 px-3 lg:order-2">
        <Portatil imagen={p.imagen} nombre={p.nombre} />
      </div>
    </motion.div>
  );
}

// Computador: la pantalla queda fija y los proyectos pasan de lado con el scroll.
function Fijos() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const suave = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  const x = useTransform(suave, [0.08, 0.92], ["0vw", `-${(proyectos.length - 1) * 100}vw`]);

  // Al navegar con teclado, lleva el scroll hasta el proyecto enfocado.
  const enfocar = (i) => (e) => {
    if (!e.target.matches(":focus-visible")) return;
    const recorrido = ref.current.offsetHeight - window.innerHeight;
    const avance = 0.08 + (i / (proyectos.length - 1)) * 0.84;
    window.scrollTo({ top: ref.current.offsetTop + recorrido * avance });
  };

  return (
    <div ref={ref} style={{ height: `${proyectos.length * 100}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-clip pt-16">
        <div className="container mx-auto mb-8">
          <p className="text-accent">{"// Proyectos destacados"}</p>
        </div>
        <motion.div style={{ x }} className="flex">
          {proyectos.map((p, i) => (
            <div key={p.nombre} onFocus={enfocar(i)} className="w-screen shrink-0">
              <Ficha p={p} i={i} />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// Celular o "reducir movimiento": uno debajo del otro.
function EnColumna() {
  return (
    <div className="py-24">
      <div className="container mx-auto mb-12">
        <p className="text-accent">{"// Proyectos destacados"}</p>
      </div>
      <div className="flex flex-col gap-24">
        {proyectos.map((p, i) => (
          <Ficha key={p.nombre} p={p} i={i} />
        ))}
      </div>
    </div>
  );
}

export default function Proyectos() {
  const [fijo, setFijo] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 960px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
    const revisar = () => setFijo(mq.matches);
    revisar();
    mq.addEventListener("change", revisar);
    return () => mq.removeEventListener("change", revisar);
  }, []);

  return (
    <section id="proyectos">
      {fijo ? <Fijos /> : <EnColumna />}
      <div className="container mx-auto py-20">
        <h3 className="h3 mb-8">Otros proyectos</h3>
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {otrosProyectos.map((p, i) => (
            <motion.li key={p.nombre} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-surface p-6 transition-colors hover:border-accent/60">
              <div>
                <h4 className="mb-1 font-semibold">{p.nombre}</h4>
                <p className="text-sm text-white/60">{p.texto}</p>
              </div>
              <Enlaces demo={p.demo} codigo={p.codigo} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
