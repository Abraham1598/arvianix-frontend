import { useRef } from "react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Custom PC",
    subtitle: "Performance Engineered",
    image: "/Image2.jpeg",
    desc: "Setups premium optimizados para rendimiento extremo.",
  },
  {
    title: "MacBook Care",
    subtitle: "Precision Repair",
    image: "/Image4.jpeg",
    desc: "Mantenimiento profesional y limpieza avanzada.",
  },
  {
    title: "Logic Board",
    subtitle: "Advanced Diagnostics",
    image: "/Image5.jpeg",
    desc: "Diagnóstico y reparación especializada.",
  },
  {
    title: "Display Repair",
    subtitle: "Mobile Experience",
    image: "/Image12.jpeg",
    desc: "Cambio de pantalla premium.",
  },
  {
    title: "Optimization",
    subtitle: "System Performance",
    image: "/Image6.jpeg",
    desc: "Optimización completa de rendimiento.",
  },
];

export default function ShowroomSection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    const width = scrollRef.current.offsetWidth;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -width * 0.8 : width * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-[#050505] text-white py-28 relative">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <h2 className="text-5xl md:text-7xl font-semibold">
          Servicios Premium
        </h2>
        <p className="text-white/60 mt-4 max-w-xl">
          Experiencias diseñadas con precisión y estética minimalista.
        </p>
      </div>

      {/* BUTTONS */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-end gap-4 mb-6">

        <button
          onClick={() => scroll("left")}
          className="w-12 h-12 rounded-full border border-white/20 hover:bg-white/10 transition"
        >
          ←
        </button>

        <button
          onClick={() => scroll("right")}
          className="w-12 h-12 rounded-full border border-white/20 hover:bg-white/10 transition"
        >
          →
        </button>

      </div>

      {/* CAROUSEL */}
      <div
        ref={scrollRef}
        className="
          flex
          gap-8
          overflow-x-auto
          snap-x
          snap-mandatory
          scroll-smooth
          px-6 md:px-12
        "
        style={{ scrollbarWidth: "none" }}
      >

        {services.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="
              snap-center
              relative
              min-w-[85%]
              md:min-w-[45%]
              h-[500px]
              rounded-3xl
              overflow-hidden
              flex-shrink-0
              group
            "
          >

            <img
              src={item.image}
              alt={item.title}
              className="
                absolute inset-0
                w-full h-full
                object-cover
                transition duration-700
                group-hover:scale-105
              "
            />

            <div className="absolute inset-0 bg-black/40" />

            <div className="relative z-10 h-full flex flex-col justify-end p-10">

              <p className="text-white/70 text-sm mb-2">
                {item.subtitle}
              </p>

              <h3 className="text-4xl font-semibold">
                {item.title}
              </h3>

              <p className="text-white/70 mt-4 max-w-md">
                {item.desc}
              </p>

            </div>

          </motion.div>
        ))}

      </div>

      {/* PROGRESS INDICATOR */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8">
        <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-white"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>

      <style>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>

    </section>
  );
}