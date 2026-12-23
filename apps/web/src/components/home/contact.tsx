import { forwardRef, useImperativeHandle, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { company } from '@/data/company';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import { ActionLink } from '@/components/action-link';
import { LivingBackground } from '@/components/living-background';
const schema = z.object({ name: z.string().trim().min(2, 'Please enter your name.').max(100, 'Please use no more than 100 characters.'), email: z.string().trim().email('Please enter a valid email address.').max(200), phone: z.string().trim().regex(/^[+\d\s()-]{7,20}$/, 'Please enter a valid phone number.'), message: z.string().trim().min(10, 'Please tell us a little about your project (at least 10 characters).').max(3000, 'Please use no more than 3,000 characters.') });
type Enquiry = z.infer<typeof schema>;
export type ContactHandle = { prefill: (message: string) => void };
export const Contact = forwardRef<ContactHandle>(function Contact(_, ref) {
 const { register, handleSubmit, setValue, setFocus, formState: { errors } } = useForm<Enquiry>({ resolver: zodResolver(schema), defaultValues: { name: '', email: '', phone: '', message: '' }, mode: 'onTouched' });
 const [prepared, setPrepared] = useState(false);
 useImperativeHandle(ref, () => ({ prefill(message) { setValue('message', message, { shouldValidate: false }); document.getElementById('contact')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); setFocus('message', { shouldSelect: false }); } }), [setValue, setFocus]);
 function prepare(data: Enquiry) {
  const subject = `Project enquiry — ${data.name}`;
  const body = `Your name: ${data.name}\nEmail address: ${data.email}\nPhone number: ${data.phone}\n\nHow can we help?\n${data.message}`;
  window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  setPrepared(true);
 }
 return <section id="contact" className="section contact-section dark-section"><LivingBackground variant="radar"/><div className="container contact-layout"><Reveal><SectionHeading {...company.contact}/><ActionLink href="#enquiry-form">Start a conversation</ActionLink><div className="contact-details"><div><Phone size={21} strokeWidth={1.3}/><div><span>CALL US</span><a href={`tel:${company.phone.replaceAll('-', '')}`}>{company.phone}</a></div></div><div><Mail size={21} strokeWidth={1.3}/><div><span>EMAIL US</span><a href={`mailto:${company.email}`}>{company.email}</a></div></div><div className="contact-place"><MapPin size={17}/>{company.location}</div></div></Reveal><Reveal delay={0.08}><form id="enquiry-form" className="contact-form" noValidate onSubmit={handleSubmit(prepare)}><h3>Send a project enquiry</h3><div className="form-row"><div className="form-field"><Label htmlFor="name">Your name</Label><Input id="name" autoComplete="name" {...register('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined}/>{errors.name && <p className="field-error" id="name-error">{errors.name.message}</p>}</div><div className="form-field"><Label htmlFor="email">Email address</Label><Input id="email" type="email" autoComplete="email" {...register('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined}/>{errors.email && <p className="field-error" id="email-error">{errors.email.message}</p>}</div></div><div className="form-field"><Label htmlFor="phone">Phone number</Label><Input id="phone" type="tel" autoComplete="tel" {...register('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined}/>{errors.phone && <p className="field-error" id="phone-error">{errors.phone.message}</p>}</div><div className="form-field"><Label htmlFor="message">How can we help?</Label><Textarea id="message" rows={4} {...register('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined}/>{errors.message && <p className="field-error" id="message-error">{errors.message.message}</p>}</div><Button type="submit" className="action-link form-submit">Prepare enquiry<ArrowUpRight size={18}/></Button><p className="form-helper" role={prepared ? 'status' : undefined}>{company.contact.helper}</p></form></Reveal></div></section>;
});
