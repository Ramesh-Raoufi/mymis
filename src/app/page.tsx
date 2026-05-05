import { ModuleCard } from "@/components/module-card";
import { Sidebar } from "@/components/sidebar";
import { StatCard } from "@/components/stat-card";
import { erpModules } from "@/data/modules";

const statCards = [
  {
    label: "Core domains",
    value: "6",
    detail: "The first milestone covers finance, sales, purchasing, inventory, HR, and admin/reporting.",
  },
  {
    label: "Planned features",
    value: "40+",
    detail: "The module map already includes the operational sections a real ERP foundation needs.",
  },
  {
    label: "Daily delivery",
    value: "Git-ready",
    detail: "This project is structured for incremental daily commits and future GitHub pushes.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#0f172a,_#020617_45%,_#020617)] text-slate-950">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        <Sidebar />

        <main className="flex-1 px-6 py-8 lg:px-10">
          <section className="rounded-[2rem] border border-white/10 bg-white/95 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <div className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-cyan-700">
                  mymis phase 1
                </div>
                <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950 lg:text-5xl">
                  A clean ERP foundation for finance, stock, sales, HR, and daily operations.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                  This first milestone sets up the product direction, module map, and interface shell for a
                  serious ERP platform with company branding, multi-currency support, inventory workflows,
                  accounting, POS, and printable business documents.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 lg:max-w-sm">
                <div className="text-sm font-medium text-slate-500">Today&apos;s focus</div>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                  <li>• Establish a new product foundation</li>
                  <li>• Define the ERP module architecture</li>
                  <li>• Prepare for iterative daily development</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {statCards.map((card) => (
                <StatCard key={card.label} {...card} />
              ))}
            </div>
          </section>

          <section className="mt-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-white">ERP module map</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                  These modules reflect the practical sections you asked for, plus the supporting systems a
                  real ERP platform needs to scale cleanly.
                </p>
              </div>
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              {erpModules.map((module) => (
                <ModuleCard key={module.title} module={module} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
