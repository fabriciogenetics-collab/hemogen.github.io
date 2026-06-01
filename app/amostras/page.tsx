import { CalendarDays, Edit3, Filter, Search, Trash2 } from "lucide-react";
import { AmostraForm } from "@/components/amostra-form";
import { PageHeader } from "@/components/page-header";
import { Card, CardTitle } from "@/components/ui/card";
import { amostras } from "@/lib/sample-data";

export default function AmostrasPage() {
  return (
    <>
      <PageHeader eyebrow="Cadastro laboratorial" title="Amostras" description="Formulário validável para inclusão, edição, exclusão e busca avançada por data, município, bairro, grupo sanguíneo e fator Rh." />
      <section className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <Card>
          <CardTitle>Nova amostra</CardTitle>
          <AmostraForm />
        </Card>
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle>Busca avançada</CardTitle>
            <div className="flex gap-2 text-sm"><span className="rounded-full bg-slate-100 px-3 py-2"><Filter className="mr-1 inline h-4 w-4" />Filtros</span><span className="rounded-full bg-slate-100 px-3 py-2"><Search className="mr-1 inline h-4 w-4" />Pesquisa</span></div>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-600"><tr>{["Data", "ABO/Rh", "Idade", "Município", "Bairro", "Unidade", "Ações"].map((h) => <th key={h} className="px-4 py-3 font-bold">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {amostras.map((sample) => <tr key={sample.id} className="hover:bg-slate-50"><td className="px-4 py-3"><CalendarDays className="mr-2 inline h-4 w-4 text-red-700" />{sample.data_coleta}</td><td className="px-4 py-3 font-bold">{sample.grupo_abo} {sample.fator_rh}</td><td className="px-4 py-3">{sample.idade}</td><td className="px-4 py-3">{sample.municipio}</td><td className="px-4 py-3">{sample.bairro}</td><td className="px-4 py-3">{sample.unidade_coleta}</td><td className="px-4 py-3"><Edit3 className="mr-2 inline h-4 w-4" /><Trash2 className="inline h-4 w-4 text-red-700" /></td></tr>)}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </>
  );
}
