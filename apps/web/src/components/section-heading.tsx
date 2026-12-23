import type { ReactNode } from 'react';
export function SectionHeading({ eyebrow, title, text, children }: { eyebrow?: string; title: string; text?: string; children?: ReactNode }) {
 return <div className="section-heading">{eyebrow && <p className="eyebrow"><span />{eyebrow}</p>}<h2>{title}</h2>{text && <p className="section-intro">{text}</p>}{children}</div>;
}
