import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
 return <motion.div className={`reveal-layer ${className}`} initial={{ y: 24, opacity: 0, scale: .96 }} whileInView={{ y: 0, opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.08 }} transition={{ type: 'spring', stiffness: 130, damping: 21, delay }}>{children}</motion.div>;
}
