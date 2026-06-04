import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section className="h-[200vh] bg-black">

      <div className="sticky top-0 h-screen flex items-center justify-center">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center px-6"
        >

          <h2 className="text-4xl md:text-6xl font-semibold">
            Una experiencia digital diferente
          </h2>

          <p className="mt-6 text-white/60 max-w-xl mx-auto">
            No solo reparamos tecnología. Creamos sistemas, experiencias y soluciones de nivel empresarial.
          </p>

        </motion.div>

      </div>

    </section>
  );
}