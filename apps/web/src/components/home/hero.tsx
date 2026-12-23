import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowDown, Layers3 } from 'lucide-react';
import { company, images } from '@/data/company';
import { stats } from '@/data/stats';
import { ActionLink } from '@/components/action-link';
import { MediaPanel } from '@/components/media-panel';
import { LivingBackground } from '@/components/living-background';
import { Odometer } from '@/components/odometer';
export function Hero() {
 const x = useMotionValue(0), y = useMotionValue(0);
 const glowX = useSpring(x, { stiffness: 80, damping: 25 }), glowY = useSpring(y, { stiffness: 80, damping: 25 });
 const reduced = useReducedMotion();
 return <section id="home" className="hero dark-section" onPointerMove={e => { if (reduced || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); }}>
 <LivingBackground variant="neural"/><div className="blueprint-grid" aria-hidden="true"/><motion.div className="cursor-glow" aria-hidden="true" style={{ x: glowX, y: glowY }}/>
 <div className="container hero-layout"><div className="hero-copy"><p className="eyebrow"><span/>{company.hero.eyebrow}</p><h1>{[company.hero.title, company.hero.accent].map((line, l) => <span className={l === 1 ? 'gold-text headline-line' : 'headline-line'} key={line}>{line.split(' ').map((word, i) => <motion.span className="headline-word" key={word} initial={{ y: 14 }} animate={{ y: 0 }} transition={{ duration: 0.55, delay: l * 0.16 + i * 0.07 }}>{word} </motion.span>)}</span>)}</h1><p className="hero-description">{company.hero.text}</p><div className="hero-actions"><ActionLink href="#projects">Explore our work</ActionLink><ActionLink secondary href="#about">Discover Purvi</ActionLink></div><div className="hero-stats">{stats.slice(0, 3).map(stat => <div key={stat.label}><strong><Odometer value={`${stat.prefix || ''}${stat.value}${stat.suffix || ''}`}/></strong><span>{stat.heroLabel}</span></div>)}</div><p className="profile-note">{company.hero.note}</p></div>
 <div className="hero-visual"><div className="orbit orbit-one" aria-hidden="true"/><div className="orbit orbit-two" aria-hidden="true"/><motion.div className="hero-image-frame" initial={{ scale: 0.98 }} animate={{ scale: 1 }} transition={{ duration: 0.7 }}><MediaPanel hero src={images.hero} name="Purvi Enterprises engineering office interior"/><span className="hero-image-reveal" aria-hidden="true"/><span className="image-bracket bracket-top"/><span className="image-bracket bracket-bottom"/></motion.div><span className="vertical-caption">PURVI ENTERPRISES · JAIPUR</span><div className="hero-badge"><span className="badge-icon"><Layers3 size={27} strokeWidth={1.4}/></span><p>Integrated MEP —<span>Solutions under one roof</span></p><span className="badge-dot"/></div></div></div>
 <div className="container hero-bottom"><a href="#about" aria-label="Scroll to About"><ArrowDown size={16}/></a><span>Electrical–Mechanical Division · Jaipur, India</span><span className="hero-line"/></div>
 </section>;
}
