"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("Configure o Supabase para autenticar Administrador, Pesquisador ou Visualizador.");

  async function signIn() {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setMessage(error ? error.message : "Login realizado com sucesso.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Falha ao autenticar.");
    }
  }

  return (
    <>
      <PageHeader eyebrow="Segurança" title="Login Supabase Auth" description="Autenticação com perfis Administrador, Pesquisador e Visualizador, pronta para políticas RLS no PostgreSQL." />
      <Card className="mx-auto max-w-xl">
        <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-red-700" /> Acesso institucional</CardTitle>
        <div className="mt-6 grid gap-4">
          <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="email@instituicao.org" className="rounded-xl border px-4 py-3" />
          <input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Senha" type="password" className="rounded-xl border px-4 py-3" />
          <button onClick={signIn} className="rounded-xl bg-[#0f2a4a] px-4 py-3 font-bold text-white">Entrar</button>
          <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">{message}</p>
        </div>
      </Card>
    </>
  );
}
