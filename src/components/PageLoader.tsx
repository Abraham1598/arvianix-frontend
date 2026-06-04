import { motion, AnimatePresence } from "framer-motion";

interface Props {
  isLoading: boolean;
}

export default function PageLoader({ isLoading }: Props) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            bg-black/95
            backdrop-blur-xl
            overflow-hidden
          "
        >

          {/* 🔥 LOGO GLASS MINIMAL */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92,
              y: 4,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="
              relative z-10
              px-4 py-3
              rounded-2xl
              bg-white/[0.03]
              border border-white/[0.08]
              backdrop-blur-2xl
            "
          >
            <img
              src="/logo.png"
              alt="Arvianix"
              className="
                w-14 md:w-16
                object-contain
                opacity-90
              "
            />
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}