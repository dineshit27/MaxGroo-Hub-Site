import { motion } from "framer-motion";
import { SectionBadge } from "@/components/ui/section-badge";

const testimonials = [
  {
    text: "MaxGroo-la intern-ah join pannathu romba useful-ah irundhuchu. Tech stacks ellame latest-ah கத்துக்கொடுத்தாங்க, working environment-um super.",
    name: "Eswaran",
    role: "Student, Jain University",
    image: "https://i.pinimg.com/736x/14/dd/86/14dd862835356be4207953937f8a422f.jpg",
  },
  {
    text: "We approached MaxGroo Hub to build a custom Expense Management tool. The result was a highly intuitive and powerful tool that has greatly improved our financial efficiency.",
    name: "Moorthy G",
    role: "Manager, A.S.Shipping Agency",
    image: "https://i.pinimg.com/736x/f6/a0/67/f6a067c7654b190ca6cc624fde4cd571.jpg",
  },
  {
    text: "NexusHive-oda scalability issues-ah MaxGroo team romba fast-ah solve பண்ணாங்க. Project management ippo munnadi vida romba smooth-ah irukku.",
    name: "Muthukumar",
    role: "Manager, NexusHive",
    image: "https://i.pinimg.com/1200x/90/04/51/90045159252d6b0811ec1e3a36af8279.jpg",
  },
  {
    text: "MaxGroo Hub designed and developed a highly professional business website for our construction firm. It perfectly showcases our projects and has significantly boosted our online presence.",
    name: "Deepak A",
    role: "Executive Officer, MR Builders",
    image: "https://i.pinimg.com/736x/fe/03/a7/fe03a75833831a906592c67cb8276653.jpg",
  },
  {
    text: "I was struggling with a very tight deadline, but MaxGroo Hub's freelancers stepped in and completed my project with exceptional quality.",
    name: "Gokul S",
    role: "Frontend Engineer, Wipro",
    image: "https://i.pinimg.com/736x/39/10/61/39106153fa41b6fe5e49b91bfcb2e503.jpg",
  },
  {
    text: "Ennoda final year project support-ku MaxGroo Hub thaan best choice. Avanga guidance nala thaan en project-ah super-ah mudichu ippo career-la nalla place-la irukken.",
    name: "Jeya Sakthi P",
    role: "AI Research & Dev, NeuroScan AI",
    image: "https://i.pinimg.com/736x/1c/a0/c3/1ca0c3c97a26c436147d929487c62042.jpg",
  },
  {
    text: "The AI workshop conducted by MaxGroo Hub for my students was incredibly informative. Their hands-on training approach helped our students gain a deep and practical understanding of AI technology.",
    name: "Uma T",
    role: "Teacher, New Prince Matriculation School",
    image: "https://i.pinimg.com/736x/f7/fb/0a/f7fb0ae95bbd53d866fdc7a7904c53af.jpg",
  },
  {
    text: "Interning at MaxGroo Hub was an amazing learning journey. I worked on real-world AI projects and received great mentorship from the senior engineering team.",
    name: "Divya Dharshini",
    role: "Student, Sairam Institute of Technology",
    image: "https://i.pinimg.com/736x/51/77/72/517772bd7f50cb167978e79c8b4af995.jpg",
  },
];

// Row 1: first 4, Row 2: last 4
const row1 = testimonials.slice(0, 4);
const row2 = testimonials.slice(4);

function StarRating() {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array(5)
        .fill(0)
        .map((_, i) => (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-transparent fill-neutral-500"
            aria-hidden="true"
          >
            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
          </svg>
        ))}
    </div>
  );
}

function TestimonialCard({
  text,
  name,
  role,
  image,
}: {
  text: string;
  name: string;
  role: string;
  image: string;
}) {
  return (
    <motion.div className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 shrink-0 w-[300px] sm:w-[320px] md:w-[340px] h-full flex flex-col transition-colors duration-200" initial={{ opacity: 0, y: 18, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.5, ease: "easeOut" }} whileHover={{ y: -6, rotate: -0.5 }}>
      <StarRating />
      <p className="text-neutral-700 text-sm mb-5 leading-relaxed">{text}</p>
      <div className="flex items-center gap-3 mt-auto">
        <img
          src={image}
          alt={name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-neutral-800 text-sm">{name}</p>
          <p className="text-neutral-500 text-xs">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: typeof testimonials;
  reverse?: boolean;
}) {
  // Duplicate for seamless loop
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden">
      {/* Left fade — desktop only */}
      <div className="hidden md:block absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#FAFAFA] to-transparent z-10 pointer-events-none" />
      {/* Right fade — desktop only */}
      <div className="hidden md:block absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#FAFAFA] to-transparent z-10 pointer-events-none" />
      <div
        className={`flex w-max items-stretch gap-4 md:gap-6 ${reverse ? "animate-testimonials-reverse" : "animate-testimonials"
          }`}
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={i} {...t} />
        ))}
      </div>
    </div>
  );
}

export default function TestimonialsDualScroll() {
  return (
    <section className="bg-[#FAFAFA] pt-16 pb-8 md:py-16 px-4 w-full overflow-hidden">
      <style>{`
        @keyframes testimonials-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes testimonials-scroll-reverse {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-testimonials {
          animation: testimonials-scroll 28s linear infinite;
        }
        .animate-testimonials-reverse {
          animation: testimonials-scroll-reverse 28s linear infinite;
        }
        @media (max-width: 768px) {
          .animate-testimonials, .animate-testimonials-reverse {
            animation-duration: 25s;
          }
        }
      `}</style>

      <motion.div className="max-w-6xl mx-auto" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, ease: "easeOut" }}>
        {/* Header */}
        <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: "easeOut" }}>
          <div className="flex justify-center mb-4">
            <SectionBadge emoji="💬" label="Loved by clients" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-neutral-900 mb-4">
            What people are{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic">
              saying
            </span>
          </h2>
          <p className="text-neutral-500 text-sm max-w-sm mx-auto leading-relaxed">
            Real feedback from teams building production-ready products with us.
          </p>
        </motion.div>

        {/* Marquee rows */}
        <div className="space-y-4 md:space-y-6">
          <MarqueeRow items={row1} />
          <MarqueeRow items={row2} reverse />
        </div>
      </motion.div>
    </section>
  );
}
