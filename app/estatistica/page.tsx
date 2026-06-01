import { Sigma } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardTitle } from "@/components/ui/card";
import { amostras } from "@/lib/sample-data";
import { chiSquare, confidenceInterval95, frequency, mean, median, standardDeviation } from "@/lib/statistics";
import { formatPercent } from "@/lib/utils";

export default function EstatisticaPage() {
  const abo = frequency(amostras.map((sample) => sample.grupo_abo));
  const ages = amostras.map((sample) => sample.idade);
  const chi = chiSquare(abo.map((item) => item.value));
  return (
    <>
      <PageHeader eyebrow="Bioestatística" title="Módulo estatístico" description="Cálculos automáticos de frequência absoluta, frequência relativa, IC95%, média, mediana, desvio padrão e estatística Qui-quadrado." />
      <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardTitle>Tabela científica - frequência ABO</CardTitle>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50"><tr>{["Grupo", "n", "%", "IC95%"].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {abo.map((row) => { const ci = confidenceInterval95(row.value, amostras.length); return <tr key={row.name}><td className="px-4 py-3 font-bold">{row.name}</td><td className="px-4 py-3">{row.value}</td><td className="px-4 py-3">{formatPercent(row.percent)}</td><td className="px-4 py-3">{formatPercent(ci.lower)} - {formatPercent(ci.upper)}</td></tr>; })}
              </tbody>
            </table>
          </div>
        </Card>
        <Card>
          <CardTitle className="flex items-center gap-2"><Sigma className="h-5 w-5 text-red-700" /> Estatísticas</CardTitle>
          <dl className="mt-5 grid gap-3 text-sm">
            <div className="rounded-2xl bg-slate-50 p-4"><dt className="text-slate-500">Média de idade</dt><dd className="text-2xl font-black text-[#0f2a4a]">{mean(ages).toFixed(1)}</dd></div>
            <div className="rounded-2xl bg-slate-50 p-4"><dt className="text-slate-500">Mediana</dt><dd className="text-2xl font-black text-[#0f2a4a]">{median(ages).toFixed(1)}</dd></div>
            <div className="rounded-2xl bg-slate-50 p-4"><dt className="text-slate-500">Desvio padrão</dt><dd className="text-2xl font-black text-[#0f2a4a]">{standardDeviation(ages).toFixed(2)}</dd></div>
            <div className="rounded-2xl bg-red-50 p-4"><dt className="text-red-700">Qui-quadrado ABO</dt><dd className="text-2xl font-black text-red-800">{chi.toFixed(2)}</dd></div>
          </dl>
        </Card>
      </section>
    </>
  );
}
