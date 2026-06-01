export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <header className="mb-8 rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-700">{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-[#0f2a4a] sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600">{description}</p>
    </header>
  );
}
