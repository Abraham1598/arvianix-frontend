import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export default function ParallaxHero() {
  const ref = useRef(null);

  // Scroll global del componente
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // 🎥 Zoom del video (efecto Apple)
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);

  // 🌫️ Opacidad del texto
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // 📉 Movimiento vertical del texto
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section ref={ref} className="relative h-[200vh] bg-black">

      {/* PIN HERO */}
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* VIDEO PARALLAX */}
        <motion.video
          style={{ scale }}
          className="absolute w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </motion.video>

        {/* OVERLAY PROFUNDO */}
        <div className="absolute inset-0 bg-black/60" />

        {/* CONTENT PARALLAX */}
        <motion.div
          style={{ opacity, y }}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
        >

          <h1 className="text-6xl md:text-8xl font-semibold text-white">
            Arvianix
          </h1>

          <p className="mt-6 text-white/70 max-w-xl text-lg md:text-2xl">
            Tecnología premium que evoluciona con movimiento real.
          </p>

        </motion.div>

      </div>

    </section>
  );
}