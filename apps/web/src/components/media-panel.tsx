import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
export function MediaPanel({ src, name, className = '', hero = false }: { src?: string | null; name: string; className?: string; hero?: boolean }) {
 const ref = useRef<HTMLDivElement>(null);
 const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
 const y = useTransform(scrollYProgress, [0, 1], [-12, 12]);
 const reduced = useReducedMotion();
 return <div ref={ref} className={`media-panel ${className}`}>
 {src ? <motion.img src={src} alt={name} width={900} height={700} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} style={{ y: reduced ? 0 : y }} /> : <div className="media-placeholder" role="img" aria-label={`${name} — image not supplied`}><div className="placeholder-lines" aria-hidden="true"><span/><span/><span/><span/></div><span className="placeholder-name">{name}</span><span className="placeholder-corner" aria-hidden="true"/></div>}
 </div>;
}
