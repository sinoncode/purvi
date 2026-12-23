import { Check, Wrench } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { capabilities } from '@/data/capabilities';
import { tools, toolsHeading } from '@/data/tools';
import { images } from '@/data/company';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { MediaPanel } from '@/components/media-panel';
import { LivingBackground } from '@/components/living-background';
export function Capabilities() {
 return <section id="capabilities" className="section capabilities-section"><LivingBackground variant="gears"/><div className="container"><div className="two-column"><Reveal><SectionHeading eyebrow={capabilities.eyebrow} title={capabilities.title} text={capabilities.text}/><ul className="capability-list">{capabilities.points.map(point => <li key={point}><span><Check size={17}/></span>{point}</li>)}</ul></Reveal><Reveal delay={0.08} className="capabilities-visual"><MediaPanel src={images.capabilities} name="Purvi Enterprises workplace interior"/><div className="image-caption navy-caption">{capabilities.caption}</div></Reveal></div><div className="tools-panel"><Reveal><p className="eyebrow"><span/>{toolsHeading.eyebrow}</p><h3>{toolsHeading.title}</h3></Reveal><TooltipProvider delayDuration={150}><div className="tools-grid">{tools.map((tool, i) => <Reveal key={tool} delay={i * 0.03}><Tooltip><TooltipTrigger asChild><button className="tool-chip" type="button"><Wrench size={15}/>{tool}</button></TooltipTrigger><TooltipContent>{tool}</TooltipContent></Tooltip></Reveal>)}</div></TooltipProvider></div></div></section>;
}
