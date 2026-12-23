import { useRef, useState } from 'react';
import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { company, type DetailItem } from '@/data/company';
import type { Project } from '@/data/projects';
import { Hero } from '@/components/home/hero';
import { StatStrip } from '@/components/home/stat-strip';
import { EngineeringIntelligence } from '@/components/home/engineering-intelligence';
import { About } from '@/components/home/about';
import { Direction } from '@/components/home/direction';
import { Services } from '@/components/home/services';
import { Projects } from '@/components/home/projects';
import { Capabilities } from '@/components/home/capabilities';
import { Methodology } from '@/components/home/methodology';
import { Quality } from '@/components/home/quality';
import { Sectors } from '@/components/home/sectors';
import { Contact, type ContactHandle } from '@/components/home/contact';
import { DetailModal } from '@/components/detail-modal';
export function meta({ matches, location }: Route.MetaArgs) {
 return seo({ matches, location }, { title: 'Purvi Enterprises | Integrated MEP Solutions, Jaipur', description: 'Integrated electrical, HVAC, fire fighting and plumbing solutions by Purvi Enterprises, Jaipur. Engineering expertise from planning to handover.', image: company.socialImage, jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: company.name }, { '@context': 'https://schema.org', '@type': 'Organization', name: company.name, telephone: company.phone, email: company.email, description: company.footer, address: { '@type': 'PostalAddress', addressLocality: 'Jaipur', addressRegion: 'Rajasthan', addressCountry: 'IN' } }] });
}
export default function HomePage() {
 const [selected, setSelected] = useState<DetailItem | null>(null);
 const trigger = useRef<HTMLButtonElement | null>(null);
 const contact = useRef<ContactHandle>(null);
 function open(item: DetailItem, button: HTMLButtonElement) { trigger.current = button; setSelected(item); }
 function enquire(project: Project) {
  setSelected(null);
  setTimeout(() => contact.current?.prefill(`I would like to discuss a project similar to ${project.title}. My requirements include ${project.scope}.`), 250);
 }
 return <><main id="main"><Hero/><StatStrip/><EngineeringIntelligence/><About/><Direction onOpen={open}/><Services onOpen={open}/><Projects onOpen={open}/><Capabilities/><Methodology onOpen={open}/><Quality onOpen={open}/><Sectors/><Contact ref={contact}/></main><DetailModal item={selected} onClose={() => setSelected(null)} onNavigate={setSelected} onEnquire={enquire} trigger={trigger}/></>;
}
