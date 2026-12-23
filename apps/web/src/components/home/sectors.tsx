import { useEffect, useRef, useState } from 'react';
import { Building2, GraduationCap, HeartPulse, Plane, TrainFront, HardHat, Paintbrush, Construction, Zap, ClipboardCheck, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { sectors, sectorHeading } from '@/data/sectors';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import { LivingBackground } from '@/components/living-background';
import { useCarousel } from '@/hooks/use-carousel';
const icons = [Building2, GraduationCap, HeartPulse, Plane, TrainFront, HardHat, Paintbrush, Construction, Zap, ClipboardCheck];
export function Sectors() {
 const carousel = useCarousel({ count: sectors.length, autoplayMs: 2500 });
 const [paused, setPaused] = useState(false);
 const [hovered, setHovered] = useState(false);
 const [focused, setFocused] = useState(false);
 const [visible, setVisible] = useState(false);
 const [hidden, setHidden] = useState(false);
 const [touched, setTouched] = useState(false);
 const ref = useRef<HTMLElement>(null), touch = useRef(0);
 useEffect(() => {
  const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
  if (ref.current) observer.observe(ref.current);
  const change = () => setHidden(document.hidden);
  document.addEventListener('visibilitychange', change);
  return () => { observer.disconnect(); document.removeEventListener('visibilitychange', change); };
 }, []);
 const { pause, resume } = carousel;
 useEffect(() => {
  if (paused || hovered || focused || touched || !visible || hidden) pause(); else resume();
 }, [paused, hovered, focused, touched, visible, hidden, pause, resume]);
 return <section ref={ref} className="section sectors-section depth-sectors"
  onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
  onFocus={() => setFocused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
  <LivingBackground variant="city"/>
  <div className="container">
   <Reveal><SectionHeading {...sectorHeading}/></Reveal>
   <div className="depth-carousel" role="region" aria-roledescription="carousel" aria-label="Sectors served" tabIndex={0}
    onKeyDown={carousel.regionProps.onKeyDown}
    onTouchStart={event => { touch.current = event.touches[0].clientX; setTouched(true); }}
    onTouchEnd={event => {
     const delta = event.changedTouches[0].clientX - touch.current;
     if (Math.abs(delta) > 35) { if (delta < 0) carousel.next(); else carousel.prev(); }
    }}>
    <div className="depth-track">{sectors.map((sector, i) => {
     let offset = (i - carousel.index + sectors.length) % sectors.length;
     if (offset > sectors.length / 2) offset -= sectors.length;
     const Icon = icons[i];
     return <article key={sector} className={`depth-card ${offset === 0 ? 'depth-centre' : ''}`}
      aria-hidden={Math.abs(offset) > 2}
      style={{ '--depth': offset, '--distance': Math.abs(offset) } as React.CSSProperties}>
      <div className="sector-orbit"><Icon size={40} strokeWidth={1.2}/></div>
      <h3>{sector}</h3><span className="sector-card-line"/>
     </article>;
    })}</div>
   </div>
   <div className="depth-controls">
    <button type="button" onClick={carousel.prev} aria-label="Previous sector"><ChevronLeft size={20}/></button>
    <div className="depth-dots">{sectors.map((sector, i) => <button type="button" key={sector}
     aria-label={`Show ${sector}`} aria-current={i === carousel.index ? 'true' : undefined}
     onClick={() => carousel.goTo(i)}><span/></button>)}</div>
    <button type="button" onClick={carousel.next} aria-label="Next sector"><ChevronRight size={20}/></button>
    <button type="button" className="depth-pause" aria-label={paused || touched ? 'Resume sector rotation' : 'Pause sector rotation'}
     aria-pressed={paused || touched} onClick={() => { setPaused(!(paused || touched)); setTouched(false); }}>
     {paused || touched ? <Play size={16}/> : <Pause size={16}/>}<span>{paused || touched ? 'Play' : 'Pause'}</span>
    </button>
   </div>
  </div>
 </section>;
}
