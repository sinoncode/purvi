import { useEffect, useRef } from 'react';
import { Lightbulb, Cable, Fan, Cctv, Cog, Construction, Droplets, Zap } from 'lucide-react';
import { subscribeFrame } from '@/lib/animation-loop';
export type Scene = 'neural' | 'blueprint' | 'circuits' | 'city' | 'gears' | 'radar';
const objects = [Lightbulb, Zap, Cable, Fan, Droplets, Cctv, Cog, Construction];
export function LivingBackground({ variant = 'neural' }: { variant?: Scene }) {
 const canvas = useRef<HTMLCanvasElement>(null);
 useEffect(() => {
  const element = canvas.current;
  const section = element?.closest('section, .detail-dialog, .detail-drawer') || element?.parentElement;
  const context = element?.getContext('2d');
  if (!element || !section || !context) return;
  let width = 1, height = 1, visible = false;
  const mobile = window.matchMedia('(max-width: 767px)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: -1000, y: -1000 };
  const onPointer = (event: PointerEvent) => { if (mobile || reduced) return; const rect = element.getBoundingClientRect(); pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top; };
  section.addEventListener('pointermove', onPointer as EventListener);
  const nodes = Array.from({ length: mobile ? 16 : 32 }, (_, i) => ({ x: ((i * 37 + 11) % 101) / 101, y: ((i * 61 + 9) % 103) / 103 }));
  function draw(time: number) {
   if (!visible && !reduced) return;
   const t = reduced ? 0 : time / 1000;
   context!.clearRect(0, 0, width, height);
   const light = !section!.classList.contains('dark-section');
   context!.strokeStyle = light ? '#34536b' : '#38bdf8';
   context!.fillStyle = '#F5AD18';
   context!.lineWidth = 0.8;
   if (variant === 'neural' || variant === 'radar') {
    const positions = nodes.map((n, i) => { let x = n.x * width + Math.sin(t * .2 + i) * 22, y = n.y * height + Math.cos(t * .17 + i) * 20; const distance = Math.hypot(pointer.x - x, pointer.y - y); if (distance < 180) { x += (pointer.x - x) * .06; y += (pointer.y - y) * .06; } return { x, y }; });
    positions.forEach((n, i) => { context!.beginPath(); context!.arc(n.x, n.y, 2, 0, Math.PI * 2); context!.fill(); positions.slice(i + 1).forEach((m, j) => { if (Math.hypot(m.x - n.x, m.y - n.y) > 180) return; context!.beginPath(); context!.moveTo(n.x, n.y); context!.lineTo(m.x, m.y); context!.stroke(); const p = (t * .16 + j * .21) % 1; context!.beginPath(); context!.arc(n.x + (m.x - n.x) * p, n.y + (m.y - n.y) * p, 2.5, 0, Math.PI * 2); context!.fill(); }); });
    if (variant === 'radar') { context!.beginPath(); for (let point = 0; point <= 100; point++) { const px = point * width / 100; const py = height * .8 + Math.sin(point * .18 - t) * 14; if (point === 0) context!.moveTo(px,py); else context!.lineTo(px,py); } context!.stroke(); const x = width * .76, y = height * .52, r = Math.min(width * .23, height * .4); for (let ring = 1; ring <= 4; ring++) { context!.beginPath(); context!.arc(x, y, r * ring / 4, 0, Math.PI * 2); context!.stroke(); } context!.save(); context!.translate(x, y); context!.rotate(t * .4); context!.beginPath(); context!.moveTo(0, 0); context!.lineTo(r, 0); context!.stroke(); context!.restore(); }
   } else if (variant === 'city') {
    for (let layer = 0; layer < 3; layer++) { const size = 95 + layer * 28; const offset = (t * (6 + layer * 4)) % size; for (let i = -1; i < width / size + 1; i++) { const x = i * size - offset, h = 50 + ((i + 20) * 37 % 170); const bottom = height * (.65 + layer * .1); context!.strokeRect(x, bottom - h, size - 20, h); for (let y = bottom - h + 12; y < bottom; y += 18) { context!.beginPath(); context!.moveTo(x, y); context!.lineTo(x + size - 20, y); context!.stroke(); } } }
   } else {
    const offset = (t * 3) % 64;
    for (let x = -64 + offset; x < width; x += 64) { context!.beginPath(); context!.moveTo(x, 0); context!.lineTo(x, height); context!.stroke(); }
    for (let y = -64 + offset; y < height; y += 64) { context!.beginPath(); context!.moveTo(0, y); context!.lineTo(width, y); context!.stroke(); }
    for (let i = 0; i < 8; i++) { const x = width * ((i * .17) % 1), y = height * (.2 + (i % 4) * .18); context!.save(); if (variant === 'blueprint') { context!.setLineDash([160, 90]); context!.lineDashOffset = -t * 18 - i * 24; } context!.beginPath(); context!.moveTo(x, y); context!.lineTo(x + 90, y); context!.lineTo(x + 90, y + 65); context!.lineTo(x + 190, y + 65); context!.stroke(); context!.restore(); const p = (t * .15 + i * .13) % 1; context!.fillRect(x + p * 190 - 3, y + (p > .48 ? 65 : 0) - 3, 6, 6); if (variant === 'blueprint') context!.strokeRect(x + 10, y + 10, 65, 45); }
    if (variant === 'circuits') { for (let stream = 0; stream < 5; stream++) { context!.save(); context!.setLineDash([28, 20]); context!.lineDashOffset = -t * 26; context!.beginPath(); context!.moveTo(width * .5, height * .18 + stream * 10); context!.bezierCurveTo(width * .62, height * .08, width * .7, height * .4, width * .94, height * .25 + stream * 10); context!.stroke(); context!.restore(); } }
    if (variant === 'gears' || variant === 'circuits') { for (let i = 0; i < 3; i++) { context!.save(); context!.translate(width * (.25 + i * .27), height * .55); context!.rotate(t * .16 * (i % 2 ? -1 : 1)); const r = 45 + i * 12; if (variant === 'circuits') { for (let blade = 0; blade < 4; blade++) { context!.rotate(Math.PI / 2); context!.beginPath(); context!.moveTo(0,0); context!.quadraticCurveTo(r,-r,r,0); context!.quadraticCurveTo(r*.4,r*.2,0,0); context!.stroke(); } } context!.beginPath(); for (let j = 0; j < 48; j++) { const angle = j / 48 * Math.PI * 2, radius = r + (j % 4 < 2 ? 10 : 0); context!.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius); } context!.closePath(); context!.stroke(); context!.beginPath(); context!.arc(0, 0, 20, 0, Math.PI * 2); context!.stroke(); context!.restore(); } }
   }
  }
  const resize = new ResizeObserver(() => { const rect = section.getBoundingClientRect(); width = rect.width; height = Math.min(rect.height, 1600); const ratio = Math.min(window.devicePixelRatio, 1.5); element.width = width * ratio; element.height = height * ratio; context.setTransform(ratio, 0, 0, ratio, 0, 0); draw(0); });
  resize.observe(section);
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; section.classList.toggle('scene-active', visible); if (reduced) draw(0); }, { rootMargin: '80px' });
  observer.observe(section);
  const unsubscribe = reduced ? () => {} : subscribeFrame(draw);
  return () => { unsubscribe(); observer.disconnect(); resize.disconnect(); section.removeEventListener('pointermove', onPointer as EventListener); };
 }, [variant]);
 return <div className={`living-background living-${variant}`} aria-hidden="true"><canvas ref={canvas}/><div className="floating-objects">{objects.map((Icon, i) => <Icon key={i} strokeWidth={.7} style={{ left: `${6 + i * 12}%`, top: `${16 + (i % 3) * 28}%`, animationDelay: `${-i * 3}s`, width: 30 + i % 3 * 14, height: 30 + i % 3 * 14 }}/>)}</div><div className="scene-scan"/></div>;
}
