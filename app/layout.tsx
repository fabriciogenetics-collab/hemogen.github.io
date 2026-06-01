import type { Metadata } from "next";
import { Activity, Database, FileText, FlaskConical, LayoutDashboard, MapPinned, Microscope, Search, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "HEMOGEN Analytics",
  description: "Plataforma biomédica para hemoterapia, imunohematologia e epidemiologia de grupos sanguíneos.",
};

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/amostras", label: "Amostras", icon: Database },
  { href: "/estatistica", label: "Estatística", icon: Activity },
  { href: "/mapa", label: "Mapa", icon: MapPinned },
  { href: "/relatorios", label: "Relatórios", icon: FileText },
  { href: "/pesquisas", label: "Pesquisa", icon: Search },
  { href: "/ia", label: "IA Científica", icon: Sparkles },
  { href: "/raros", label: "Doadores raros", icon: UsersRound },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="min-h-screen lg:grid lg:grid-cols-[300px_1fr]">
          <aside className="border-b border-slate-200 bg-[#0f2a4a] text-white lg:min-h-screen lg:border-b-0 lg:border-r">
            <div className="sticky top-0 p-6">
              <a href="/dashboard" className="flex items-center gap-3">
                <div className="rounded-2xl bg-red-600 p-3 shadow-lg shadow-red-950/20">
                  <Microscope className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-xl font-black tracking-tight">HEMOGEN</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-blue-100">Analytics</p>
                </div>
              </a>
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/10 p-4 text-sm text-blue-50">
                <p className="font-semibold">Hemoterapia + Imunohematologia</p>
                <p className="mt-1 text-blue-100">Monitoramento epidemiológico, fenótipos eritrocitários e anticorpos irregulares.</p>
              </div>
              <nav className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {navItems.map(({ href, label, icon: Icon }) => (
                  <a key={href} href={href} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-blue-50 transition hover:bg-white/15">
                    <Icon className="h-4 w-4 text-red-200" /> {label}
                  </a>
                ))}
              </nav>
              <a href="/login" className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#0f2a4a] shadow-sm">
                <ShieldCheck className="h-4 w-4 text-red-600" /> Login Supabase
              </a>
            </div>
          </aside>
          <main className="p-4 sm:p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
