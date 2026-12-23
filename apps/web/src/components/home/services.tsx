import { Zap, Fan, Flame, Radio, Check, type LucideIcon } from 'lucide-react';
import type { DetailItem } from '@/data/company';
import { services, serviceHeading, type Service } from '@/data/services';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { DetailCard } from '@/components/detail-card';
import { LivingBackground } from '@/components/living-background';
import { Odometer } from '@/components/odometer';
import { SimulationGraph } from '@/components/simulation-graph';
const icons: Record<Service['icon'], LucideIcon> = { electrical: Zap, hvac: Fan, fire: Flame, security: Radio };
export function Services({ onOpen }: { onOpen: (item: DetailItem, trigger: HTMLButtonElement) => void }) {
 return <section id="services" className="section light-section"><LivingBackground variant="circuits"/><div className="container"><Reveal><SectionHeading {...serviceHeading}/></Reveal><div className="services-grid">{services.map((service, i) => { const Icon = icons[service.icon]; return <Reveal key={service.id} delay={i * 0.09}><DetailCard item={service} onOpen={onOpen} className="service-card"><div className="card-top"><span className="service-icon"><Icon size={28} strokeWidth={1.4}/></span><span className="card-number"><Odometer value={service.label || ''}/></span></div><p className="service-category">{service.category}</p><h3>{service.title}</h3><p>{service.text}</p><ul className="service-points">{service.points?.map(point => <li key={point}><Check size={14}/>{point}</li>)}</ul><SimulationGraph decorative variant={service.icon === 'hvac' ? 'airflow' : 'electrical'}/></DetailCard></Reveal>; })}</div></div></section>;
}
