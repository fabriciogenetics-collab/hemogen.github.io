import { FlaskConical } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardTitle } from "@/components/ui/card";

export default function PesquisasPage() {
  return (
    <>
      <PageHeader eyebrow="Pesquisa epidemiológica" title="Módulo de pesquisa" description="Selecione períodos, filtre populações, compare grupos e exporte resultados para análise científica reproduzível." />
      <Card>
        <CardTitle className="flex items-center gap-2"><FlaskConical className="h-5 w-5 text-red-700" /> Protocolo analítico</CardTitle>
        <form className="mt-6 grid gap-4 md:grid-cols-4">
          <label className="grid gap-2 text-sm font-semibold">Início<input type="date" className="rounded-xl border px-4 py-3" /></label>
          <label className="grid gap-2 text-sm font-semibold">Fim<input type="date" className="rounded-xl border px-4 py-3" /></label>
          <label className="grid gap-2 text-sm font-semibold">População<select className="rounded-xl border px-4 py-3"><option>Todos</option><option>Rh negativo</option><option>Gestantes</option><option>Doadores raros</option></select></label>
          <label className="grid gap-2 text-sm font-semibold">Comparar por<select className="rounded-xl border px-4 py-3"><option>ABO</option><option>Rh</option><option>Município</option><option>Fenótipo</option></select></label>
        </form>
        <div className="mt-6 rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">Plano: aplicar filtros em consultas Supabase, gerar tabela 2xN, calcular Qui-quadrado e exportar o pacote analítico.</div>
      </Card>
    </>
  );
}
