import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import { SectionBadge } from "@/components/ui/section-badge";

const faqs = [
  {
    question: "What types of services do you offer?",
    answer:
      "We specialize in full-stack web development, mobile app development (iOS & Android), UI/UX design, and AI/ML solutions tailored for modern businesses.",
  },
  {
    question: "How long are your internship programs?",
    answer:
      "Our standard internship programs typically last for 1 month (30 days), but we also offer task-based formats and longer 3-6 month durations for advanced roles.",
  },
  {
    question: "Do you provide certificates for internships?",
    answer:
      "Yes, every intern who successfully completes their program and tasks receives an official Certificate of Completion and an Offer Letter/Experience Letter.",
  },
  {
    question: "How can I collaborate with MaxGroo Hub?",
    answer:
      "We're always open to collaborations! You can reach out via our 'Collaboration' option in the contact form for partnerships, project ideas, or campus events.",
  },
  {
    question: "What is your typical response time?",
    answer:
      "Our team usually responds to all inquiries within 24 business hours. For urgent career or service queries, we prioritize rapid communication.",
  },
  {
    question: "Is there a fee for the internship?",
    answer:
      "We offer both unpaid and paid internship tracks depending on the role, project complexity, and the candidate's experience level.",
  },
  {
    question: "Can I work remotely?",
    answer:
      "Yes, most of our internship programs and many of our service collaborations are fully remote, allowing you to contribute from anywhere.",
  },
  {
    question: "What tech stack do you use?",
    answer:
      "We primarily work with React, Next.js, Node.js, Python, and Flutter, but we adapt our stack based on specific project requirements.",
  },
];

export default function FaqContact() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full relative bg-white overflow-hidden py-20 px-4">
      {/* Noise Texture (Darker Dots) Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "#ffffff",
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.35) 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />
      
      <div className="w-full max-w-5xl mx-auto relative z-10">
        <div className="mb-10 text-center mx-auto max-w-3xl">
            <div className="flex justify-center mb-4">
                <SectionBadge emoji="🤔" label="Common Questions" />
            </div>
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-4xl md:text-5xl font-black text-neutral-900 mb-4 font-poppins"
            >
              Frequently Asked <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Questions</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="text-neutral-700 text-base md:text-lg mx-auto"
            >
              We're here to help you and solve doubts. Find answers to the most common questions below.
            </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.2) }}
              onClick={() => toggleFaq(i)}
              className={`bg-slate-50/50 backdrop-blur-sm p-4 rounded-xl cursor-pointer transition-all duration-300 border border-slate-200 hover:bg-slate-100/80 group ${
                openIndex === i ? "row-span-2 border-blue-200 bg-blue-50/30" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className={`text-sm md:text-base font-semibold transition-colors ${
                  openIndex === i ? "text-blue-600" : "text-neutral-800"
                }`}>
                  {faq.question}
                </span>
                <div className={`p-1.5 rounded-lg transition-all duration-300 shrink-0 ${
                  openIndex === i ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500 group-hover:bg-slate-300"
                }`}>
                  {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </div>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-neutral-600 leading-relaxed mt-4">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
