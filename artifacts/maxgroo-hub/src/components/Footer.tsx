import { motion, type Variants } from 'framer-motion';

const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

export function Footer() {
    return (
        <>
            <style>{`
        .footer-wrapper * {
            font-family: 'Poppins', sans-serif;
        }
      `}</style>
            <div className='footer-wrapper w-full'>
                <footer className="bg-white w-full text-black pt-8 lg:pt-12 px-4 sm:px-8 md:px-16 lg:px-28 rounded-tl-3xl rounded-tr-3xl overflow-hidden border-t border-neutral-200">
                    <motion.div
                        variants={containerVariants}
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true }}
                        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-6 gap-8 md:gap-12"
                    >

                        <motion.div variants={itemVariants} className="lg:col-span-3 space-y-6">
                            <a href="/" className="flex items-center gap-2">
                                <img src="/mgicon.png" alt="MaxGroo Logo" className="h-10 w-auto object-contain" />
                            </a>
                            <p className="text-sm/6 text-neutral-800 max-w-96">
                                <span className="font-bold">MaxGroo</span> helps you grow faster with integrated tech, creative, and business solutions, transforming your vision into production-ready digital experiences.
                            </p>
                            <div className="flex gap-5 md:gap-6 order-1 md:order-2">
                                {/* Twitter */}
                                <a href="https://x.com/MaxGroo_Hub" target="_blank" rel="noopener noreferrer" className="text-[#1DA1F2] hover:opacity-80 transition-all duration-300">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                                    </svg>
                                </a>
                                {/* Github */}
                                <a href="https://github.com/maxgroo-hub" target="_blank" rel="noopener noreferrer" className="text-black hover:opacity-70 transition-all duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" />
                                    </svg>
                                </a>
                                {/* Linkedin */}
                                <a href="https://www.linkedin.com/company/maxgroo-hub/" target="_blank" rel="noopener noreferrer" className="text-[#0077B5] hover:opacity-80 transition-all duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
                                    </svg>
                                </a>
                                {/* Blog/Newspaper */}
                                <a href="https://digitalgrowguide.blogspot.com/" target="_blank" rel="noopener noreferrer" className="text-[#FF5722] hover:opacity-80 transition-all duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                                        <path d="M18 14h-8" /><path d="M15 18h-5" />
                                        <path d="M10 6h8v4h-8V6Z" />
                                    </svg>
                                </a>
                                {/* Instagram */}
                                <a href="https://www.instagram.com/maxgroo_official" target="_blank" rel="noopener noreferrer" className="text-[#E4405F] hover:opacity-80 transition-all duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                                </a>
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 lg:gap-28 items-start">
                            {/* Products */}
                            <div>
                                <h3 className="font-medium text-lg mb-4">Pages</h3>
                                <ul className="space-y-3 text-sm text-neutral-900">
                                    <li><a href="/" className="hover:text-black">Home</a></li>
                                    <li><a href="/about" className="hover:text-black">About</a></li>
                                    <li><a href="/services" className="hover:text-black">Services</a></li>
                                    <li className="flex items-center gap-2">
                                        <a href="/internships" className="hover:text-black">Internship</a>
                                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-neutral-50 border border-neutral-600 text-neutral-800">HIRING</span>
                                    </li>
                                    <li><a href="/blogs-events" className="hover:text-black">Blog & Events</a></li>
                                    <li><a href="/contact" className="hover:text-black">Contact</a></li>
                                </ul>
                            </div>

                            {/* Resources */}
                            <div>
                                <h3 className="font-medium text-sm mb-4">Services</h3>
                                <ul className="space-y-3 text-sm text-neutral-900">
                                    <li><a href="/services#tech" className="hover:text-black">Tech Solutions</a></li>
                                    <li><a href="/services#design" className="hover:text-black">Creative Solutions</a></li>
                                    <li><a href="/services#growth" className="hover:text-black">Business Solutions</a></li>
                                    <li><a href="/services#growth" className="hover:text-black">FreelanceVerse</a></li>
                                    <li><a href="/services#studentverse" className="hover:text-black">MG StudentVerse</a></li>
                                    <li><a href="/services" className="hover:text-black">Affiliate</a></li>
                                </ul>
                            </div>

                            {/* Company */}
                            <div className="col-span-2 md:col-span-1">
                                <h3 className="font-medium text-sm mb-4">Resources</h3>
                                <ul className="space-y-3 text-sm text-neutral-900">
                                    <li><a href="/blogs-events" className="hover:text-black">Blogs</a></li>
                                    <li><a href="/blogs-events" className="hover:text-black">Events</a></li>
                                    <li><a href="/blogs-events" className="hover:text-black">Webinars</a></li>
                                    <li><a href="/privacy-policy" className="hover:text-black">Privacy policy</a></li>
                                    <li><a href="/about" className="hover:text-black">Guide & Experts</a></li>
                                </ul>
                            </div>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true }}
                        className="max-w-7xl mx-auto mt-12 pt-4 border-t border-neutral-400 flex flex-row justify-between items-center"
                    >
                        <p className="text-neutral-800 text-sm">© 2026 MaxGroo Hub.</p>
                        <p className='text-sm text-neutral-800'>All rights reserved.</p>
                    </motion.div>

                    <div className="relative mt-2 pb-2">
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-40 w-full max-w-4xl rounded-full bg-slate-100/80 blur-[100px] dark:bg-slate-900/30" />
                        <motion.p
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            viewport={{ once: true }}
                            className="relative z-10 mt-0 py-2 text-center font-extrabold leading-[0.95] text-transparent bg-linear-to-b from-black to-white bg-clip-text dark:from-white dark:to-black"
                            style={{ fontSize: 'clamp(2rem, 12vw, 12rem)' }}
                        >
                            MaxGroo
                        </motion.p>
                    </div>
                </footer>
            </div>
        </>
    );
}
