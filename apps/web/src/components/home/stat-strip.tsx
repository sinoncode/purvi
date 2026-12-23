import { stats } from '@/data/stats';
import { Odometer } from '@/components/odometer';
import { LivingBackground } from '@/components/living-background';
export function StatStrip() { return <section className="stat-strip" aria-label="Company profile figures"><LivingBackground variant="circuits"/><div className="container stat-grid">{stats.map(stat => <div key={stat.label}><strong><Odometer value={`${stat.prefix || ''}${stat.value}${stat.suffix || ''}`}/></strong><span>{stat.label}</span></div>)}</div></section>; }
