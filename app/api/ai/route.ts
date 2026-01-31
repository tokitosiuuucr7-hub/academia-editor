import OpenAI from "openai";

export const runtime = "nodejs"; // fuerza runtime de Node, no edge

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { texto, modo } = await req.json();

    if (!texto || !modo) {
      return new Response(
        JSON.stringify({ error: "Texto o modo faltante" }),
        { status: 400 }
      );
    }

    let prompt = "";

    switch (modo) {
      case "corregir":
        prompt =
          "Corrige ortografía, gramática y puntuación del siguiente texto, manteniendo el significado y el tono académico. Devuelve solo la versión corregida:\n\n" +
          texto;
        break;

      case "resumir":
        prompt =
          "Resume el siguiente texto de forma clara, estructurada y académica. Devuelve solo el resumen:\n\n" +
          texto;
        break;

      case "redactar":
        prompt =
          "Redacta un texto académico claro y coherente a partir de estas ideas. Devuelve solo el texto redactado:\n\n" +
          texto;
        break;

      case "humanizar":
        prompt =
          "Reescribe el siguiente texto para que suene natural y humano, sin parecer generado por IA. Devuelve solo la nueva versión:\n\n" +
          texto;
        break;

      case "organizar":
        prompt =
          "Organiza el siguiente texto en introducción, desarrollo y conclusión, con buena redacción académica. Devuelve solo la versión organizada:\n\n" +
          texto;
        break;

      case "mejorar":
        prompt =
          "Mejora el nivel académico, vocabulario y fluidez del siguiente texto sin cambiar su significado. Devuelve solo la versión mejorada:\n\n" +
          texto;
        break;

      case "parafrasear":
        prompt =
          "Parafrasea el siguiente texto manteniendo la idea original, con buena redacción académica. Devuelve solo el texto parafraseado:\n\n" +
          texto;
        break;

      case "detectarIA":
        prompt =
          "Analiza de forma orientativa si el siguiente texto podría haber sido generado por IA. Explica brevemente tu razonamiento y da un porcentaje aproximado:\n\n" +
          texto;
        break;

      case "plagio":
        prompt =
          "Revisa el siguiente texto buscando repeticiones internas y posibles riesgos académicos por plagio. Señala los fragmentos conflictivos y sugiere mejoras:\n\n" +
          texto;
        break;

      default:
        prompt = texto;
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const output =
      completion.choices[0]?.message?.content?.trim() ||
      "Sin respuesta de la IA";

    return new Response(JSON.stringify({ resultado: output }), {
      status: 200,
    });
  } catch (error: any) {
    console.error("Error en OpenAI:", error);

    const message =
      error?.response?.data?.error?.message ||
      error?.message ||
      "Error procesando el texto con IA";

    return new Response(JSON.stringify({ error: message }), {
      status: 500,
    });
  }
}
