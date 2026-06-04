import { motion } from "framer-motion";

const features = [
  "Diagnóstico avanzado",
  "Reparación profesional",
  "Optimización de sistemas",
];

export default function FeatureSection() {
  return (
    <section className="py-40 bg-black px-6">

      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-semibold mb-20">
          Nivel empresarial real
        </h2>

        <div className="space-y-10">

          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-6 border border-white/10 rounded-2xl bg-white/5"
            >
              {f}
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}