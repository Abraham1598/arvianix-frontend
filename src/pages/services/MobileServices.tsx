import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import {
  Wrench,
  BatteryCharging,
  Smartphone,
  Cpu,
} from "lucide-react";

/* 🎬 VIDEO INTELIGENTE */
function VideoItem({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const isInView = useInView(ref, { margin: "-80px" });

  useEffect(() => {
    if (!ref.current) return;

    if (isInView) {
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
      preload="metadata"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

export default function MobileServices() {
  return (
    <div className="bg-black text-white">

      {/* 🔥 HERO SHOWROOM */}
      <section className="relative min-h-screen flex flex-col items-center justify-start pt-16 pb-10 overflow-hidden">

        {/* FONDO */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#050505] to-black" />

        {/* 🧩 ICONOS PREMIUM */}
        <div className="relative z-10 flex gap-8 mb-12 flex-wrap justify-center">

          {[
            { icon: <Wrench size={28} />, label: "Reparación" },
            { icon: <BatteryCharging size={28} />, label: "Batería" },
            { icon: <Smartphone size={28} />, label: "Pantalla" },
            { icon: <Cpu size={28} />, label: "Software" },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.12 }}
              className="flex flex-col items-center gap-2 text-white/60 hover:text-[#C6A15B] transition cursor-pointer"
            >
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl">
                {item.icon}
              </div>
              <span className="text-sm">{item.label}</span>
            </motion.div>
          ))}

        </div>

        {/* 🎬 GRID DE VIDEOS OPTIMIZADO */}
        <div className="relative z-10 w-full px-6">

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

            {[
              "/App.mp4",
              "/App15Pro.mp4",
              "/App17Pro.mp4",
              "/IpadMac.mp4",
              "/Iphone15.mp4",
              "/App16Pro.mp4",
            ].map((video, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ scale: 1.08 }}
                className="h-[260px] rounded-2xl overflow-hidden border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.7)] hover:shadow-[0_0_35px_rgba(198,161,91,0.3)] transition"
              >
                <VideoItem src={video} />
              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* 💎 SERVICIOS */}
      <section className="py-24 px-6 bg-[#0A0A0A]">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold">
            Servicios <span className="text-[#C6A15B]">Premium</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {[
            {
              title: "Cambio de Pantalla",
              desc: "Reemplazo con repuestos de alta calidad.",
            },
            {
              title: "Cambio de Batería",
              desc: "Optimización de energía y rendimiento.",
            },
            {
              title: "Software",
              desc: "Reparación, formateo y optimización del sistema.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6 border border-white/10 rounded-2xl bg-white/5 hover:border-[#C6A15B]/40 transition"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-white/50 mt-2 text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>

      </section>

    </div>
  );
}