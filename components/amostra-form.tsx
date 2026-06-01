"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { amostraSchema, type AmostraFormValues } from "@/lib/schemas";

const defaults: AmostraFormValues = {
  data_coleta: "",
  grupo_abo: "O",
  fator_rh: "Positivo",
  sexo: "Não informado",
  idade: 0,
  municipio: "",
  bairro: "",
  unidade_coleta: "",
  observacoes: "",
};

export function AmostraForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<AmostraFormValues>({ resolver: zodResolver(amostraSchema), defaultValues: defaults });

  function onSubmit(values: AmostraFormValues) {
    window.alert(`Amostra validada para ${values.municipio}/${values.bairro}. Conecte ao Supabase para persistir.`);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4">
      <label className="grid gap-2 text-sm font-semibold text-slate-700">Data da coleta<input {...register("data_coleta")} type="date" className="rounded-xl border border-slate-200 px-4 py-3 outline-none ring-red-200 focus:ring" />{errors.data_coleta ? <span className="text-xs text-red-700">{errors.data_coleta.message}</span> : null}</label>
      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">ABO<select {...register("grupo_abo")} className="rounded-xl border border-slate-200 px-4 py-3"><option>O</option><option>A</option><option>B</option><option>AB</option></select></label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">Rh<select {...register("fator_rh")} className="rounded-xl border border-slate-200 px-4 py-3"><option>Positivo</option><option>Negativo</option></select></label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-slate-700">Sexo<select {...register("sexo")} className="rounded-xl border border-slate-200 px-4 py-3"><option>Feminino</option><option>Masculino</option><option>Outro</option><option>Não informado</option></select></label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700">Idade<input {...register("idade")} type="number" className="rounded-xl border border-slate-200 px-4 py-3 outline-none ring-red-200 focus:ring" />{errors.idade ? <span className="text-xs text-red-700">{errors.idade.message}</span> : null}</label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700">Município<input {...register("municipio")} className="rounded-xl border border-slate-200 px-4 py-3 outline-none ring-red-200 focus:ring" />{errors.municipio ? <span className="text-xs text-red-700">{errors.municipio.message}</span> : null}</label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700">Bairro<input {...register("bairro")} className="rounded-xl border border-slate-200 px-4 py-3 outline-none ring-red-200 focus:ring" />{errors.bairro ? <span className="text-xs text-red-700">{errors.bairro.message}</span> : null}</label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700">Unidade de coleta<input {...register("unidade_coleta")} className="rounded-xl border border-slate-200 px-4 py-3 outline-none ring-red-200 focus:ring" />{errors.unidade_coleta ? <span className="text-xs text-red-700">{errors.unidade_coleta.message}</span> : null}</label>
      <textarea {...register("observacoes")} placeholder="Observações" className="min-h-28 rounded-xl border border-slate-200 px-4 py-3" />
      <button type="submit" className="rounded-xl bg-red-700 px-4 py-3 font-bold text-white">Salvar amostra</button>
    </form>
  );
}
