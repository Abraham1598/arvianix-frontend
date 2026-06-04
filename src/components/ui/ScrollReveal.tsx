import { motion } from "framer-motion";
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function ScrollReveal({ children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // curva Apple-like
      }}
      viewport={{ once: true, amount: 0.25 }}
    >
      {children}
    </motion.div>
  );
}