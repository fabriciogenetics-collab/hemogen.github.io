import { AlertTriangle, Medal } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardTitle } from "@/components/ui/card";
import { amostras } from "@/lib/sample-data";

export default function RarosPage() {
  const rare = amostras.filter((sample) => sample.fator_rh === "Negativo" || (sample.grupo_abo === "AB" && sample.fator_rh === "Negativo") || sample.fenotipo?.k === false || (sample.anticorpos?.length ?? 0) > 0);
  return (
    <>
      <PageHeader eyebrow="Hemovigilância" title="Dashboard de doadores raros" description="Identificação automática de Rh negativo, AB negativo, fenótipos raros, anticorpos raros, ranking e alertas para busca ativa." />
      <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardTitle className="flex items-center gap-2"><Medal className="h-5 w-5 text-red-700" /> Ranking de raridade</CardTitle>
          <div className="mt-5 grid gap-3">
            {rare.map((sample, index) => <div key={sample.id} className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4"><div><p className="font-bold">#{index + 1} {sample.grupo_abo} {sample.fator_rh} - {sample.bairro}</p><p className="text-sm text-slate-500">{sample.observacoes}</p></div><span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-800">Alerta</span></div>)}
          </div>
        </Card>
        <Card className="bg-red-700 text-white">
          <CardTitle className="flex items-center gap-2 text-white"><AlertTriangle className="h-5 w-5" /> Alertas</CardTitle>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-sm text-red-50"><li>Priorizar confirmação molecular para fenótipos de alta raridade.</li><li>Acionar cadastro de doadores RhD negativos.</li><li>Monitorar anticorpos clinicamente significativos.</li></ul>
        </Card>
      </section>
    </>
  );
}
