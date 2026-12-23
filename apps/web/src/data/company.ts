export type DetailItem = { id: string; title: string; text: string; label?: string; points?: string[] };
export const company = {
 name: 'PURVI ENTERPRISES', division: 'Electrical–Mechanical Division', location: 'Jaipur, India', phone: '0141-4378899', email: 'poorvienterprises20@gmail.com',
 hero: { eyebrow: 'ELECTRICAL–MECHANICAL DIVISION', title: 'Engineering reliable spaces.', accent: 'Building lasting value.', text: 'Integrated electrical, HVAC, fire fighting and plumbing solutions — delivered with technical expertise, disciplined execution and a commitment to quality.', badge: 'Integrated MEP — Solutions under one roof', note: '*Figures as presented in the company profile.' },
 about: { eyebrow: 'WHO WE ARE', title: 'One partner. Multiple engineering disciplines.', lead: 'Purvi Enterprises formed its Electrical & Mechanical division in 2011 to provide integrated MEP service solutions under one roof.', body: 'Supported by a core team of professionals across engineering disciplines, we undertake large and complex projects with a focus on planning, coordination, timely execution and dependable delivery.', caption: 'A team built around engineering excellence', points: [{ title: 'Experienced professionals', text: 'Dedicated engineering and project teams.' }, { title: 'Integrated capabilities', text: 'Multiple building services coordinated together.' }, { title: 'Execution focus', text: 'From pre-construction planning to handover.' }] },
 contact: { eyebrow: "LET'S BUILD TOGETHER", title: 'Have a project in mind?', text: 'Connect with our team to discuss your electrical, HVAC, fire fighting or plumbing requirements.', helper: 'Your email app will open with the enquiry details ready to send.' },
 footer: 'Electrical, HVAC, fire fighting and plumbing solutions under one roof.',
 socialImage: 'https://images.hostinger.com/2b525af0-6af7-481e-9cc4-00b008b22b89/da9d202a-437d-43a6-b74d-157f77630c99.png',
};
export const navigation = [{ id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'services', label: 'Services' }, { id: 'projects', label: 'Projects' }, { id: 'capabilities', label: 'Capabilities' }, { id: 'quality', label: 'Quality & Safety' }];
export const directionHeading = { eyebrow: 'OUR DIRECTION', title: 'Purpose that powers progress.' };
export const footerNavigation = ['About', 'Services', 'Projects', 'Contact'];
export const direction: DetailItem[] = [
 { id: 'vision', label: '01', title: 'Our Vision', text: 'To become a key player in MEP contracts.' },
 { id: 'mission', label: '02', title: 'Our Mission', text: 'To generate a pool of intelligent professionals in respective areas of operation to offer multifold business modules in the construction industry.' },
 { id: 'policy', label: '03', title: 'Quality Policy', text: 'To offer services which are technology driven, system supported and of international standards.' },
];
export const images: Record<string, string | null> = {
 logo: "/site-logo.png",
 hero: "/images/engineering-office.webp",
 about: "/images/meeting-space.webp",
 capabilities: "/images/workplace-interior.webp",
};
