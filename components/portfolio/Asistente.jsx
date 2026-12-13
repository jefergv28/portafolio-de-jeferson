"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaRobot, FaTimes, FaPaperPlane } from "react-icons/fa";

const sugerencias = ["¿Qué proyectos ha hecho?", "¿Qué tecnologías maneja?", "¿Cómo lo contacto?"];
const saludo = { rol: "bot", texto: "Hola, soy el asistente de Jeferson. Pregúntame por sus proyectos, tecnologías o cómo contactarlo." };
const MAX_SESION = 15;

export default function Asistente() {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState([saludo]);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const lista = useRef(null);
  const enviados = mensajes.filter((m) => m.rol === "yo").length;
  const agotado = enviados >= MAX_SESION;

  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight, behavior: "smooth" });
  }, [mensajes, cargando]);

  async function enviar(pregunta) {
    const t = pregunta.trim().slice(0, 500);
    if (!t || cargando || agotado) return;
    const nuevos = [...mensajes, { rol: "yo", texto: t }];
    setMensajes(nuevos);
    setTexto("");
    setCargando(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensajes: nuevos.slice(1) }),
      });
      const d = await r.json();
      setMensajes((m) => [...m, { rol: "bot", texto: d.texto || d.error || "No pude responder." }]);
    } catch {
      setMensajes((m) => [...m, { rol: "bot", texto: "Error de conexión. Intenta de nuevo." }]);
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {abierto && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Asistente del portafolio"
            className="flex h-[min(520px,75vh)] w-[min(360px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-primary px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-white">Asistente de Jeferson</p>
                <p className="text-xs text-white/50">Respuestas automáticas con IA</p>
              </div>
              <button onClick={() => setAbierto(false)} aria-label="Cerrar chat" className="text-white/60 transition hover:text-accent">
                <FaTimes />
              </button>
            </div>

            <div ref={lista} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
              {mensajes.map((m, i) => (
                <div key={i} className={m.rol === "yo" ? "flex justify-end" : "flex justify-start"}>
                  <p className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 leading-relaxed ${m.rol === "yo" ? "bg-accent text-primary" : "bg-primary text-white/90"}`}>
                    {m.texto}
                  </p>
                </div>
              ))}
              {cargando && <p className="text-xs text-white/50">Escribiendo…</p>}
              {mensajes.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {sugerencias.map((s) => (
                    <button key={s} onClick={() => enviar(s)} className="rounded-full border border-accent/50 px-3 py-1 text-xs text-accent transition hover:bg-accent hover:text-primary">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                enviar(texto);
              }}
              className="flex gap-2 border-t border-white/10 p-3"
            >
              <input
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                maxLength={500}
                disabled={agotado}
                placeholder={agotado ? "Límite alcanzado. Usa el formulario." : "Escribe tu pregunta…"}
                aria-label="Tu pregunta"
                className="flex-1 rounded-full border border-white/10 bg-primary px-4 py-2 text-sm text-white outline-none focus:border-accent"
              />
              <button type="submit" disabled={cargando || agotado || !texto.trim()} aria-label="Enviar" className="grid h-9 w-9 place-items-center rounded-full bg-accent text-primary transition hover:bg-accent-hover disabled:opacity-40">
                <FaPaperPlane className="text-xs" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setAbierto((a) => !a)}
        aria-label={abierto ? "Cerrar asistente" : "Abrir asistente"}
        className="grid h-14 w-14 place-items-center rounded-full bg-accent text-xl text-primary shadow-lg shadow-accent/30 transition hover:scale-105 hover:bg-accent-hover"
      >
        {abierto ? <FaTimes /> : <FaRobot />}
      </button>
    </div>
  );
}
