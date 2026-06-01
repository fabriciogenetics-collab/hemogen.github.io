import { NextResponse } from "next/server";
import { amostras } from "@/lib/sample-data";
import { frequency } from "@/lib/statistics";

export async function POST(request: Request) {
  const { prompt } = await request.json();
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: "Configure OPENAI_API_KEY para ativar a IA científica." }, { status: 400 });
  }

  const context = {
    total: amostras.length,
    abo: frequency(amostras.map((sample) => sample.grupo_abo)),
    rh: frequency(amostras.map((sample) => sample.fator_rh)),
  };

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      input: [
        { role: "system", content: "Você é um assistente científico para hemoterapia e imunohematologia. Responda em português técnico, com cautela metodológica e sem inventar dados." },
        { role: "user", content: `Dados agregados: ${JSON.stringify(context)}\nSolicitação: ${prompt}` }
      ]
    }),
  });

  const data = await response.json();
  if (!response.ok) return NextResponse.json({ error: data.error?.message ?? "Falha na OpenAI." }, { status: response.status });
  return NextResponse.json({ text: data.output_text ?? "Resposta gerada, mas sem campo output_text." });
}
