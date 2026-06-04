import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";

function HeroVideo({ src }: { src: string }) {

  const ref = useRef<HTMLVideoElement>(null);

  const isInView = useInView(ref, {
    margin: "-100px",
  });

  useEffect(() => {

    if (!ref.current) return;

    if (isInView) {
      ref.current.playbackRate = 0.8;
      ref.current.play().catch(() => {});
    } else {
      ref.current.pause();
    }

  }, [isInView]);

  return (
    <video
      ref={ref}
      className="w-full h-full object-cover"
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      style={{
        filter: "contrast(1.08) saturate(1.15) brightness(0.9)",
      }}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

const services = [
  {
    title: "Gaming Builds",
    desc: "PCs gamer premium con RTX, RGB y configuraciones extremas.",
    image: "/PcService1.jpg",
  },

  {
    title: "Workstation Lab",
    desc: "Equipos profesionales para edición, IA, render y productividad.",
    image: "/PcService2.jpg",
  },

  {
    title: "Cooling Systems",
    desc: "Refrigeración líquida, airflow y optimización térmica avanzada.",
    image: "/PcService3.jpg",
  },

  {
    title: "Upgrade & Performance",
    desc: "SSD NVMe, RAM, BIOS tuning y mejoras de alto rendimiento.",
    image: "/PcService4.jpg",
  },
];

const stats = [
  {
    value: "+2200",
    label: "PCs ensambladas",
  },

  {
    value: "RTX",
    label: "Gaming Systems",
  },

  {
    value: "DDR5",
    label: "High Performance",
  },

  {
    value: "24/7",
    label: "Support",
  },
];

const brands = [
  "ASUS",
  "MSI",
  "GIGABYTE",
  "CORSAIR",
  "NZXT",
  "AMD",
  "INTEL",
  "NVIDIA",
];

export default function PcService() {

  return (
    <div className="bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center">

        <div className="absolute inset-0">

          <HeroVideo src="/Pc6.mp4" />

          {/* DARK CINEMATIC OVERLAY */}
          <div className="absolute inset-0 bg-black/45" />

          {/* PREMIUM GRADIENT */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />

          {/* CYAN LIGHT */}
          <div className="absolute inset-0 bg-[#66E3FF]/[0.06]" />

          {/* VIGNETTE */}
          <div
            className="
              absolute inset-0
              shadow-[inset_0_0_220px_rgba(0,0,0,0.95)]
            "
          />

        </div>

        <div className="relative z-10 text-center px-6">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="
              text-[#66E3FF]
              uppercase
              tracking-[0.45em]
              text-sm
              mb-6
            "
          >
            ARVIANIX PERFORMANCE LAB
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="
              text-5xl
              md:text-8xl
              font-semibold
              tracking-tight
              max-w-6xl
              mx-auto
              leading-none
            "
          >
            High Performance PCs
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="
              mt-8
              max-w-3xl
              mx-auto
              text-white/70
              text-lg
              md:text-xl
              leading-relaxed
            "
          >
            Gaming rigs, workstation builds
            y optimización premium para
            sistemas de alto rendimiento.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-5 mt-12"
          >

            <a
              href="https://wa.me/59891878891"
              className="
                px-8
                py-4
                rounded-2xl
                bg-[#66E3FF]
                text-black
                font-semibold
                hover:scale-105
                transition
              "
            >
              Contactar
            </a>

            <a
              href="#services"
              className="
                px-8
                py-4
                rounded-2xl
                border border-white/15
                hover:border-white/40
                transition
              "
            >
              Ver servicios
            </a>

          </motion.div>

        </div>

      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="px-6 md:px-20 py-32"
      >

        <div className="text-center mb-20">

          <p className="text-[#66E3FF] uppercase tracking-[0.3em] text-sm mb-4">
            Especialidades
          </p>

          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Servicios Premium
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {services.map((service, i) => (

            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="
                group
                relative
                overflow-hidden
                rounded-[38px]
                min-h-[620px]
                border border-white/10
                bg-black
              "
            >

              {/* IMAGE */}
              <img
                src={service.image}
                alt={service.title}
                className="
                  absolute inset-0
                  w-full
                  h-full
                  object-cover
                  scale-100
                  group-hover:scale-110
                  transition-transform
                  duration-[4000ms]
                  ease-out
                "
              />

              {/* OVERLAY */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-black
                  via-black/25
                  to-transparent
                "
              />

              {/* CYAN GLOW */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-br
                  from-[#66E3FF]/10
                  to-transparent
                  opacity-70
                "
              />

              {/* CONTENT */}
              <div
                className="
                  absolute bottom-0 left-0
                  w-full
                  p-10
                "
              >

                <div
                  className="
                    backdrop-blur-md
                    bg-black/20
                    border border-white/10
                    rounded-3xl
                    p-6
                  "
                >

                  <p
                    className="
                      text-[#66E3FF]
                      uppercase
                      tracking-[0.3em]
                      text-xs
                      mb-4
                    "
                  >
                    PERFORMANCE SERIES
                  </p>

                  <h3
                    className="
                      text-4xl
                      font-semibold
                      mb-4
                      leading-tight
                    "
                  >
                    {service.title}
                  </h3>

                  <p
                    className="
                      text-white/75
                      text-lg
                      leading-relaxed
                    "
                  >
                    {service.desc}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </section>

      {/* STATS */}
      <section className="px-6 md:px-20 py-24">

        <div className="
          grid
          grid-cols-2
          md:grid-cols-4
          gap-10
          text-center
        ">

          {stats.map((item, i) => (

            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >

              <h3 className="
                text-4xl
                md:text-5xl
                font-semibold
                text-[#66E3FF]
              ">
                {item.value}
              </h3>

              <p className="text-white/50 mt-3">
                {item.label}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* BRANDS */}
      <section className="px-6 md:px-20 py-24">

        <div className="text-center mb-16">

          <p className="
            text-[#66E3FF]
            uppercase
            tracking-[0.3em]
            text-sm
            mb-4
          ">
            Hardware
          </p>

          <h2 className="
            text-4xl
            md:text-5xl
            font-semibold
          ">
            Marcas que trabajamos
          </h2>

        </div>

        <div className="
          grid
          grid-cols-2
          md:grid-cols-4
          gap-8
        ">

          {brands.map((brand, i) => (

            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="
                h-28
                rounded-3xl
                border border-white/10
                bg-white/[0.02]
                flex items-center justify-center
                text-white/70
                text-xl
                font-medium
                tracking-[0.2em]
              "
            >
              {brand}
            </motion.div>

          ))}

        </div>

      </section>

      {/* CTA */}
      <section className="px-6 md:px-20 py-32 text-center">

        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="
            text-4xl
            md:text-6xl
            font-semibold
            tracking-tight
          "
        >
          Build your next machine.
        </motion.h3>

        <p className="
          text-white/60
          mt-6
          max-w-2xl
          mx-auto
          text-lg
        ">
          Sistemas de alto rendimiento,
          gaming extremo y workstations premium.
        </p>

        <motion.a
          href="https://wa.me/59891878891"
          whileHover={{ scale: 1.05 }}
          className="
            inline-block
            mt-10
            px-10
            py-4
            rounded-2xl
            bg-[#66E3FF]
            text-black
            font-semibold
          "
        >
          Contactar ahora
        </motion.a>

      </section>

    </div>
  );
}