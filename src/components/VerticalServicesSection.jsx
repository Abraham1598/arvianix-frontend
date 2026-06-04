import { motion } from "framer-motion";

export default function VerticalServicesSection() {
  return (
    <section className="bg-[#050505] text-white py-28">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <h2 className="text-5xl md:text-6xl font-semibold tracking-tight">
          Servicios Especializados
        </h2>
        <p className="text-white/60 mt-6 max-w-2xl text-lg">
          Soluciones técnicas avanzadas con enfoque profesional.
        </p>
      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-8">

        {/* SERVICIO 1 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden h-[600px] group"
        >
          <img
            src="/Image8.jpeg"
            alt="Service 1"
            className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 h-full flex flex-col justify-end p-10">
            <h3 className="text-4xl font-semibold">
              Servicio Técnico Avanzado
            </h3>
          </div>
        </motion.div>

        {/* SERVICIO 2 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-3xl overflow-hidden h-[600px] group"
        >
          <img
            src="/Image9.jpeg"
            alt="Service 2"
            className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 h-full flex flex-col justify-end p-10">
            <h3 className="text-4xl font-semibold">
              Reparación Premium
            </h3>
          </div>
        </motion.div>

      </div>

    </section>
  );
}