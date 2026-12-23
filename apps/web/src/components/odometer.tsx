import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
export function Odometer({ value, className = '' }: { value: string | number; className?: string }) {
 const ref = useRef<HTMLSpanElement>(null);
 const visible = useInView(ref, { once: true });
 const reduced = useReducedMotion();
 const text = String(value);
 return <span ref={ref} className={`odometer ${className}`} aria-label={text}><span className="sr-only">{text}</span><span className="odometer-visible" aria-hidden="true">{Array.from(text).map((character, i) => /\d/.test(character) ? <span className="odometer-digit" key={i}><motion.span className={`odometer-reel ${visible ? 'settled' : ''}`} initial={false} animate={{ y: reduced ? `${-Number(character) * 100 / 30}%` : visible ? `${-(20 + Number(character)) * 100 / 30}%` : `${-Number(character) * 100 / 30}%` }} transition={{ type: 'spring', stiffness: 38, damping: 15, delay: reduced ? 0 : i * .065 }}>{Array.from({ length: 30 }, (_, n) => <span key={n}>{n % 10}</span>)}</motion.span></span> : <span className="odometer-fixed" key={i}>{character === ' ' ? '\u00a0' : character}</span>)}</span></span>;
}
