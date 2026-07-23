import { motion } from "motion/react";
import React from "react";

export function Reveal({ 
  children, 
  delay = 0, 
  className = "",
  y = 30,
  blur = "8px",
  duration = 1
}: { 
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  blur?: string;
  duration?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: `blur(${blur})` }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
