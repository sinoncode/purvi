import type { ReactNode, MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { DetailItem } from '@/data/company';
import { motion, useReducedMotion } from 'framer-motion';
import { Odometer } from '@/components/odometer';
export function DetailCard({ item, onOpen, children, className = '' }: { item: DetailItem; onOpen: (item: DetailItem, trigger: HTMLButtonElement) => void; children?: ReactNode; className?: string }) {
 const reduced = useReducedMotion();
 function tilt(event: MouseEvent<HTMLButtonElement>) {
  if (!window.matchMedia('(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  const r = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.transform = `perspective(1000px) rotateX(${-(event.clientY - r.top - r.height / 2) / r.height * 3}deg) rotateY(${(event.clientX - r.left - r.width / 2) / r.width * 3}deg) translateY(-4px)`;
 }
 return <motion.button initial={reduced ? false : { y: -22, scale: .9, rotate: -2 }} whileInView={{ y: 0, scale: 1, rotate: 0 }} viewport={{ once: true, amount: .08 }} transition={{ type: 'spring', stiffness: 150, damping: 20 }} type="button" className={`detail-card ${className}`} onClick={e => onOpen(item, e.currentTarget)} onMouseMove={tilt} onMouseLeave={e => { e.currentTarget.style.transform = ''; }} aria-haspopup="dialog">
 {children || <><span className="card-number"><Odometer value={item.label || ''}/></span><h3>{item.title}</h3><p>{item.text}</p></>}
 <span className="details-cue">View details<ArrowUpRight size={18} strokeWidth={1.6}/></span></motion.button>;
}
