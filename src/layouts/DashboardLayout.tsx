import Sidebar from "../components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#050505] text-white min-h-screen flex">

      <Sidebar />

      <main className="ml-64 flex-1 p-10">
        {children}
      </main>

    </div>
  );
}