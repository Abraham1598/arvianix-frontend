import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section className="relative h-[200vh] bg-black text-white">

      <div className="sticky top-0 h-screen flex items-center justify-center px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl"
        >

          <h2 className="text-5xl font-semibold">
            Tecnología que evoluciona contigo
          </h2>

          <p className="mt-6 text-white/60 text-lg">
            En Arvianix no solo reparamos dispositivos. Creamos soluciones digitales con visión empresarial.
          </p>

        </motion.div>

      </div>

    </section>
  );
}