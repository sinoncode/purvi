import { X, Check } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Drawer, DrawerContent, DrawerTitle, DrawerDescription, DrawerClose } from '@/components/ui/drawer';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useIsMobile } from '@/hooks/use-mobile';
import { ProjectDetails } from '@/components/project-details';
import { projects, type Project } from '@/data/projects';
import type { DetailItem } from '@/data/company';
import { LivingBackground } from '@/components/living-background';
import { Odometer } from '@/components/odometer';
export function DetailModal({ item, onClose, onNavigate, onEnquire, trigger }: { item: DetailItem | null; onClose: () => void; onNavigate: (item: DetailItem) => void; onEnquire: (project: Project) => void; trigger: React.RefObject<HTMLButtonElement | null> }) {
 const mobile = useIsMobile();
 const project = projects.find(p => p.id === item?.id);
 const body = item && <ScrollArea className="detail-scroll">{project ? <ProjectDetails project={project} onNavigate={onNavigate} onEnquire={onEnquire}/> : <div className="generic-detail"><span className="eyebrow"><Odometer value={item.label || ''}/></span><h3>{item.title}</h3><p>{item.text}</p>{item.points && <ul className="modal-checklist">{item.points.map(point => <li key={point}><Check size={16}/>{point}</li>)}</ul>}</div>}</ScrollArea>;
 function restoreFocus(event: Event) { event.preventDefault(); trigger.current?.focus({ preventScroll: true }); }
 if (mobile) return <Drawer open={!!item} onOpenChange={open => { if (!open) onClose(); }} shouldScaleBackground={false}><DrawerContent className="detail-drawer dark-section" onCloseAutoFocus={restoreFocus} onEscapeKeyDown={onClose}><LivingBackground variant="radar"/><div className="modal-heading"><DrawerTitle>{item?.title || 'Details'}</DrawerTitle><DrawerDescription className="sr-only">{project ? 'Project overview, scope, execution and highlights.' : item?.text}</DrawerDescription><DrawerClose className="drawer-close" aria-label="Close details"><X size={20}/></DrawerClose></div>{body}</DrawerContent></Drawer>;
 return <Dialog open={!!item} onOpenChange={open => { if (!open) onClose(); }}><DialogContent className="detail-dialog dark-section" onCloseAutoFocus={restoreFocus}><LivingBackground variant="blueprint"/><div className="modal-heading"><DialogTitle>{item?.title || 'Details'}</DialogTitle><DialogDescription className="sr-only">{project ? 'Project overview, scope, execution and highlights.' : item?.text}</DialogDescription></div>{body}</DialogContent></Dialog>;
}
