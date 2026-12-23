import { useEffect, useRef, type ReactNode } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCarousel } from '@/hooks/use-carousel';
export function CardStack({ children, count, className, label }: { children: ReactNode; count: number; className: string; label: string }) {
 const carousel = useCarousel({ count });
 const start = useRef(0);
 const track = useRef<HTMLDivElement>(null);
 const mobile = useIsMobile();
 useEffect(() => { const cards = track.current?.querySelectorAll(':scope > .reveal-layer'); cards?.forEach((card, i) => { (card as HTMLElement).inert = mobile && i !== carousel.index; }); }, [mobile, carousel.index]);
 return <div className="mobile-card-stack" {...carousel.regionProps} aria-label={label} tabIndex={0} onTouchStart={event => { start.current = event.touches[0].clientX; }} onTouchEnd={event => { const distance = event.changedTouches[0].clientX - start.current; if (Math.abs(distance) > 40) { if (distance < 0) carousel.next(); else carousel.prev(); } }}><div ref={track} className={`stack-track ${className}`} style={{ '--stack-index': carousel.index } as React.CSSProperties}>{children}</div><div className="stack-controls"><button type="button" aria-label={`Previous ${label}`} onClick={carousel.prev}><ChevronLeft size={18}/></button><div>{Array.from({ length: count }, (_, i) => <button type="button" key={i} aria-label={`Show ${label} ${i + 1}`} aria-current={i === carousel.index ? 'true' : undefined} onClick={() => carousel.goTo(i)}><span/></button>)}</div><button type="button" aria-label={`Next ${label}`} onClick={carousel.next}><ChevronRight size={18}/></button></div></div>;
}
