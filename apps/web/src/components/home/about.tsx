import { ArrowUpRight } from 'lucide-react';
import { company, images } from '@/data/company';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import { MediaPanel } from '@/components/media-panel';
import { LivingBackground } from '@/components/living-background';
import { Odometer } from '@/components/odometer';
export function About() {
 return <section id="about" className="section about-section"><LivingBackground variant="blueprint"/><div className="container two-column"><Reveal className="about-visual"><MediaPanel src={images.about} name="Purvi Enterprises meeting space"/><div className="image-caption gold-caption">{company.about.caption}</div><span className="section-index" aria-hidden="true"><Odometer value="01"/> /</span></Reveal><Reveal delay={0.08}><SectionHeading eyebrow={company.about.eyebrow} title={company.about.title}/><p className="lead-copy">{company.about.lead}</p><p className="body-copy">{company.about.body}</p><div className="about-points">{company.about.points.map((point, i) => <div key={point.title}><span><Odometer value={String(i + 1).padStart(2, '0')}/></span><div><h3>{point.title}</h3><p>{point.text}</p></div></div>)}</div><a className="text-link" href="#capabilities">Explore our capabilities<ArrowUpRight size={18}/></a></Reveal></div></section>;
}
