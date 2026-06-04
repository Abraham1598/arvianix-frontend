import { motion } from "framer-motion";

const cards = [
  {
    title: "PC Performance",
    subtitle: "Equipos ensamblados para máximo rendimiento.",
    image: "/Image2.jpeg",
    button1: "Explorar",
    button2: "Detalles",
  },
  {
    title: "MacBook Care",
    subtitle: "Limpieza interna y mantenimiento premium.",
    image: "/Image4.jpeg",
    button1: "Ver servicio",
    button2: "Más info",
  },
  {
    title: "Logic Board Repair",
    subtitle: "Reparación avanzada de placas MacBook.",
    image: "/Image5.jpeg",
    button1: "Diagnóstico",
    button2: "Detalles",
  },
  {
    title: "Display Replacement",
    subtitle: "Cambio profesional de pantallas móviles.",
    image: "/Image12.jpeg",
    button1: "Cotizar",
    button2: "Más info",
  },
  {
    title: "Cloud Protection",
    subtitle: "Resguardo seguro de datos y backups.",
    image: "/Image9.jpeg",
    button1: "Explorar",
    button2: "Seguridad",
  },
];

export default function ArvianixCard() {
  return (
    <section className="bg-black py-24 px-6 md:px-10">

      <div className="grid md:grid-cols-2 gap-6">

        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
            className="relative h-[520px] overflow-hidden rounded-3xl group"
          >

            {/* IMAGEN */}
            <img
              src={card.image}
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover 
                         group-hover:scale-105 transition duration-700"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/70" />

            {/* CONTENIDO */}
            <div className="relative z-10 flex flex-col justify-between h-full p-10">

              <div>
                <p className="text-white/70 text-sm uppercase tracking-[0.2em]">
                  Arvianix Experience
                </p>

                <h2 className="text-4xl md:text-5xl font-semibold mt-3 text-white">
                  {card.title}
                </h2>

                <p className="mt-4 text-white/75 max-w-md text-lg">
                  {card.subtitle}
                </p>
              </div>

              {/* BOTONES */}
              <div className="flex gap-4">

                <button
                  className="px-8 py-3 rounded-xl 
                             bg-gradient-to-r from-[#C6A15B] to-[#E5C97B]
                             text-black font-semibold
                             hover:scale-105 transition"
                >
                  {card.button1}
                </button>

                <button
                  className="px-8 py-3 rounded-xl 
                             bg-white/10 border border-white/20
                             backdrop-blur-xl
                             hover:bg-white/20 transition"
                >
                  {card.button2}
                </button>

              </div>

            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}