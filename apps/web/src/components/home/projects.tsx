import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import type { DetailItem } from '@/data/company';
import { projects, projectHeading, projectFilters, projectSummary, projectValue } from '@/data/projects';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import { DetailCard } from '@/components/detail-card';
import { MediaPanel } from '@/components/media-panel';
import { ActionLink } from '@/components/action-link';
import { LivingBackground } from '@/components/living-background';
import { Odometer } from '@/components/odometer';
export function Projects({ onOpen }: { onOpen: (item: DetailItem, trigger: HTMLButtonElement) => void }) {
 const [filter, setFilter] = useState<string>('All projects');
 const filtered = projects.filter(p => filter === 'All projects' || p.status === filter);
 return <section id="projects" className="section projects-section dark-section"><LivingBackground variant="city"/><div className="container"><Reveal><SectionHeading eyebrow={projectHeading.eyebrow} title={projectHeading.title} text={projectHeading.text}/></Reveal><Tabs value={filter} onValueChange={setFilter} className="project-filters"><TabsList aria-label="Filter projects" className="filter-list">{projectFilters.map(f => <TabsTrigger key={f} value={f} className="filter-trigger">{filter === f && <motion.span layoutId="project-filter" className="filter-indicator" transition={{ duration: 0.22 }}/>}<span>{f}</span><small><Odometer value={f === 'All projects' ? projects.length : projects.filter(p => p.status === f).length}/></small></TabsTrigger>)}</TabsList><TabsContent value={filter} className="project-tab-content"><motion.div key={filter} layout className="project-grid" aria-live="polite"><AnimatePresence mode="popLayout" initial={false}>{filtered.map(project => <motion.div layout key={project.id} initial={{ opacity: 0, y: -28, scale: .88, rotate: -2 }} animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ type: 'spring', stiffness: 150, damping: 20, delay: filtered.indexOf(project) * .09 }}><DetailCard item={project} onOpen={onOpen} className="project-card"><div className="project-image"><MediaPanel src={project.image} name={project.title}/><span className={`status-badge ${project.status.toLowerCase()}`}>{project.status}</span></div><div className="project-card-body"><p className="project-scope">{project.scope}</p><h3>{project.title}</h3><p className="project-location"><MapPin size={13}/>{project.location}</p><strong className="project-value"><Odometer value={projectValue(project.value)}/></strong></div></DetailCard></motion.div>)}</AnimatePresence></motion.div>{filtered.length === 0 && <p>No projects in this category.</p>}</TabsContent></Tabs><div className="project-summary">{projectSummary.map(s => <div key={s.status}><strong><Odometer value={projectValue(s.value)}/></strong><span>— {s.status} project value · <Odometer value={s.count}/> {s.description}</span></div>)}<ActionLink href="#contact">Discuss your project</ActionLink></div><p className="profile-note">{projectHeading.note}</p></div></section>;
}
