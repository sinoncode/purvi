import { useEffect, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, Mail } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { useDisclosure } from '@/hooks/use-disclosure';
import { company, images, navigation } from '@/data/company';
import Logo from '@/public/site-logo.png'

export function SiteHeader() {
 const [scrolled, setScrolled] = useState(false);
 const [active, setActive] = useState('home');
 const menu = useDisclosure();
 const { scrollY, scrollYProgress } = useScroll();
 useMotionValueEvent(scrollY, 'change', value => setScrolled(value > 24));
 useEffect(() => {
  const observer = new IntersectionObserver(entries => { for (const entry of entries) { if (entry.isIntersecting) setActive(entry.target.id); } }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
  navigation.forEach(item => { const section = document.getElementById(item.id); if (section) observer.observe(section); });
  return () => observer.disconnect();
 }, []);
 return <>
 <div className="top-bar"><div className="container"><span>{company.division}</span><div><a href={`tel:${company.phone.replaceAll('-', '')}`}><Phone size={12}/>{company.phone}</a><a href={`mailto:${company.email}`}><Mail size={13}/>{company.email}</a></div></div></div>
 <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}><motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }}/><div className="container header-inner">
 <a href="#home" className="brand" aria-label="Purvi Enterprises home">{images.logo ? <img src={images.logo} width={190} height={45} alt={company.name}/> : <><span className="brand-mark" aria-hidden="true"><span>P</span><i/></span><span className="brand-name">PURVI<span>ENTERPRISES</span></span></>}</a>
 <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'active' : ''}>{item.label}</a>)}</nav>
 <a className="header-contact" href="#contact">Contact Us<ArrowUpRight size={16}/></a>
 <Sheet open={menu.isOpen} onOpenChange={open => open ? menu.open() : menu.close()}><SheetTrigger asChild><button className="menu-trigger" type="button" aria-label="Open navigation"><Menu size={24}/></button></SheetTrigger><SheetContent className="mobile-menu" side="right"><SheetTitle className="text-white">{company.name}</SheetTitle><SheetDescription className="text-slate-300">{company.division}</SheetDescription><nav aria-label="Mobile navigation">{navigation.map(item => <a href={`#${item.id}`} key={item.id} onClick={menu.close}>{item.label}<ArrowUpRight size={18}/></a>)}<a href="#contact" onClick={menu.close}>Contact Us<ArrowUpRight size={18}/></a></nav><a href={`tel:${company.phone.replaceAll('-', '')}`} className="mobile-phone"><Phone size={16}/>{company.phone}</a></SheetContent></Sheet>
 </div></header></>;
}
