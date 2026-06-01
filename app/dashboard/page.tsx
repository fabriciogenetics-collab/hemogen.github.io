import { Droplets, FlaskConical, Sigma, TestTube2, UsersRound } from "lucide-react";
import { BarPanel, PiePanel, TimeSeriesPanel } from "@/components/charts";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { Card, CardTitle } from "@/components/ui/card";
import { amostras } from "@/lib/sample-data";
import { frequency, mostFrequentAntibody, mostFrequentPhenotype } from "@/lib/statistics";

export default function DashboardPage() {
  const abo = frequency(amostras.map((sample) => sample.grupo_abo));
  const rh = frequency(amostras.map((sample) => sample.fator_rh));
  const rhPositive = amostras.filter((sample) => sample.fator_rh === "Positivo").length;
  const rhNegative = amostras.filter((sample) => sample.fator_rh === "Negativo").length;
  const timeline = frequency(amostras.map((sample) => sample.data_coleta.slice(0, 7))).sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <PageHeader eyebrow="Visão operacional" title="Dashboard principal" description="Indicadores consolidados de grupos ABO, fator Rh, fenótipos eritrocitários, anticorpos irregulares e evolução temporal das coletas." />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={UsersRound} label="Total de amostras" value={amostras.length} helper="Base de demonstração pronta para Supabase" />
        <StatCard icon={Droplets} label="Rh positivo" value={rhPositive} helper="Total absoluto" />
        <StatCard icon={Droplets} label="Rh negativo" value={rhNegative} helper="Inclui alertas para raros" />
        <StatCard icon={FlaskConical} label="Anticorpo frequente" value={mostFrequentAntibody(amostras)} helper="Triagem irregular" />
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card><CardTitle>Frequência ABO</CardTitle><BarPanel data={abo} /></Card>
        <Card><CardTitle>Frequência Rh</CardTitle><PiePanel data={rh} /></Card>
        <Card><CardTitle>Linha temporal de coletas</CardTitle><TimeSeriesPanel data={timeline} /></Card>
      </section>
      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardTitle className="flex items-center gap-2"><TestTube2 className="h-5 w-5 text-red-700" /> Fenótipo mais frequente</CardTitle>
          <p className="mt-4 rounded-2xl bg-slate-50 p-4 font-mono text-sm text-slate-700">{mostFrequentPhenotype(amostras)}</p>
        </Card>
        <Card>
          <CardTitle className="flex items-center gap-2"><Sigma className="h-5 w-5 text-red-700" /> Governança analítica</CardTitle>
          <p className="mt-4 text-slate-600">Dashboards usam funções estatísticas tipadas e estão preparados para substituir os dados de demonstração por consultas Supabase com RLS.</p>
        </Card>
      </section>
    </>
  );
}
