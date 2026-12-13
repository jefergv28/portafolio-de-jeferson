"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Social from "@/components/ui/Social";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Letras({ texto }) {
  return texto.split("").map((l, i) => (
    <span key={i} className="letra inline-block">
      {l}
    </span>
  ));
}

export default function Portada() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Entrada: empieza cuando la foto terminó de cargar (o al segundo, si tarda).
        const entrada = gsap
          .timeline({ paused: true, defaults: { ease: "expo.out" } })
          .from(".letra", { yPercent: 110, duration: 1.4, stagger: 0.07 })
          .from(".foto", { yPercent: 40, opacity: 0, duration: 1.6 }, 0.5)
          .from(".dato", { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, 1.1);
        const img = ref.current.querySelector(".foto img");
        const iniciar = () => entrada.play();
        if (img.complete) iniciar();
        else img.addEventListener("load", iniciar, { once: true });
        gsap.delayedCall(1, iniciar);

        // Al bajar: el nombre se abre y la foto sube.
        gsap
          .timeline({
            scrollTrigger: { trigger: ref.current, start: "top top", end: "+=100%", scrub: 0.6, pin: true },
          })
          .to(".linea-1", { xPercent: -45, ease: "none" }, 0)
          .to(".linea-2", { xPercent: 45, ease: "none" }, 0)
          .to(".foto", { yPercent: -12, scale: 1.08, ease: "none" }, 0)
          .to(".datos", { opacity: 0, y: -40, ease: "none", duration: 0.4 }, 0)
          .to(ref.current, { opacity: 0, ease: "none", duration: 0.3 }, 0.7);
      });
    },
    { scope: ref }
  );

  return (
    <section id="inicio" ref={ref} className="relative h-[100svh] overflow-hidden bg-primary">
      <div className="pointer-events-none absolute left-1/2 top-[55%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[120px]" />

      {/* Nombre gigante detrás de la foto */}
      <h1 className="absolute inset-x-0 top-[17%] select-none text-center font-extrabold uppercase leading-[0.85] tracking-tighter sm:top-[14%]">
        <span className="linea-1 block overflow-hidden text-[19vw] text-white lg:text-[15vw]">
          <Letras texto="Jeferson" />
        </span>
        <span className="linea-2 block overflow-hidden text-[19vw] text-accent lg:text-[15vw]">
          <Letras texto="Galvis" />
        </span>
      </h1>

      {/* Los bordes de la foto se difuminan hacia los lados y hacia abajo para que no se vean cortes rectos. */}
      <div
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 22%, #000 78%, transparent), linear-gradient(to bottom, #000 62%, transparent 98%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to right, transparent, #000 22%, #000 78%, transparent), linear-gradient(to bottom, #000 62%, transparent 98%)",
          maskComposite: "intersect",
        }}
        className="foto absolute bottom-0 left-1/2 h-[58svh] w-[min(92vw,520px)] -translate-x-1/2 sm:h-[72svh] sm:w-[min(80vw,640px)]"
      >
        <Image
          src="/images/jeferson.png"
          alt="Jeferson Galvis"
          fill
          priority
          sizes="(min-width: 640px) 640px, 92vw"
          className="object-contain object-bottom"
        />
      </div>

      {/* Datos: arriba en celular, a los lados en computador */}
      <div className="datos container relative z-10 mx-auto flex h-full flex-col justify-between pb-8 pt-20 sm:pb-10">
        <p className="dato text-center text-sm text-accent sm:text-left">{"// Desarrollador Full Stack"}</p>
        <div className="flex flex-col items-center gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="dato max-w-[340px] text-center text-sm text-white/80 lg:rounded-2xl lg:bg-primary/70 lg:p-4 lg:text-left lg:backdrop-blur">
            <p className="hidden lg:block">Construyo aplicaciones web con Python, JavaScript y Java, desde la API hasta la interfaz.</p>
            <div className="flex lg:mt-4 justify-center gap-3 lg:justify-start">
              <a href="#proyectos" className="rounded-full bg-accent px-5 py-2 font-semibold text-primary transition hover:bg-accent-hover">
                Ver proyectos
              </a>
              <a href="/cv.pdf" download="Jeferson_Galvis_CV.pdf" className="rounded-full border border-white/20 bg-primary/60 px-5 py-2 transition hover:border-accent hover:text-accent">
                CV
              </a>
            </div>
          </div>
          <div className="dato hidden lg:block">
            <Social
              containerStyles="flex gap-3"
              iconStyles="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-primary/60 text-white/70 backdrop-blur transition hover:border-accent hover:text-accent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
