import { motion } from "framer-motion";

export default function MoreServicesSection() {
  return (
    <section className="bg-[#050505] text-white py-32">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
        <h2 className="text-5xl md:text-7xl font-semibold tracking-tight">
          Más Servicios
        </h2>
        <p className="text-white/60 mt-6 max-w-2xl text-lg">
          Continuamos ofreciendo soluciones técnicas de alto nivel.
        </p>
      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-10">

        {/* IMAGE 1 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[40px] overflow-hidden h-[700px] group"
        >
          <img
            src="/Image1.jpeg"
            alt="Servicio 1"
            className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 h-full flex flex-col justify-end p-14">
            <h3 className="text-5xl font-semibold">
              Servicio Especializado
            </h3>
          </div>
        </motion.div>

        {/* IMAGE 3 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative rounded-[40px] overflow-hidden h-[700px] group"
        >
          <img
            src="/Image3.jpeg"
            alt="Servicio 2"
            className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 h-full flex flex-col justify-end p-14">
            <h3 className="text-5xl font-semibold">
              Solución Técnica Premium
            </h3>
          </div>
        </motion.div>

      </div>

    </section>
  );
}