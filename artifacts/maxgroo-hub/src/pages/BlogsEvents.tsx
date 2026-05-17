import React, { useState, useRef, Suspense } from "react";
import { Browser } from "@/components/ui/browser";
import { motion } from "framer-motion";
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { AnimatedHikeCard, Stat } from "@/components/ui/card-25";
import { Card3D } from "@/components/Card3D";
import { CTASection } from "@/components/CTASection";
import { getCardColor } from "@/utils/colorSystem";
import Blog, { type BlogPost } from "@/components/shadcn-studio/blocks/blog-component-17/blog-component-17";
import { SectionBadge } from "@/components/ui/section-badge";
import { PrismaHero } from "@/components/ui/prisma-hero";
import {
  CutoutCard,
  CutoutCardAction,
  CutoutCardContent,
  CutoutCardFooter,
  CutoutCardImage,
  CutoutCardInsetLabel,
  CutoutCardMedia,
  CutoutCardOverlay,
  CutoutCardPin,
  CutoutCorner,
  cutoutCardSurfaceClassName,
  useCutoutContentStaggerVariants,
} from "@/components/ui/cutout-card";
import CTASectionWithDashedBorder from "@/components/ui/cta-section-dashed";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

// Removed mock BLOGS data as per request to simplify the page and use real posts only.


const EVENTS = [
  {
    title: "Web Design & Development Webinar",
    date: "Jan 2025",
    location: "Hands-on Workshop",
    images: [
      "/WEB WEBINAR (1).png",
      "/oneo.jpg",
      "/clcl.jpg"
    ]
  },
  {
    title: "Digital Marketing with AI Webinar",
    date: "Feb 2025",
    location: "Live Session",
    images: [
      "/digi webinar.png",
      "/twotwo.jpg",
      "/camp.jpg"
    ]
  },
  {
    title: "Internship & Hiring Program 2025",
    date: "Mar 2025",
    location: "Live Session",
    images: [
      "/mg hiring & internship 25.png",
      "/zoom.jpg",
      "/threee.jpg"
    ]
  },
];

const BLOG_POSTS: BlogPost[] = [
  {
    title: 'SEO Basics: How Google Chooses Winners',
    description: 'Understand the fundamental principles of SEO and learn the key factors Google uses to rank websites in its search results.',
    imageUrl: 'https://i.pinimg.com/1200x/2c/7c/f5/2c7cf52e9fed4e512cd922770f64baab.jpg',
    imageAlt: 'SEO',
    date: 'February 22, 2026',
    category: 'Digital Marketing',
    author: 'MaxGroo Team',
    authorLink: '#',
    blogLink: 'https://digitalgrowguide.blogspot.com/2026/02/search%20engine%20optimization.html',
    categoryLink: '#'
  },
  {
    title: 'Which earbuds is better in 2026: boAt or Noise?',
    description: 'A comprehensive comparison between boAt and Noise earbuds in 2026, analyzing sound quality, battery life, and value for money.',
    imageUrl: 'https://i.pinimg.com/1200x/9b/c2/3f/9bc23f1816fb0da40ebefdc9e6717d93.jpg',
    imageAlt: 'Earbuds',
    date: 'March 30, 2026',
    category: 'Insights',
    author: 'MaxGroo Team',
    authorLink: '#',
    blogLink: 'https://easybuyguide.blogspot.com/2026/03/smartwatch.html',
    categoryLink: '#'
  },
  {
    title: 'Why Influencer Marketing peaks?',
    description: 'A comprehensive guide to influencer marketing, explaining how it works, its benefits, and how to get started.',
    imageUrl: 'https://i.pinimg.com/1200x/14/e8/94/14e89466e31ed7d065a90821c4b5b876.jpg',
    imageAlt: 'Influencer Marketing',
    date: 'March 20, 2026',
    category: 'Insights',
    author: 'MaxGroo Team',
    authorLink: '#',
    blogLink: 'https://digitalgrowguide.blogspot.com/',
    categoryLink: '#'
  }
];

