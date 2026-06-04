import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">

      {/* 🎬 VIDEO BACKGROUND */}
      <video
        className="
          absolute inset-0
          w-full h-full
          object-cover
        "
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* 🌑 OVERLAY CLEAN */}
      <div
        className="
          absolute inset-0
          bg-black/35
        "
      />

      {/* ✨ LIGHT GRADIENT */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-b
          from-black/30
          via-transparent
          to-black/80
        "
      />

      {/* 🔥 CONTENT */}
      <div
        className="
          relative z-10
          flex flex-col
          items-center justify-center
          text-center
          h-full
          px-6
        "
      >

        {/* MINI LABEL */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.85, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            uppercase
            tracking-[0.35em]
            text-white/60
            text-xs md:text-sm
            mb-6
          "
        >
          Premium Technology Experience
        </motion.p>

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="
            text-6xl md:text-[8rem]
            font-semibold
            tracking-tight
            leading-none
          "
        >

          <span
            className="
              bg-gradient-to-r
              from-[#F3D38A]
              via-[#C6A15B]
              to-[#8F6A2E]
              bg-clip-text
              text-transparent
            "
          >
            Arvianix
          </span>

        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.3,
            duration: 1,
          }}
          className="
            mt-8
            text-lg md:text-2xl
            text-white/70
            max-w-3xl
            leading-relaxed
          "
        >
          Reparación avanzada, setups premium y experiencia
          tecnológica inspirada en el futuro.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.8,
          }}
          className="
            mt-12
            flex flex-col sm:flex-row
            gap-4
          "
        >

          {/* PRIMARY */}
          <a
            href="https://wa.me/59891878891"
            className="
              px-10 py-3
              rounded-xl
              bg-white
              text-black
              font-medium
              hover:bg-white/90
              transition
            "
          >
            Contactar
          </a>

          {/* SECONDARY */}
          <a
            href="#services"
            className="
              px-10 py-3
              rounded-xl
              bg-white/10
              backdrop-blur-xl
              border border-white/15
              text-white
              font-medium
              hover:bg-white/15
              transition
            "
          >
            Explorar
          </a>

        </motion.div>

        {/* 🔥 BOTTOM INFO */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{
            delay: 1,
            duration: 1,
          }}
          className="
            absolute bottom-10
            flex items-center gap-10
            text-white/55
            text-sm
            tracking-wide
          "
        >

          <div>Premium Repair</div>

          <div className="w-1 h-1 rounded-full bg-white/40" />

          <div>Apple Style Experience</div>

          <div className="w-1 h-1 rounded-full bg-white/40" />

          <div>Modern Technology</div>

        </motion.div>

      </div>

    </section>
  );
}