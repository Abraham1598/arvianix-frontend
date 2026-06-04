import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const services = [
  { title: "Custom PC", image: "/Image2.jpeg" },
  { title: "MacBook Care", image: "/Image4.jpeg" },
  { title: "Logic Board", image: "/Image5.jpeg" },
  { title: "Display Repair", image: "/Image12.jpeg" },
  { title: "Optimization", image: "/Image6.jpeg" },
];

export default function ShowroomSection() {
  const containerRef = useRef(null);
  const [active, setActive] = useState(0);

  const scroll = (direction) => {
    if (!containerRef.current) return;

    const width = containerRef.current.offsetWidth;

    containerRef.current.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  // Auto-scroll tipo showcase
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % services.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#050505] text-white py-28 relative">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <h2 className="text-5xl md:text-7xl font-semibold">
          Servicios Premium
        </h2>
        <p className="text-white/60 mt-4 max-w-xl">
          Experiencia controlada estilo Tesla / Apple.
        </p>
      </div>

      {/* CONTROLS OVERLAY (como Tesla) */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-4">
        <button
          onClick={() => scroll("left")}
          className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 hover:bg-white/10 transition"
        >
          ←
        </button>

        <button
          onClick={() => scroll("right")}
          className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 hover:bg-white/10 transition"
        >
          →
        </button>
      </div>

      {/* CAROUSEL */}
      <div
        ref={containerRef}
        className="
          flex
          gap-10
          overflow-x-auto
          snap-x
          snap-mandatory
          scroll-smooth
          px-6 md:px-20
        "
        style={{ scrollbarWidth: "none" }}
      >
        {services.map((item, i) => {
          const isActive = i === active;

          return (
            <motion.div
              key={i}
              animate={{
                scale: isActive ? 1 : 0.92,
              }}
              transition={{ duration: 0.6 }}
              className="
                snap-center
                relative
                min-w-[85%]
                md:min-w-[60%]
                lg:min-w-[50%]
                h-[520px]
                rounded-3xl
                overflow-hidden
                flex-shrink-0
                group
              "
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.title}
                className="
                  absolute inset-0
                  w-full h-full
                  object-cover
                  transition duration-1000
                  group-hover:scale-110
                "
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/40" />

              {/* CONTENT */}
              <div className="relative z-10 h-full flex flex-col justify-end p-12">

                <h3 className="text-4xl md:text-5xl font-semibold">
                  {item.title}
                </h3>

              </div>
            </motion.div>
          );
        })}
      </div>

      {/* PROGRESS INDICATOR */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 mt-8">
        <div className="flex gap-2">
          {services.map((_, i) => (
            <div
              key={i}
              className={`h-[3px] flex-1 rounded-full transition ${
                i === active ? "bg-white" : "bg-white/20"
              }`}
            />
          ))}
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