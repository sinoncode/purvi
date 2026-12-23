import { ArrowUp } from 'lucide-react';
import { company, images, footerNavigation } from '@/data/company';
export function SiteFooter() {
 return <footer className="site-footer"><div className="container"><div className="footer-top"><div><a href="#home" className="brand">{images.logo ? <img src={images.logo} alt={company.name} width={190} height={45}/> : <><span className="brand-mark" aria-hidden="true"><span>P</span><i/></span><span className="brand-name">PURVI<span>ENTERPRISES</span></span></>}</a><p>{company.footer}</p></div><nav aria-label="Footer navigation">{footerNavigation.map(item => <a href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}</nav><a className="back-top" href="#home">Back to top<ArrowUp size={18}/></a></div><div className="footer-bottom"><span>© 2026 Purvi Enterprises. All rights reserved.</span><span>Electrical–Mechanical Division · Jaipur, India</span></div></div></footer>;
}
