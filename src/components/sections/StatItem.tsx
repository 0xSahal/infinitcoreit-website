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
    <motion.div variants={variants} className="border-l border-white/15 pl-5">
      {children}
    </motion.div>
  );
}
