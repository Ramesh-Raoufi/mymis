import { erpModules } from "@/data/modules";

export function Sidebar() {
  return (
    <aside className="hidden w-80 shrink-0 border-r border-white/10 bg-slate-950/70 p-6 lg:block">
      <div className="mb-8">
        <div className="text-xs uppercase tracking-[0.35em] text-cyan-300">mymis</div>
        <h2 className="mt-3 text-2xl font-semibold text-white">ERP foundation</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          A serious starting point for a modular ERP system with room for finance, inventory,
          sales, purchasing, HR, reports, POS, and branding.
        </p>
      </div>

      <nav className="space-y-5">
        {erpModules.map((module) => (
          <section key={module.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-sm font-semibold text-white">{module.title}</h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">{module.description}</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-300">
              {module.items.slice(0, 4).map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </aside>
  );
}
