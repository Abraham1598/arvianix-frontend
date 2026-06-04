import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const heroRef = useRef(null);

  // SCROLL EFFECTS
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // VIDEO ZOOM
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  // OPACITY HERO
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);

  // TEXT PARALLAX
  const textY = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section
      ref={heroRef}
      className="relative h-screen overflow-hidden bg-black"
    >
      {/* VIDEO BACKGROUND */}
      <motion.video
        style={{ scale }}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/hero.mp4" type="video/mp4" />
      </motion.video>

      {/* DARK CINEMATIC OVERLAY */}
      <div className="absolute inset-0 bg-black/55 z-10" />

      {/* GOLD LIGHT EFFECT */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[#C6A15B]/20 blur-[180px] rounded-full z-10" />

      {/* EXTRA DEPTH BLUR */}
      <div className="absolute bottom-[-300px] right-[-200px] w-[700px] h-[700px] bg-[#C6A15B]/10 blur-[160px] rounded-full z-10" />

      {/* PARTICLES */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              y: 100,
            }}
            animate={{
              opacity: [0, 0.4, 0],
              y: [-20, -500],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              delay: i * 0.4,
            }}
            className="absolute w-1 h-1 bg-[#C6A15B] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: "-20px",
            }}
          />
        ))}
      </div>

      {/* CONTENT */}
      <motion.div
        style={{
          opacity,
          y: textY,
        }}
        className="relative z-20 flex flex-col items-center justify-center text-center h-full px-6"
      >
        {/* LOGO */}
        <motion.img
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          src="/logo.png"
          alt="Arvianix"
          className="w-28 md:w-36 mb-8 drop-shadow-[0_0_25px_rgba(198,161,91,0.5)]"
        />

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-8xl font-semibold tracking-tight"
        >
          <span className="text-white">Arvia</span>
          <span className="text-[#C6A15B]">nix</span>
        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-8 max-w-3xl text-lg md:text-2xl text-white/70 leading-relaxed"
        >
          Tecnología premium. Ingeniería avanzada.
          <br />
          Experiencia digital de nivel empresarial.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex gap-5 mt-12 flex-wrap justify-center"
        >
          <a
            href="#services"
            className="px-8 py-4 rounded-2xl bg-[#C6A15B] text-black font-semibold hover:scale-105 transition duration-300 shadow-[0_0_30px_rgba(198,161,91,0.3)]"
          >
            Explorar servicios
          </a>

          <a
            href="https://wa.me/59891878891"
            className="px-8 py-4 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xl hover:border-[#C6A15B]/40 transition duration-300"
          >
            Contactar
          </a>
        </motion.div>
      </motion.div>

      {/* BOTTOM FADE */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black to-transparent z-20" />
    </section>
  );
}