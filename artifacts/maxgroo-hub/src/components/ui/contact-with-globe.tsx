'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
    ArrowRight, Mail, Phone, Headphones, Linkedin, Twitter, Instagram,
    ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeparatorPro } from '@/components/ui/separator-pro';
import GlobeWireframe from '@/components/ui/globe-wireframe';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem
} from '@/components/ui/dropdown-menu';
import { SectionBadge } from '@/components/ui/section-badge';

const smoothEase = [0.25, 0.1, 0.25, 1] as const;

const CONTACT_LINKS = [
    {
        icon: Mail,
        label: 'maxgroo.hub@gmail.com',
        href: 'mailto:maxgroo.hub@gmail.com',
    },
    { icon: Phone, label: '+91 6382213450', href: 'tel:+916382213450' },
    {
        icon: Linkedin,
        label: 'Business/Maxgroo Hub',
        href: 'https://www.linkedin.com/company/maxgroo-hub/',
    },
    {
        icon: Twitter,
        label: '@MaxGroo_Hub',
        href: 'https://x.com/MaxGroo_Hub',
    },
    {
        icon: Instagram,
        label: '@maxgroo_official',
        href: 'https://www.instagram.com/maxgroo_official',
    },
];

interface ContactWithGlobeProps {
    title?: string;
    subtitle?: string;
    description?: string;
    className?: string;
    isMobile?: boolean;
}

import { useState } from 'react';

import { ConfettiButton } from '@/components/ui/confetti-button';

