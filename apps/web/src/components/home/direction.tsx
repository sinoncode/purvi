import { Eye, Target, ShieldCheck } from 'lucide-react';
import { direction, directionHeading, type DetailItem } from '@/data/company';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { DetailCard } from '@/components/detail-card';
import { LivingBackground } from '@/components/living-background';
import { Odometer } from '@/components/odometer';
export function Direction({ onOpen }: { onOpen: (item: DetailItem, trigger: HTMLButtonElement) => void }) {
 const icons = [Eye, Target, ShieldCheck];
 return <section className="section direction-section dark-section"><LivingBackground variant="neural"/><div className="container"><Reveal><SectionHeading {...directionHeading}/></Reveal><div className="direction-grid">{direction.map((item, i) => { const Icon = icons[i]; return <Reveal key={item.id} delay={i * 0.09}><DetailCard item={item} onOpen={onOpen}><div className="card-top"><Icon size={30} strokeWidth={1.3}/><span className="card-number"><Odometer value={item.label || ''}/></span></div><h3>{item.title}</h3><p>{item.text}</p></DetailCard></Reveal>; })}</div></div></section>;
}
