import { motion } from 'framer-motion';
import { methodology, methodologyHeading } from '@/data/methodology';
import type { DetailItem } from '@/data/company';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import { DetailCard } from '@/components/detail-card';
import { LivingBackground } from '@/components/living-background';
import { Odometer } from '@/components/odometer';
import { CardStack } from '@/components/card-stack';
export function Methodology({ onOpen }: { onOpen: (item: DetailItem, trigger: HTMLButtonElement) => void }) {
 return <section className="section light-section methodology-section"><LivingBackground variant="gears"/><div className="container"><Reveal><SectionHeading {...methodologyHeading}/></Reveal><CardStack className="methodology-grid" count={methodology.length} label="methodology step"><motion.div className="method-connector" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: 'easeOut' }}/>{methodology.map((item, i) => <Reveal key={item.id} delay={i * 0.09}><DetailCard item={item} onOpen={onOpen} className="method-card"><span className="step-number"><Odometer value={item.label || ''}/></span><h3>{item.title}</h3><p>{item.text}</p></DetailCard></Reveal>)}</CardStack></div></section>;
}