export default function ContactWithGlobe({
    title = 'Contact us',
    subtitle = 'Contact',
    description = 'Reach out to discuss your next project, collaboration, or any enquiry.',
    className,
    isMobile = false,
}: ContactWithGlobeProps) {
    const [purpose, setPurpose] = useState('Enquiry');

    const getPlaceholders = () => {
        switch (purpose) {
            case 'Career':
                return {
                    subject: 'Position you are applying for',
                    message: 'Tell us about your experience and why you want to join MaxGroo Hub...'
                };
            case 'Collaboration':
                return {
                    subject: 'Partnership or Project idea',
                    message: 'Describe your collaboration proposal...'
                };
            case 'Service':
                return {
                    subject: 'Specific service required',
                    message: 'Tell us more about your project requirements...'
                };
            default:
                return {
                    subject: 'How can we help?',
                    message: 'Type your message here'
                };
        }
    };

    const currentPlaceholders = getPlaceholders();

    return (
        <section
            className={cn(
                'relative w-full bg-neutral-950 overflow-hidden py-20',
                className,
            )}
        >
            <div className='relative mx-auto max-w-7xl px-4 sm:px-6'>
                <div className='flex flex-col items-center text-center gap-4 mb-12'>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <SectionBadge emoji="💬" label="Get in Touch" />
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.05 }}
                        className='text-4xl md:text-5xl lg:text-6xl font-bold text-white'
                    >
                        {title}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className='text-base text-zinc-400 max-w-md'
                    >
                        {description}
                    </motion.p>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto items-start'>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className='flex flex-col gap-6'
                    >
                        <div className='flex flex-col gap-1'>
                            <h3 className='text-xl font-semibold text-white'>
                                Get in touch
                            </h3>
                            <p className='text-sm text-zinc-400 leading-relaxed max-w-xs'>
                                Reach out via any channel below. We typically reply within one
                                business day.
                            </p>
                        </div>

                        <div className='flex flex-col gap-3'>
                            {CONTACT_LINKS.map(({ icon: Icon, label, href }, i) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    initial={{ opacity: 0, x: -12 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.3 + i * 0.1,
                                        ease: smoothEase,
                                    }}
                                    className='group flex items-center gap-3 w-fit text-sm text-zinc-400 hover:text-white transition-colors duration-200'
                                >
                                    <div className='w-8 h-8 rounded-lg bg-zinc-800/80 border border-zinc-700 group-hover:border-blue-500/40 group-hover:bg-blue-500/10 flex items-center justify-center shrink-0 transition-all duration-200'>
                                        <Icon className='w-3.5 h-3.5 text-zinc-500 group-hover:text-blue-400 transition-colors duration-200' />
                                    </div>
                                    {label}
                                </motion.a>
                            ))}
                        </div>

                        <div className='relative overflow-hidden h-44 sm:h-52'>
                            <GlobeWireframe
                                className='w-full aspect-square max-w-full absolute top-0 left-0'
                                variant='wireframesolid'
                                autoRotate={false}
                                autoRotateSpeed={0.12}
                                enableInteraction={false}
                                showGraticule={false}
                                strokeColor="white"
                                strokeWidth={0.6}
                                graticuleColor="white"
                                graticuleOpacity={0.2}
                            />
                            <div className='pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-neutral-950 to-transparent' />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className='rounded-2xl border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm p-6 sm:p-8 flex flex-col gap-5 shadow-sm'
                    >
                        <form action="https://formspree.io/f/mkoykoee" method="POST" className="flex flex-col gap-5">
                        <div>
                            <h3 className='text-lg font-semibold text-white mb-0.5'>
                                Send a message
                            </h3>
                            <p className='text-sm text-zinc-400'>
                                Fill out the form and we'll get back to you promptly.
                            </p>
                        </div>

                        <SeparatorPro variant='dots' />

                        <div className='flex flex-col gap-2'>
                            <label className='text-xs font-semibold tracking-widest uppercase text-zinc-500'>
                                I am reaching out for
                            </label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button type="button" className='w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 flex items-center justify-between outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200'>
                                        {purpose}
                                        <ChevronDown className='w-4 h-4 opacity-50' />
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className='w-[300px] sm:w-[400px] bg-neutral-900 border-neutral-800 text-zinc-100 shadow-2xl'>
                                    <DropdownMenuItem className="hover:bg-neutral-800 cursor-pointer" onClick={() => setPurpose('Enquiry')}>Enquiry</DropdownMenuItem>
                                    <DropdownMenuItem className="hover:bg-neutral-800 cursor-pointer" onClick={() => setPurpose('Collaboration')}>Collaboration</DropdownMenuItem>
                                    <DropdownMenuItem className="hover:bg-neutral-800 cursor-pointer" onClick={() => setPurpose('MG StudentVerse')}>MG StudentVerse</DropdownMenuItem>
                                    <DropdownMenuItem className="hover:bg-neutral-800 cursor-pointer" onClick={() => setPurpose('MG FreelanceVerse')}>MG FreelanceVerse</DropdownMenuItem>
                                    <DropdownMenuItem className="hover:bg-neutral-800 cursor-pointer" onClick={() => setPurpose('Services')}>Services</DropdownMenuItem>
                                    <DropdownMenuItem className="hover:bg-neutral-800 cursor-pointer" onClick={() => setPurpose('Career')}>Career</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <input type="hidden" name="purpose" value={purpose} />
                        </div>

                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                            <div className='flex flex-col gap-2'>
                                <label className='text-xs font-semibold tracking-widest uppercase text-zinc-500'>
                                    Full Name
                                </label>
                                <input
                                    type='text'
                                    name='name'
                                    placeholder='Dinesh M'
                                    className='w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200'
                                />
                            </div>
                            <div className='flex flex-col gap-2'>
                                <label className='text-xs font-semibold tracking-widest uppercase text-zinc-500'>
                                    Email Address
                                </label>
                                <input
                                    type='email'
                                    name='email'
                                    placeholder='maxgroo.hub@gmail.com'
                                    className='w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200'
                                />
                            </div>
                        </div>

                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                            <div className='flex flex-col gap-2'>
                                <label className='text-xs font-semibold tracking-widest uppercase text-zinc-500'>
                                    Location
                                </label>
                                <input
                                    type='text'
                                    name='location'
                                    placeholder='City, Country'
                                    className='w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200'
                                />
                            </div>
                            <div className='flex flex-col gap-2'>
                                <label className='text-xs font-semibold tracking-widest uppercase text-zinc-500'>
                                    Subject <span className='text-[10px] lowercase opacity-60'>(Optional)</span>
                                </label>
                                <input
                                    type='text'
                                    name='subject'
                                    placeholder={currentPlaceholders.subject}
                                    className='w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200'
                                />
                            </div>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label className='text-xs font-semibold tracking-widest uppercase text-zinc-500'>
                                Message
                            </label>
                            <textarea
                                name='message'
                                placeholder={currentPlaceholders.message}
                                rows={4}
                                className='w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 resize-none transition-all duration-200'
                            />
                        </div>

                        <ConfettiButton
                            type='submit'
                            className='w-fit h-11 px-8 rounded-xl font-semibold text-sm bg-white hover:bg-zinc-100 text-zinc-900 group flex items-center gap-2 border border-zinc-200 shadow-sm'
                            confettiOptions={{
                                particleCount: 150,
                                spread: 80,
                                colors: ['#4F46E5', '#9333EA', '#EF4444', '#10B981', '#F59E0B']
                            }}
                        >
                            Submit
                            <ArrowRight className='w-4 h-4 transition-transform duration-200 group-hover:translate-x-1' />
                        </ConfettiButton>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
