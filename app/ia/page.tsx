"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardTitle } from "@/components/ui/card";

export default function IaPage() {
  const [prompt, setPrompt] = useState("Interprete a frequência ABO/Rh e sugira uma seção de resultados em português científico.");
  const [result, setResult] = useState("A resposta da IA científica aparecerá aqui.");
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    const response = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
    const data = await response.json();
    setResult(data.text ?? data.error ?? "Sem resposta.");
    setLoading(false);
  }

  return (
    <>
      <PageHeader eyebrow="Inteligência científica" title="IA para redação biomédica" description="Integração com OpenAI para gerar seção de resultados, discussão científica, interpretação estatística e sugestões de conclusão." />
      <section className="grid gap-6 lg:grid-cols-2">
        <Card><CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-red-700" /> Prompt científico</CardTitle><textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} className="mt-5 min-h-64 w-full rounded-2xl border p-4" /><button onClick={generate} disabled={loading} className="mt-4 rounded-xl bg-red-700 px-5 py-3 font-bold text-white disabled:opacity-60">{loading ? "Gerando..." : "Gerar interpretação"}</button></Card>
        <Card><CardTitle>Resultado</CardTitle><div className="mt-5 min-h-64 whitespace-pre-wrap rounded-2xl bg-slate-50 p-5 text-sm leading-7 text-slate-700">{result}</div></Card>
      </section>
    </>
  );
}