function BlogCard({ post }: { post: BlogPost }) {
  const stagger = useCutoutContentStaggerVariants();

  return (
    <motion.div className="relative w-full max-w-sm mx-auto group" initial={{ opacity: 0, y: 24, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, ease: "easeOut" }} whileHover={{ y: -6, rotate: -0.5 }}>
      <CutoutCard className={cutoutCardSurfaceClassName}>
        <CutoutCardMedia className="h-56">
          <CutoutCardImage
            alt={post.title}
            src={post.imageUrl}
          />
          <CutoutCardOverlay />
          <CutoutCardInsetLabel className="bottom-0 left-0 rounded-tr-[20px] bg-card px-4 py-2">
            <span className="font-semibold text-[10px] text-muted-foreground uppercase tracking-widest">
              {post.category}
            </span>
            <CutoutCorner className="absolute -right-[31px] -bottom-px rotate-90 text-card" />
            <CutoutCorner className="absolute -top-[31px] -left-px rotate-90 text-card" />
          </CutoutCardInsetLabel>
          <CutoutCardPin className="top-0 right-0 rounded-bl-[16px] bg-blue-600 px-3 py-1 font-semibold text-white text-xs shadow-foreground/10 shadow-md ring-1 ring-border/30">
            Recent
            <CutoutCorner
              className="absolute top-0 -left-[23px] -rotate-90 text-blue-600"
              size={24}
            />
            <CutoutCorner
              className="absolute right-0 -bottom-[23px] -rotate-90 text-blue-600"
              size={24}
            />
          </CutoutCardPin>
        </CutoutCardMedia>
        <CutoutCardContent>
          <motion.div
            animate="show"
            className="contents"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger.container}
          >
            <motion.h2
              className="mb-2 text-balance font-bold text-card-foreground text-xl leading-snug group-hover:text-blue-600 transition-colors"
              variants={stagger.item}
            >
              <a href={post.blogLink} className="hover:underline">{post.title}</a>
            </motion.h2>
            <motion.p
              className="mb-4 text-pretty text-muted-foreground text-sm leading-relaxed line-clamp-2"
              variants={stagger.item}
            >
              {post.description}
            </motion.p>
            <motion.div variants={stagger.item}>
              <CutoutCardFooter className="border-border/80 border-t pt-4">
                <div className="flex items-center gap-2">
                  <img src="/mg.svg" alt="MG Logo" className="h-6 w-6 rounded-full bg-white shadow-sm ring-2 ring-card object-contain p-0.5" />
                  <span className="font-medium text-card-foreground text-xs">
                    {post.author}
                  </span>
                </div>
                <span className="text-muted-foreground text-[10px] tabular-nums">
                  {post.date}
                </span>
              </CutoutCardFooter>
            </motion.div>
          </motion.div>
        </CutoutCardContent>
      </CutoutCard>
    </motion.div>
  );
}

// Removed TABS as filtering is no longer needed with the unified layout.


