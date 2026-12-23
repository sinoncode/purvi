import { useEffect, useRef } from 'react';
import { subscribeFrame } from '@/lib/animation-loop';
export function SimulationGraph({ variant = 'electrical', decorative = false }: { variant?: 'electrical' | 'airflow' | 'pressure' | 'radar'; decorative?: boolean }) {
 const ref = useRef<SVGSVGElement>(null);
 const path = useRef<SVGPathElement>(null);
 useEffect(() => {
  const element = ref.current;
  if (!element || !path.current) return;
  let visible = true;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = (time: number) => { if (!visible && !reduced) return; const t = reduced ? 0 : time / 900; const points = Array.from({ length: 81 }, (_, i) => { const y = 45 + Math.sin(i * (variant === 'airflow' ? .15 : .4) - t) * 15 + Math.sin(i * .7 + t) * 5; return `${i ? 'L' : 'M'}${i * 3},${y.toFixed(2)}`; }).join(' '); path.current?.setAttribute('d', points); };
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; draw(0); }); observer.observe(element); draw(0);
  const unsubscribe = reduced ? () => {} : subscribeFrame(draw);
  return () => { observer.disconnect(); unsubscribe(); };
 }, [variant]);
 return <div className={`simulation-graph ${decorative ? 'sparkline' : ''}`} aria-hidden={decorative || undefined}>{!decorative && <span className="simulation-label">{variant === 'electrical' ? 'Electrical load' : variant === 'airflow' ? 'HVAC airflow' : variant === 'pressure' ? 'Fire-system pressure' : 'Service disciplines'}<small>Illustrative simulation</small></span>}<svg ref={ref} viewBox="0 0 240 90" role={decorative ? undefined : 'img'} aria-label={decorative ? undefined : 'Illustrative simulation, not company performance'}>{variant === 'pressure' ? <><path d="M60 73 A60 60 0 0 1 180 73" fill="none" stroke="currentColor" opacity=".25" strokeWidth="9"/><path d="M60 73 A60 60 0 0 1 160 28" fill="none" stroke="var(--gold)" strokeWidth="9"/><g className="pressure-needle"><path d="M120 73 L149 24" stroke="var(--cyan)" strokeWidth="2"/><circle cx="120" cy="73" r="5" fill="var(--gold)"/></g></> : variant === 'radar' ? <><g stroke="currentColor" fill="none" opacity=".5">{[14, 26, 38].map(r => <circle key={r} cx="120" cy="45" r={r}/>)}<path d="M80 45H160M120 5V85"/></g><g className="radar-arm"><path d="M120 45 L153 24 L158 45 Z" fill="var(--cyan)" opacity=".3"/><path d="M120 45L153 24" stroke="var(--gold)"/></g>{['Electrical', 'HVAC', 'Fire', 'Security'].map((text, i) => <text key={text} x={i % 2 ? 167 : 10} y={i < 2 ? 24 : 72} fill="currentColor" fontSize="9">{text}</text>)}</> : <><path d="M0 22H240M0 45H240M0 68H240" stroke="currentColor" opacity=".15"/><path ref={path} d="M0 45H240" fill="none" stroke={variant === 'airflow' ? 'var(--cyan)' : 'var(--gold)'} strokeWidth="1.6"/></>}{(variant === 'radar' || variant === 'pressure') && <path ref={path} visibility="hidden"/>}</svg></div>;
}
