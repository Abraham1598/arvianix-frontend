import DashboardLayout from "../layouts/DashboardLayout";

export default function Dashboard() {
  return (
    <DashboardLayout>

      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-semibold">
          Dashboard
        </h1>
        <p className="text-white/60">
          Bienvenido a Arvianix SaaS Panel
        </p>
      </div>

      {/* STATS CARDS */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-white/60 text-sm">Tickets abiertos</p>
          <h2 className="text-2xl font-semibold mt-2">12</h2>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-white/60 text-sm">Usuarios</p>
          <h2 className="text-2xl font-semibold mt-2">48</h2>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-white/60 text-sm">Ingresos</p>
          <h2 className="text-2xl font-semibold mt-2">$1,240</h2>
        </div>

      </div>

      {/* TICKETS SECTION */}
      <div className="mt-10">

        <h2 className="text-xl font-semibold mb-4">
          Tickets recientes
        </h2>

        <div className="space-y-3">

          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            PC no enciende - En diagnóstico
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            Cambio de pantalla - En reparación
          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}