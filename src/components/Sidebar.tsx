export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-black border-r border-white/10 p-6 fixed">

      <div className="text-xl font-semibold mb-10">
        <span className="text-[#C6A15B]">Arvianix</span>
      </div>

      <nav className="flex flex-col gap-4 text-white/70 text-sm">

        <a className="hover:text-white transition">Dashboard</a>
        <a className="hover:text-white transition">Tickets</a>
        <a className="hover:text-white transition">Usuarios</a>
        <a className="hover:text-white transition">Productos</a>

      </nav>

    </aside>
  );
}