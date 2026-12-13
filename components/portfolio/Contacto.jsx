"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import Social from "@/components/ui/Social";
import { enlaces } from "@/lib/datos";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const campo =
  "w-full rounded-xl border border-white/10 bg-primary px-4 py-3 text-sm outline-none transition focus:border-accent";

export default function Contacto() {
  const ref = useRef(null);
  const [estado, setEstado] = useState("");

  // Telón: la sección anterior se queda fija y el contacto sube por encima.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const anterior = document.querySelector(".tecnologias");
      if (!anterior) return;
      gsap.to(anterior, {
        scale: 0.92,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: anterior,
          start: () => (anterior.offsetHeight > innerHeight ? "bottom bottom" : "top top"),
          end: () => "+=" + innerHeight,
          pin: true,
          pinSpacing: false,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });
  });
  const [enviando, setEnviando] = useState(false);

  const enviar = async (e) => {
    e.preventDefault();
    const formulario = e.currentTarget;
    setEnviando(true);
    setEstado("");
    try {
      const respuesta = await fetch(enlaces.formulario, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(formulario),
      });
      if (respuesta.ok) {
        formulario.reset();
        setEstado("¡Mensaje enviado!");
      } else {
        setEstado(`No se pudo enviar. Escríbeme a ${enlaces.email}.`);
      }
    } catch {
      setEstado(`Error de conexión. Escríbeme a ${enlaces.email}.`);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section id="contacto" ref={ref} className="relative z-10 -mt-8 overflow-hidden rounded-t-[2.5rem] border-t border-accent/30 bg-primary py-24 shadow-[0_-30px_60px_rgba(0,0,0,0.6)]">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[380px] w-[700px] -translate-x-1/2 translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="container relative mx-auto max-w-[860px]">
        <motion.h2 initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="h1 mb-4 text-center">
          ¿Trabajamos <span className="text-accent">juntos</span>?
        </motion.h2>
        <p className="mb-10 text-center text-white/70">
          Cuéntame qué necesitas o escríbeme a{" "}
          <a href={`mailto:${enlaces.email}`} className="inline-block text-accent underline">{enlaces.email}</a>
        </p>
        <form onSubmit={enviar} className="grid gap-4 rounded-3xl border border-white/10 bg-surface p-6 sm:grid-cols-2 sm:p-10">
          <input className={campo} name="firstname" placeholder="Nombre" aria-label="Nombre" required />
          <input className={campo} name="lastname" placeholder="Apellido" aria-label="Apellido" required />
          <input className={campo} type="email" name="email" placeholder="Correo" aria-label="Correo" required />
          <input className={campo} type="tel" name="phone" placeholder="Teléfono (opcional)" aria-label="Teléfono" />
          <select className={`${campo} sm:col-span-2`} name="service" aria-label="Servicio" defaultValue="" required>
            <option value="" disabled>¿Qué necesitas?</option>
            <option>Aplicación web</option>
            <option>API con Python</option>
            <option>Automatización o IA</option>
            <option>Otro</option>
          </select>
          <textarea className={`${campo} min-h-[140px] sm:col-span-2`} name="message" placeholder="Tu mensaje" aria-label="Mensaje" required />
          <button disabled={enviando} className="rounded-full bg-accent px-8 py-3 font-semibold text-primary transition hover:bg-accent-hover disabled:opacity-60 sm:col-span-2">
            {enviando ? "Enviando..." : "Enviar mensaje"}
          </button>
          <p role="status" className="text-center text-sm text-white/70 sm:col-span-2">{estado}</p>
        </form>
        <footer className="mt-16 flex flex-col items-center gap-5">
          <Social
            containerStyles="flex gap-4"
            iconStyles="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-accent hover:text-accent"
          />
          <p className="text-sm text-white/40">Jeferson Galvis · Bogotá, Colombia</p>
        </footer>
      </div>
    </section>
  );
}
