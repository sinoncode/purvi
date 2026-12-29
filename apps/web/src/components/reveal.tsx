import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
 const reduced = useReducedMotion();
 return <motion.div className={`reveal-layer ${className}`} initial={reduced ? false : { y: 22, opacity: 0, scale: .985 }} whileInView={{ y: 0, opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: .72, ease: [.22, 1, .36, 1], delay }}>{children}</motion.div>;
}