export default function BlogsEvents() {
  const [activeEventIndex, setActiveEventIndex] = useState(0);
  const eventsScrollRef = useRef<HTMLDivElement>(null);


  return (
    <div className="w-full overflow-hidden">
      {/* Hero */}
      <PrismaHero
        title="Insights"
        description="Explore a curated collection of deep-dives, tutorials, and field notes from our multidisciplinary team on engineering, design, and growth."
        ctaText="Explore Now"
        navItemsOverride={[]}
        onCtaClick={() => window.location.href = "https://digitalgrowguide.blogspot.com/"}
      />

      {/* Related Post Section (Now using the premium CutoutCard style) */}
      <motion.section className='py-24 relative bg-white text-gray-800 overflow-hidden' initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }}>
        {/* Grid Background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "#ffffff",
            backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.25) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="main-container relative z-10">
          <motion.div className="mx-auto mb-16 max-w-4xl text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.5 }}>
            <div className="flex justify-center mb-6">
              <SectionBadge emoji="📰" label="Trending" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
              Related <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Post</span>
            </h2>
            <p className="mt-3 text-muted-foreground text-lg">
              Expand your knowledge with these hand-picked posts.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, idx) => (
              <BlogCard key={idx} post={post} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Events */}
      <motion.section className="pt-24 pb-0 w-full bg-white dark:bg-neutral-950 relative text-gray-800 dark:text-gray-200 overflow-hidden border-t border-neutral-200 dark:border-neutral-800" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.55 }}>

        <div className="main-container relative z-10">
          <motion.div className="mb-12" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.5 }}>
            <div className="mb-6">
              <SectionBadge emoji="📅" label="Events & Workshops" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">Moments We've <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Built</span></h2>
            <p className="mt-3 text-muted-foreground">Events, workshops, and sessions where ideas turned into action.</p>
          </motion.div>

          <div
            ref={eventsScrollRef}
            className="flex overflow-x-auto gap-6 pb-8 hide-scrollbar snap-x"
            onScroll={(e) => {
              const target = e.currentTarget;
              const index = Math.round(target.scrollLeft / (target.offsetWidth - 48));
              if (index !== activeEventIndex) setActiveEventIndex(index);
            }}
          >
            {EVENTS.map((event, i) => {
              const hikeStats: Stat[] = [
                { icon: <Calendar className="h-4 w-4" />, label: event.date },
                { icon: <Clock className="h-4 w-4" />, label: event.location },
              ];

              return (
                <motion.div key={i} className="w-[calc(100vw-48px)] sm:w-auto sm:min-w-[340px] md:min-w-[400px] snap-center shrink-0" initial={{ opacity: 0, y: 20, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: i * 0.06 }} whileHover={{ y: -6 }}>
                  <AnimatedHikeCard
                    title={event.title}
                    images={event.images}
                    stats={hikeStats}
                    description={`Join our ${event.title.toLowerCase()} event at ${event.location}. Experience hands-on learning and community networking.`}
                    href="#"
                    className="border-border/60 bg-card/50 backdrop-blur-sm"
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Pagination Dots (Desktop) */}
          <div className="hidden md:flex justify-center gap-2 mt-4 pb-12">
            {EVENTS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  const container = eventsScrollRef.current;
                  if (container) {
                    const cardWidth = container.scrollWidth / EVENTS.length;
                    container.scrollTo({
                      left: i * cardWidth,
                      behavior: 'smooth'
                    });
                    setActiveEventIndex(i);
                  }
                }}
                className={`h-1.5 transition-all duration-300 rounded-full ${activeEventIndex === i
                  ? "w-8 bg-blue-600"
                  : "w-1.5 bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-400"
                  }`}
                aria-label={`Go to event ${i + 1}`}
              />
            ))}
          </div>

          {/* Pagination (Mobile) */}
          <div className="flex md:hidden justify-center mt-4 pb-12 w-full">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (activeEventIndex > 0) {
                        const newIndex = activeEventIndex - 1;
                        const container = eventsScrollRef.current;
                        if (container) {
                          const cardWidth = container.scrollWidth / EVENTS.length;
                          container.scrollTo({
                            left: newIndex * cardWidth,
                            behavior: 'smooth'
                          });
                          setActiveEventIndex(newIndex);
                        }
                      }
                    }}
                  />
                </PaginationItem>
                {EVENTS.map((_, i) => (
                  <PaginationItem key={i}>
                    <PaginationLink
                      href="#"
                      isActive={activeEventIndex === i}
                      onClick={(e) => {
                        e.preventDefault();
                        const container = eventsScrollRef.current;
                        if (container) {
                          const cardWidth = container.scrollWidth / EVENTS.length;
                          container.scrollTo({
                            left: i * cardWidth,
                            behavior: 'smooth'
                          });
                          setActiveEventIndex(i);
                        }
                      }}
                    >
                      {i + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (activeEventIndex < EVENTS.length - 1) {
                        const newIndex = activeEventIndex + 1;
                        const container = eventsScrollRef.current;
                        if (container) {
                          const cardWidth = container.scrollWidth / EVENTS.length;
                          container.scrollTo({
                            left: newIndex * cardWidth,
                            behavior: 'smooth'
                          });
                          setActiveEventIndex(newIndex);
                        }
                      }
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </motion.section>

      {/* Footer CTA */}
      <div className="w-full">
        <CTASectionWithDashedBorder
          heading="Build your next big idea with"
          highlightedText="our expert team"
          accentText="get a free consultation"
          primaryButtonLabel="Start Project"
          secondaryButtonLabel="Chat with us"
          testimonial="The AI workshop conducted by MaxGroo Hub for my students was incredibly informative. Their hands-on training approach helped our students gain a deep and practical understanding of AI technology."
          testimonialName="Uma T"
          testimonialRole="Teacher, New Prince Matriculation School"
          onPrimaryClick={() => window.location.href = '/contact'}
          onSecondaryClick={() => window.location.href = 'https://wa.me/916382213450'}
          className="max-w-none my-0 md:my-0 py-0 rounded-none border-x-0"
        />
      </div>
    </div>
  );
}
