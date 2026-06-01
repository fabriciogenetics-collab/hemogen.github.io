"use client";

import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardTitle } from "@/components/ui/card";
import { exportCsv, exportExcel, exportPdf } from "@/lib/exporters";
import { amostras } from "@/lib/sample-data";

export default function RelatoriosPage() {
  return (
    <>
      <PageHeader eyebrow="Publicação científica" title="Relatórios" description="Exportação de relatórios científicos em Excel, CSV e PDF, com tabelas, gráficos, estatísticas e resumo dos resultados." />
      <section className="grid gap-6 md:grid-cols-3">
        <Card><CardTitle>Excel</CardTitle><p className="mt-3 text-sm text-slate-600">Planilha com amostras, fenótipos e anticorpos.</p><button onClick={() => exportExcel(amostras)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f2a4a] px-4 py-3 font-bold text-white"><FileSpreadsheet className="h-4 w-4" /> Exportar XLSX</button></Card>
        <Card><CardTitle>CSV</CardTitle><p className="mt-3 text-sm text-slate-600">Arquivo interoperável para R, Python e SPSS.</p><button onClick={() => exportCsv(amostras)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white"><Download className="h-4 w-4" /> Exportar CSV</button></Card>
        <Card><CardTitle>PDF</CardTitle><p className="mt-3 text-sm text-slate-600">Relatório pronto para comitês e artigos.</p><button onClick={() => exportPdf(amostras)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 font-bold text-white"><FileText className="h-4 w-4" /> Gerar PDF</button></Card>
      </section>
    </>
  );
}
