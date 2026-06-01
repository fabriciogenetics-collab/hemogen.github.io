import type { LucideIcon } from "lucide-react";
import { Card } from "./ui/card";

export function StatCard({ label, value, helper, icon: Icon }: { label: string; value: string | number; helper?: string; icon: LucideIcon }) {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute right-4 top-4 rounded-2xl bg-red-50 p-3 text-red-700">
        <Icon className="h-6 w-6" />
      </div>
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-black text-[#0f2a4a]">{value}</p>
      {helper ? <p className="mt-2 text-sm text-slate-500">{helper}</p> : null}
    </Card>
  );
}
