"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";

// Fila que corre sola y acelera (o cambia de sentido) según la velocidad del scroll.
function Fila({ items, base }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocidad = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocidad, [-1500, 0, 1500], [-5, 0, 5], { clamp: false });
  const sentido = useRef(1);
  const pos = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    const f = factor.get();
    if (f < 0) sentido.current = -1;
    else if (f > 0) sentido.current = 1;
    x.set(x.get() + sentido.current * base * (delta / 1000) * (1 + Math.abs(f)));
  });

  // El contenido va dos veces para que el bucle no tenga cortes.
  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div style={{ x: pos }} className="flex shrink-0">
        {[0, 1].map((copia) => (
          <div key={copia} aria-hidden={copia === 1} className="flex shrink-0 items-center">
            {items.map(([Icono, nombre]) => (
              <span key={nombre} className="mx-6 flex items-center gap-4 text-4xl font-extrabold uppercase sm:text-6xl">
                <Icono className="text-accent" />
                <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.6)]">{nombre}</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Cinta({ arriba, abajo }) {
  return (
    <div className="-rotate-2 space-y-4 border-y border-accent/20 bg-surface/60 py-6">
      <Fila items={arriba} base={-3} />
      <Fila items={abajo} base={3} />
    </div>
  );
}
