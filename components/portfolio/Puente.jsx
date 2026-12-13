"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Transición: el portátil crece hasta que su pantalla llena la ventana.
export default function Puente() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const pantalla = ref.current.querySelector(".pantalla");
        const portatil = ref.current.querySelector(".portatil");

        // Calcula cuánto crecer y desplazar para que la pantalla cubra todo.
        const medir = () => {
          gsap.set(portatil, { clearProps: "transform" });
          const p = pantalla.getBoundingClientRect();
          const l = portatil.getBoundingClientRect();
          const s = ref.current.getBoundingClientRect();
          const cx = p.left + p.width / 2 - l.left;
          const cy = p.top + p.height / 2 - l.top;
          gsap.set(portatil, { transformOrigin: `${cx}px ${cy}px` });
          return {
            escala: Math.max(innerWidth / p.width, innerHeight / p.height) * 1.04,
            // Posición relativa a la sección, que queda fija arriba de la ventana.
            x: innerWidth / 2 - (p.left - s.left + p.width / 2),
            y: innerHeight / 2 - (p.top - s.top + p.height / 2),
          };
        };
        let m = medir();

        gsap
          .timeline({
            scrollTrigger: {
              trigger: ref.current,
              start: "top top",
              end: "+=140%",
              scrub: 0.6,
              pin: true,
              invalidateOnRefresh: true,
              onRefreshInit: () => (m = medir()),
            },
          })
          .to(".titulo-puente", { y: -80, opacity: 0, ease: "none", duration: 0.25 }, 0)
          .to(portatil, { scale: () => m.escala, x: () => m.x, y: () => m.y, ease: "power2.in", duration: 1, force3D: false }, 0)
          .to(".base", { opacity: 0, ease: "none", duration: 0.3 }, 0.5)
          // El texto se compensa para que no quede gigante en pantallas altas (celular).
          .fromTo(".texto-pantalla", { scale: 0.6, opacity: 0 }, { scale: () => Math.min(1.3, 2.6 / m.escala), opacity: 1, ease: "power2.out", duration: 0.6, force3D: false }, 0.4);
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative flex h-[100svh] flex-col items-center justify-center gap-10 overflow-hidden bg-primary">
      <div className="titulo-puente text-center">
        <p className="mb-3 text-accent">{"// Proyectos"}</p>
        <h2 className="h2">Entra a mi trabajo</h2>
      </div>
      <div className="portatil w-[86vw] max-w-[760px]">
        <div className="rounded-t-2xl border border-white/15 bg-black p-2 shadow-2xl shadow-accent/20">
          <div className="pantalla relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-md bg-primary">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(45,212,191,0.25),transparent_60%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:24px_24px]" />
            <p className="texto-pantalla relative text-center text-[4vw] font-extrabold leading-tight sm:text-[28px]">
              Mis <span className="text-accent">proyectos</span>
              <span className="mt-1 block text-[2vw] font-normal text-white/60 sm:text-[11px]">desplázate ↓</span>
            </p>
          </div>
        </div>
        <div className="base mx-[-5%] h-4 rounded-b-2xl bg-gradient-to-b from-slate-500 to-slate-800" />
      </div>
    </section>
  );
}
