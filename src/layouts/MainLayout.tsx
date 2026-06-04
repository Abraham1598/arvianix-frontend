import Navbar from "../components/Navbar";
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <div className="pt-20">{children}</div>
    </div>
  );
}