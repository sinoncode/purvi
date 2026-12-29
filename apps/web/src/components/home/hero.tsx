import { Fragment } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowDown, Layers3 } from 'lucide-react';
import { company, images } from '@/data/company';
import { stats } from '@/data/stats';
import { ActionLink } from '@/components/action-link';
import { MediaPanel } from '@/components/media-panel';
import { LivingBackground } from '@/components/living-background';
import { Odometer } from '@/components/odometer';
export function Hero() {
 const x = useMotionValue(-1000), y = useMotionValue(-1000);
 const glowX = useSpring(x, { stiffness: 80, damping: 25 }), glowY = useSpring(y, { stiffness: 80, damping: 25 });
 const tiltX = useMotionValue(0), tiltY = useMotionValue(0);
 const rotateX = useSpring(tiltX, { stiffness: 90, damping: 24 });
 const rotateY = useSpring(tiltY, { stiffness: 90, damping: 24 });
 const reduced = useReducedMotion();
 function movePointer(event: React.PointerEvent<HTMLElement>) {
  if (reduced || event.pointerType !== 'mouse') return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const pointerX = event.clientX - bounds.left, pointerY = event.clientY - bounds.top;
  x.set(pointerX);
  y.set(pointerY);
  tiltX.set(((bounds.height / 2 - pointerY) / bounds.height) * 4);
  tiltY.set(((pointerX - bounds.width / 2) / bounds.width) * 4);
 }
 function resetPointer() {
  x.set(-1000);
  y.set(-1000);
  tiltX.set(0);
  tiltY.set(0);
 }
 return <section id="home" className="hero dark-section" onPointerMove={movePointer} onPointerLeave={resetPointer}>
 <LivingBackground variant="neural"/><div className="blueprint-grid" aria-hidden="true"/><motion.div className="cursor-glow" aria-hidden="true" style={{ x: glowX, y: glowY }}/>
 <div className="container hero-layout"><div className="hero-copy"><p className="eyebrow"><span/>{company.hero.eyebrow}</p><h1>{[company.hero.title, company.hero.accent].map((line, l) => <span className={l === 1 ? 'gold-text headline-line' : 'headline-line'} key={line}>{line.split(' ').map((word, i, words) => <Fragment key={`${word}-${i}`}><motion.span className="headline-word" initial={reduced ? false : { y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.65, ease: [.22, 1, .36, 1], delay: l * 0.16 + i * 0.07 }}>{word}</motion.span>{i < words.length - 1 ? ' ' : null}</Fragment>)}</span>)}</h1><p className="hero-description">{company.hero.text}</p><div className="hero-actions"><ActionLink href="#projects">Explore our work</ActionLink><ActionLink secondary href="#about">Discover Purvi</ActionLink></div><div className="hero-stats">{stats.slice(0, 3).map(stat => <div key={stat.label}><strong><Odometer value={`${stat.prefix || ''}${stat.value}${stat.suffix || ''}`}/></strong><span>{stat.heroLabel}</span></div>)}</div><p className="profile-note">{company.hero.note}</p></div>
 <div className="hero-visual"><div className="orbit orbit-one" aria-hidden="true"/><div className="orbit orbit-two" aria-hidden="true"/><motion.div className="hero-image-frame" initial={reduced ? false : { scale: 0.985, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, ease: [.22, 1, .36, 1] }} style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY, transformPerspective: 1100 }}><MediaPanel hero src={images.hero} name="Purvi Enterprises engineering office interior"/><span className="hero-image-reveal" aria-hidden="true"/><span className="image-bracket bracket-top"/><span className="image-bracket bracket-bottom"/></motion.div><span className="vertical-caption">PURVI ENTERPRISES · JAIPUR</span><div className="hero-badge"><span className="badge-icon"><Layers3 size={27} strokeWidth={1.4}/></span><p>Integrated MEP —<span>Solutions under one roof</span></p><span className="badge-dot"/></div></div></div>
 <div className="container hero-bottom"><a href="#about" aria-label="Scroll to About"><ArrowDown size={16}/></a><span>Electrical–Mechanical Division · Jaipur, India</span><span className="hero-line"/></div>
 </section>;
}
