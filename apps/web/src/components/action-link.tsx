import type { ReactNode, MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
export function ActionLink({ href, children, secondary = false, onClick }: { href: string; children: ReactNode; secondary?: boolean; onClick?: () => void }) {
 function move(event: MouseEvent<HTMLAnchorElement>) {
  if (event.currentTarget.matches(':focus-visible') || !window.matchMedia('(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  const r = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.transform = `translate(${(event.clientX - r.left - r.width / 2) * 0.04}px, ${(event.clientY - r.top - r.height / 2) * 0.08}px)`;
 }
 return <a href={href} className={`action-link ${secondary ? 'secondary' : ''}`} onClick={onClick} onMouseMove={move} onMouseLeave={e => { e.currentTarget.style.transform = ''; }}>{children}<ArrowUpRight size={18} strokeWidth={1.7}/></a>;
}
