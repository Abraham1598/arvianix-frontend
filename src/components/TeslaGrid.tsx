import { motion } from "framer-motion";

const cards = [
  {
    title: "PC Custom Architecture",
    subtitle: "Equipos diseñados para rendimiento extremo.",
    image: "/Image2.jpg",
  },
  {
    title: "MacBook Deep Care",
    subtitle: "Limpieza interna y mantenimiento premium.",
    image: "/Image4.jpg",
  },
  {
    title: "Logic Board Recovery",
    subtitle: "Reparación avanzada de placa MacBook.",
    image: "/Image5.jpg",
  },
  {
    title: "Display Replacement",
    subtitle: "Cambio de pantalla con precisión profesional.",
    image: "/Image12.jpg",
  },
  {
    title: "Cloud Data Protection",
    subtitle: "Resguardo seguro y migración inteligente.",
    image: "/Image9.jpg",
  },
];

export default function TeslaGrid() {
  return (
    <section className="bg-[#0A0A0A] py-24 px-6 md:px-12">

      <div className="max-w-7xl mx-auto">

        {/* TITULO */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-semibold text-white tracking-tight">
            Tecnología{" "}
            <span className="bg-gradient-to-r from-[#E5C97B] via-[#C6A15B] to-[#8F6A2E] bg-clip-text text-transparent">
              Premium
            </span>
          </h2>

          <p className="text-white/50 mt-6 text-lg">
            Servicios diseñados para una experiencia de alto nivel.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="relative h-[500px] overflow-hidden rounded-3xl border border-white/10 group"
            >

              {/* IMAGEN */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/80" />

              {/* CONTENIDO */}
              <div className="relative z-10 h-full flex flex-col justify-end p-10">

                <h3 className="text-4xl md:text-5xl font-semibold text-white">
                  {card.title}
                </h3>

                <p className="text-white/70 mt-4 max-w-md text-lg">
                  {card.subtitle}
                </p>

                <div className="flex gap-4 mt-8">

                  <button
                    className="px-6 py-3 rounded-xl
                    bg-gradient-to-r from-[#C6A15B] to-[#E5C97B]
                    text-black font-semibold
                    hover:scale-105 transition"
                  >
                    Explorar
                  </button>

                  <button
                    className="px-6 py-3 rounded-xl
                    border border-white/20
                    text-white
                    hover:border-white/50 transition"
                  >
                    Más información
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}