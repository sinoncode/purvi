import type { DetailItem } from '@/data/company';
export type Service = DetailItem & { category: string; icon: 'electrical' | 'hvac' | 'fire' | 'security' };
export const services: Service[] = [
 { id: 'electrical', label: '01', category: 'ELECTRICAL', icon: 'electrical', title: 'Electrical Works', text: 'Electrical infrastructure and installations for commercial, hospitality, institutional and residential projects.', points: ['Internal & external electrification', 'HT/LT panels and equipment', 'Cable trays, wiring & earthing', 'Lighting and power systems'] },
 { id: 'hvac', label: '02', category: 'HVAC', icon: 'hvac', title: 'HVAC', text: 'Heating, ventilation and air-conditioning works coordinated with project requirements.', points: ['Air-conditioning systems', 'HVAC coordination', 'Installation and execution', 'Testing and commissioning'] },
 { id: 'fire', label: '03', category: 'FIRE & PLUMBING', icon: 'fire', title: 'Fire Fighting & Plumbing', text: 'Essential life-safety and plumbing services designed around building operations.', points: ['Fire fighting systems', 'Fire alarm systems', 'Plumbing installations', 'Inspection and testing'] },
 { id: 'security', label: '04', category: 'LOW VOLTAGE', icon: 'security', title: 'Communication & Security', text: 'Connected systems that support communication, monitoring and building safety.', points: ['Public address systems', 'Communication systems', 'CCTV and security', 'Computer networks'] },
];
export const serviceHeading = { eyebrow: 'WHAT WE DO', title: 'End-to-end building services.', text: 'In-house expertise across core MEP disciplines helps identify challenges early and coordinate practical solutions throughout the project lifecycle.' };
