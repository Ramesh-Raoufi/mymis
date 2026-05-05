import type { ErpModule } from "@/data/modules";

export function ModuleCard({ module }: { module: ErpModule }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-950">{module.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{module.description}</p>
        </div>
        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-700">
          {module.items.length} items
        </span>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {module.items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700"
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}
