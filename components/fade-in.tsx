"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Subtle slide-up on scroll. Content is never fully hidden (starts at 60% opacity),
 * so it stays readable without JS, for crawlers and in screenshots.
 * Disabled for users who prefer reduced motion.
 */
export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.6, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
