import type { Amostra } from "./types";

export async function exportCsv(samples: Amostra[]) {
  const Papa = await import("papaparse");
  const { saveAs } = await import("file-saver");
  const csv = Papa.unparse(samples.map(({ fenotipo, anticorpos, ...sample }) => ({ ...sample, fenotipo: JSON.stringify(fenotipo), anticorpos: JSON.stringify(anticorpos) })));
  saveAs(new Blob([csv], { type: "text/csv;charset=utf-8" }), "hemogen-amostras.csv");
}

export async function exportExcel(samples: Amostra[]) {
  const XLSX = await import("xlsx");
  const { saveAs } = await import("file-saver");
  const worksheet = XLSX.utils.json_to_sheet(samples.map(({ fenotipo, anticorpos, ...sample }) => ({ ...sample, fenotipo: JSON.stringify(fenotipo), anticorpos: JSON.stringify(anticorpos) })));
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Amostras");
  const output = XLSX.write(workbook, { type: "array", bookType: "xlsx" });
  saveAs(new Blob([output], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), "hemogen-relatorio.xlsx");
}

export async function exportPdf(samples: Amostra[]) {
  const { jsPDF } = await import("jspdf");
  await import("jspdf-autotable");
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text("HEMOGEN Analytics - Relatório Científico", 14, 18);
  doc.setFontSize(10);
  doc.text(`Total de amostras: ${samples.length}`, 14, 27);
  const rows = samples.map((sample) => [sample.data_coleta, sample.grupo_abo, sample.fator_rh, sample.idade, sample.municipio, sample.bairro]);
  (doc as jsPDF & { autoTable: (options: unknown) => void }).autoTable({
    head: [["Data", "ABO", "Rh", "Idade", "Município", "Bairro"]],
    body: rows,
    startY: 34,
  });
  doc.save("hemogen-relatorio.pdf");
}
