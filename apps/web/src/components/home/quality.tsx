import { ShieldCheck } from 'lucide-react';
import { quality, qualityHeading } from '@/data/quality';
import type { DetailItem } from '@/data/company';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import { DetailCard } from '@/components/detail-card';
import { LivingBackground } from '@/components/living-background';
import { CardStack } from '@/components/card-stack';
export function Quality({ onOpen }: { onOpen: (item: DetailItem, trigger: HTMLButtonElement) => void }) {
 return <section id="quality" className="section quality-section dark-section"><LivingBackground variant="radar"/><div className="container quality-layout"><Reveal className="quality-copy"><div className="quality-icon"><ShieldCheck size={38} strokeWidth={1.2}/></div><SectionHeading title={qualityHeading.title} text={qualityHeading.text}/><blockquote><span aria-hidden="true">“</span>{qualityHeading.quote}</blockquote></Reveal><CardStack className="quality-grid" count={quality.length} label="quality measure">{quality.map((item, i) => <Reveal key={item.id} delay={i * 0.09}><DetailCard item={item} onOpen={onOpen} className="quality-card"/></Reveal>)}</CardStack></div></section>;
}
