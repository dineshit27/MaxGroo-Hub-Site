import { BlogPostCard } from '@/components/ui/card-18';
import { motion } from 'framer-motion';
import { SectionBadge } from '@/components/ui/section-badge';

// Mock data for blog posts (Ensuring they use realistic MaxGroo Hub focused content)
const posts = [
  {
    tag: 'Insights',
    date: 'ON MAR 20, 2026',
    title: 'Why Influencer Marketing peaks?',
    description: 'A comprehensive guide to influencer marketing, explaining how it works, its benefits, and how to get started.',
    href: 'https://digitalgrowguide.blogspot.com/',
  },
  {
    tag: 'Tips & Tricks',
    date: 'ON MAR 30, 2026',
    title: 'Easy Solutions to Laptop Heat',
    description: 'Tired of your laptop overheating? Learn effective tips and tricks to keep your device cool and improve performance during intensive tasks.',
    href: 'https://easybuyguide.blogspot.com/2026/03/how-to-reduce-laptop-overheating.html',
  },
  {
    tag: 'Social Trends',
    date: 'ON FEB 16, 2026',
    title: 'Instagram reels vs Youtube Shorts? Which one is better?',
    description: 'Exploring the key differences b/w Insta Reels and YouTube Shorts to help you decide which platform is better for your content strategy.',
    href: 'https://digitalgrowguide.blogspot.com/2026/02/instagrams%20reels%20vs%20youtube%20shorts.html',
  },
];

const featuredPost = {
  tag: 'Digital Marketing',
  date: 'ON FEB 22, 2026',
  title: 'SEO Basics: How Google Chooses Winners',
  description: 'Understand the fundamental principles of SEO and learn the key factors Google uses to rank websites in its search results.',
  href: 'https://digitalgrowguide.blogspot.com/2026/02/search%20engine%20optimization.html',
  imageUrl: 'https://i.pinimg.com/1200x/2c/7c/f5/2c7cf52e9fed4e512cd922770f64baab.jpg',
};

// Animation variants for the container to stagger children
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Animation variants for child items
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const headerVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut", staggerChildren: 0.08 },
  },
};


export default function BlogPostCardDemo() {
  return (
    <div className="h-full w-full bg-white relative">
      {/* Circuit Board - Light Pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
            repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
            radial-gradient(circle at 20px 20px, rgba(55, 65, 81, 0.12) 2px, transparent 2px),
            radial-gradient(circle at 40px 40px, rgba(55, 65, 81, 0.12) 2px, transparent 2px)
          `,
          backgroundSize: '40px 40px, 40px 40px, 40px 40px, 40px 40px',
        }}
      />
      <section className="relative z-10 py-8 md:py-12 w-full">
        <div className="w-full max-w-7xl mx-auto p-4 md:p-8">

          <motion.div className="mb-8 text-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={headerVariants}>
            <div className="mb-4 flex justify-center">
              <SectionBadge emoji="📝" label="Our Blog" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black mt-2 text-slate-900 dark:text-white">
              Latest <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Insights & News</span>
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Dive into the latest strategies, tutorials, and ecosystem updates from the MaxGroo Hub team.</p>
          </motion.div>

          {/* Featured Post */}
          <motion.div variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="mb-8 md:mb-12">
            <BlogPostCard
              variant="featured"
              className="md:h-[320px]"
              {...featuredPost}
            />
          </motion.div>

          {/* Grid of Default Posts */}
          <motion.div
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {posts.map((post, index) => (
              <motion.div key={index} variants={itemVariants} className="h-full" whileHover={{ y: -6, rotate: index % 2 === 0 ? -1 : 1 }}>
                <BlogPostCard {...post} className="h-full" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
