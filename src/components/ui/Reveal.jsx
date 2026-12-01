"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Reveal-on-scroll wrapper. Respects prefers-reduced-motion.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 8,
  className = "",
  as = "div",
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
