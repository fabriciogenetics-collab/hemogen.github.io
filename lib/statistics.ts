import type { Amostra } from "./types";

export function frequency<T extends string>(values: T[]) {
  const total = values.length || 1;
  const counts = values.reduce<Record<string, number>>((acc, value) => {
    acc[value] = (acc[value] ?? 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).map(([name, value]) => ({ name, value, percent: (value / total) * 100 }));
}

export function mean(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / (values.length || 1);
}

export function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
}

export function standardDeviation(values: number[]) {
  const avg = mean(values);
  const variance = values.reduce((sum, value) => sum + (value - avg) ** 2, 0) / Math.max(values.length - 1, 1);
  return Math.sqrt(variance);
}

export function confidenceInterval95(count: number, total: number) {
  const p = count / Math.max(total, 1);
  const margin = 1.96 * Math.sqrt((p * (1 - p)) / Math.max(total, 1));
  return { lower: Math.max(0, (p - margin) * 100), upper: Math.min(100, (p + margin) * 100) };
}

export function chiSquare(observed: number[]) {
  const total = observed.reduce((sum, value) => sum + value, 0);
  const expected = total / Math.max(observed.length, 1);
  return observed.reduce((sum, value) => sum + (value - expected) ** 2 / expected, 0);
}

export function mostFrequentPhenotype(samples: Amostra[]) {
  const signatures = samples.map((sample) => sample.fenotipo ? Object.entries(sample.fenotipo).filter(([, value]) => value === true).map(([key]) => key).join("+") : "Não informado");
  return frequency(signatures).sort((a, b) => b.value - a.value)[0]?.name ?? "Não informado";
}

export function mostFrequentAntibody(samples: Amostra[]) {
  const antibodies = samples.flatMap((sample) => sample.anticorpos?.map((item) => item.anticorpo) ?? []);
  return frequency(antibodies).sort((a, b) => b.value - a.value)[0]?.name ?? "Não identificado";
}
