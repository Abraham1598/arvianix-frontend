import { motion } from "framer-motion";

export default function Card({ image, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative rounded-3xl overflow-hidden h-[520px] group"
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 h-full flex flex-col justify-end p-10">
        <p className="text-white/70 text-sm mb-2">
          {subtitle}
        </p>
        <h3 className="text-4xl font-semibold">
          {title}
        </h3>
      </div>
    </motion.div>
  );
}