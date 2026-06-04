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
      className="w-full h-full object-cover scale-[1.03]"
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

const services = [
  {
    title: "Display Repair",
    desc: "Cambio de pantallas, backlight, flex y reparación visual premium.",
    image: "/MacBoockser4.jpg",
  },

  {
    title: "Motherboard Lab",
    desc: "Microsoldadura avanzada y reparación electrónica profesional.",
    image: "/MacBoockser2.jpg",
  },

  {
    title: "Performance Upgrade",
    desc: "SSD, RAM, refrigeración premium y optimización extrema.",
    image: "/MacBoockser1.jpg",
  },

  {
    title: "Software & System",
    desc: "macOS, Windows, backup, drivers y recuperación avanzada.",
    image: "/MacBoockser3.jpg",
  },
];

const stats = [
  {
    value: "+3500",
    label: "Equipos reparados",
  },

  {
    value: "98%",
    label: "Clientes satisfechos",
  },

  {
    value: "+8",
    label: "Años experiencia",
  },

  {
    value: "24hs",
    label: "Diagnóstico rápido",
  },
];

const brands = [
  "APPLE",
  "ASUS",
  "MSI",
  "DELL",
  "LENOVO",
  "HP",
  "ACER",
  "RAZER",
];

export default function NotebookServices() {

  return (
    <div className="bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center">

        <div className="absolute inset-0">

          <HeroVideo src="/MacBoock1.mp4" />

          <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/10" />

        </div>

        <div className="relative z-10 text-center px-6">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="
              text-[#C6A15B]
              uppercase
              tracking-[0.45em]
              text-sm
              mb-6
            "
          >
            ARVIANIX LAB
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="
              text-6xl
              md:text-[7.5rem]
              font-semibold
              tracking-[-0.05em]
              max-w-4xl
              mx-auto
              leading-[0.95]
            "
          >
            Premium Notebook Repair
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="
              mt-8
              max-w-2xl
              mx-auto
              text-white/70
              text-lg
              md:text-xl
              leading-relaxed
            "
          >
            Diagnóstico avanzado, reparación electrónica
            y optimización premium para notebooks,
            MacBook y workstations profesionales.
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
                bg-[#C6A15B]
                text-black
                font-semibold
                hover:scale-[1.03]
                transition-all
                duration-300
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
                hover:bg-white/[0.03]
                transition-all
                duration-300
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

        <div className="text-center mb-24">

          <p className="text-[#C6A15B] uppercase tracking-[0.3em] text-sm mb-4">
            Especialidades
          </p>

          <h2 className="
            text-4xl
            md:text-6xl
            font-semibold
            tracking-[-0.04em]
          ">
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
              whileHover={{ y: -6 }}
              className="
                group
                relative
                overflow-hidden
                rounded-[38px]
                min-h-[560px]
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
                  group-hover:scale-105
                  transition-transform
                  duration-[7000ms]
                  ease-out
                "
              />

              {/* OVERLAY */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-black
                  via-black/20
                  to-transparent
                "
              />

              {/* LIGHT */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-br
                  from-white/[0.05]
                  to-transparent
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
                    bg-black/15
                    border border-white/10
                    rounded-3xl
                    p-6
                  "
                >

                  <p
                    className="
                      text-[#C6A15B]
                      uppercase
                      tracking-[0.35em]
                      text-xs
                      mb-4
                    "
                  >
                    ARVIANIX LAB
                  </p>

                  <h3
                    className="
                      text-[2.7rem]
                      font-semibold
                      mb-4
                      leading-[1.1]
                      tracking-[-0.03em]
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
                text-[#C6A15B]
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
            text-[#C6A15B]
            uppercase
            tracking-[0.3em]
            text-sm
            mb-4
          ">
            Marcas
          </p>

          <h2 className="
            text-4xl
            md:text-5xl
            font-semibold
            tracking-[-0.03em]
          ">
            Equipos que trabajamos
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
              whileHover={{
                scale: 1.03,
                borderColor: "rgba(198,161,91,0.4)",
              }}
              className="
                h-28
                rounded-3xl
                border border-white/10
                bg-white/[0.02]
                backdrop-blur-xl
                flex items-center justify-center
                text-white/70
                text-xl
                font-medium
                tracking-[0.2em]
                transition-all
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
            tracking-[-0.05em]
            leading-tight
          "
        >
          Tu notebook como nueva.
        </motion.h3>

        <p className="
          text-white/60
          mt-6
          max-w-2xl
          mx-auto
          text-lg
          leading-relaxed
        ">
          Reparación avanzada y optimización premium
          para equipos profesionales.
        </p>

        <motion.a
          href="https://wa.me/59891878891"
          whileHover={{ scale: 1.03 }}
          className="
            inline-block
            mt-10
            px-10
            py-4
            rounded-2xl
            bg-[#C6A15B]
            text-black
            font-semibold
            transition-all
          "
        >
          Contactar ahora
        </motion.a>

      </section>

    </div>
  );
}