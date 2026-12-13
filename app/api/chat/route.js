import { instrucciones } from "@/lib/perfil";

export const runtime = "nodejs";
export const maxDuration = 60; // Vercel corta a los 10 s si no se indica

const MODELOS = [process.env.MODELO || "gemini-3.8-flash", process.env.MODELO_RESPALDO || "gemini-3.5-flash-lite"];
const MAX_MENSAJES = 8; // historial que se envía al modelo
const MAX_LARGO = 500; // caracteres por mensaje
const LIMITE = 20; // mensajes por visitante
const VENTANA = 60 * 60 * 1000; // por hora

// Límite simple en memoria. En Vercel se reinicia a veces, pero frena el abuso básico.
const visitas = new Map();
function permitido(ip) {
  const ahora = Date.now();
  const v = visitas.get(ip);
  if (!v || ahora - v.inicio > VENTANA) {
    visitas.set(ip, { inicio: ahora, total: 1 });
    return true;
  }
  v.total += 1;
  return v.total <= LIMITE;
}

const respuesta = (cuerpo, estado = 200) => Response.json(cuerpo, { status: estado });

async function preguntar(modelo, contents, clave) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": clave },
    signal: AbortSignal.timeout(25000), // si tarda mucho, pasa al modelo de respaldo
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: instrucciones }] },
      contents,
      generationConfig: { maxOutputTokens: 400, temperature: 0.3 },
    }),
  });
  if (!r.ok) throw new Error(`${modelo}: ${r.status}`);
  const datos = await r.json();
  const texto = datos?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
  if (!texto) throw new Error(`${modelo}: sin texto`);
  return texto;
}

export async function POST(req) {
  const clave = process.env.GEMINI_API_KEY;
  if (!clave) return respuesta({ error: "El asistente no está configurado." }, 503);

  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
  if (!permitido(ip)) return respuesta({ error: "Llegaste al límite de mensajes. Intenta más tarde o escríbeme por el formulario." }, 429);

  let mensajes;
  try {
    ({ mensajes } = await req.json());
  } catch {
    return respuesta({ error: "Solicitud no válida." }, 400);
  }
  if (!Array.isArray(mensajes) || mensajes.length === 0) return respuesta({ error: "Solicitud no válida." }, 400);

  const contents = mensajes
    .slice(-MAX_MENSAJES)
    .filter((m) => m && typeof m.texto === "string" && m.texto.trim())
    .map((m) => ({ role: m.rol === "bot" ? "model" : "user", parts: [{ text: m.texto.slice(0, MAX_LARGO) }] }));
  if (!contents.length || contents.at(-1).role !== "user") return respuesta({ error: "Solicitud no válida." }, 400);

  for (const modelo of MODELOS) {
    try {
      return respuesta({ texto: await preguntar(modelo, contents, clave) });
    } catch (e) {
      console.error("[chat]", e.message);
    }
  }
  return respuesta({ error: "El asistente no está disponible ahora. Escríbeme por el formulario de contacto." }, 502);
}
