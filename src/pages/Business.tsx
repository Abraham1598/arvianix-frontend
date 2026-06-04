import Navbar from "../components/Navbar";

const services = [
  "Infraestructura IT",
  "Cloud",
  "Servidores",
  "Redes",
  "Automatización",
  "Consultoría",
  "Soporte Empresarial",
  "Sistemas Internos",
];

export default function Business() {
  return (
    <div className="bg-[#050505] min-h-screen text-white">

      <Navbar />

      <section className="pt-40 px-6">

        <div className="max-w-7xl mx-auto">

          <p className="text-[#C6A15B] uppercase tracking-[0.3em] text-sm mb-5">
            Business Solutions
          </p>

          <h1 className="text-6xl md:text-7xl font-semibold tracking-tight max-w-4xl">
            Soluciones Empresariales.
          </h1>

          <p className="text-white/60 text-xl mt-8 max-w-2xl">
            Infraestructura moderna, soporte IT y soluciones cloud para empresas.
          </p>

        </div>

      </section>

      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {services.map((service) => (
            <div
              key={service}
              className="bg-white/[0.03] border border-white/10 rounded-3xl p-8"
            >
              <h3 className="text-2xl font-semibold">
                {service}
              </h3>
            </div>
          ))}

        </div>

      </section>

    </div>
  );
}