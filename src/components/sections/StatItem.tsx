'use client';

import { motion, type Variants } from 'motion/react';

/** Thin client wrapper so Stats itself can stay a server component. */
export function StatItem({
  children,
  variants,
}: {
  children: React.ReactNode;
  variants: Variants;
}) {
  return (
    <motion.div
      variants={variants}
      className="border-l border-border pl-5 dark:border-white/15"
    >
      {children}
    </motion.div>
  );
}
