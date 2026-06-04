import { motion } from "framer-motion";
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function Reveal({ children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}