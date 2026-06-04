import { motion } from "framer-motion";

type Props = {
  title: string;
  text: string;
  highlight?: string;
};

export default function StoryBlock({ title, text, highlight }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className="max-w-3xl mx-auto text-center py-24 px-6"
    >
      <h2 className="text-4xl md:text-5xl font-semibold text-white">
        {title}{" "}
        {highlight && (
          <span className="text-[#C8A24A]">{highlight}</span>
        )}
      </h2>

      <p className="mt-6 text-gray-400 text-lg leading-relaxed">
        {text}
      </p>
    </motion.div>
  );
}