import ContactWithGlobe from "@/components/ui/contact-with-globe";
import { RatingInteraction } from "@/components/ui/emoji-rating";
import { SectionBadge } from "@/components/ui/section-badge";
import { SplineScene } from "@/components/ui/splite";

import { useState, useEffect } from "react";
import FaqContact from "@/components/ui/faq-contact";

export default function Contact() {
  const [isMobile, setIsMobile] = useState(false);
  const [showSpline, setShowSpline] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    // Defer Spline loading until after initial render
    const timer = setTimeout(() => setShowSpline(true), 800);
    
    return () => {
      window.removeEventListener("resize", checkMobile);
      clearTimeout(timer);
    };
  }, []);
  return (
    <div className="w-full overflow-hidden">
      {/* Hero */}
      <section className="bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gradient-bg-with-grid.png')] dark:bg-none bg-cover bg-center bg-no-repeat pt-10 pb-0 text-sm text-slate-800 dark:text-slate-200 w-full dark:bg-neutral-950">
        <div className="main-container md:!pt-0">
          <div className="mt-0 flex flex-col gap-0 md:gap-12 md:mt-0 md:flex-row md:items-center md:justify-between overflow-visible">
            <div className="max-md:text-center flex-1">
              <div className="mb-6 flex max-md:justify-center">
                <SectionBadge emoji="📧" label="Let's Connect" />
              </div>
              <h1 data-toc data-toc-depth="1" data-toc-title="Contact" className="max-w-4xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl/[76px] font-semibold text-slate-900 dark:text-white">
                Let's Cook Something Exceptional
              </h1>

              <p className="mt-6 max-w-md text-sm text-slate-600 dark:text-slate-400 md:text-base max-md:mx-auto max-md:px-2">
                Got an idea? We're here to bring it to life. Reach out and let's start the conversation.
              </p>

              <div className="mt-6 flex items-center gap-4 max-md:justify-center">
                <a
                  href="https://wa.me/916382213450"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white font-medium px-8 py-3 rounded-full transition-colors shadow-lg flex items-center gap-2"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  WhatsApp Us
                </a>
              </div>

              <div className="mt-9 flex items-center max-md:justify-center">
                <div className="flex -space-x-3.5 pr-3">
                  <img src="https://i.pinimg.com/736x/14/dd/86/14dd862835356be4207953937f8a422f.jpg" alt="avatar" className="size-10 rounded-full border-2 border-white dark:border-neutral-800 transition hover:-translate-y-px" />
                  <img src="https://i.pinimg.com/736x/65/24/d8/6524d84dd23bcaae1cbba1b863ed8a94.jpg" alt="avatar" className="size-10 rounded-full border-2 border-white dark:border-neutral-800 transition hover:-translate-y-px" />
                  <img src="https://i.pinimg.com/736x/da/59/64/da59647bd31dd524c09991cb89949804.jpg" alt="avatar" className="size-10 rounded-full border-2 border-white dark:border-neutral-800 transition hover:-translate-y-px" />
                  <img src="https://i.pinimg.com/736x/44/69/61/4469618381a4d49deec0843abdbcb1b5.jpg" alt="avatar" className="size-10 rounded-full border-2 border-white dark:border-neutral-800 transition hover:-translate-y-px" />
                  <img src="https://i.pinimg.com/736x/04/06/5d/04065d7303ff78f2e8fe10b3cc904bee.jpg" alt="avatar" className="size-10 rounded-full border-2 border-white dark:border-neutral-800 transition hover:-translate-y-px" />
                </div>
                <div>
                  <div className="flex items-center gap-px text-[#FF8F20]" aria-label="5 star rating">                     <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>
                  <p className="text-sm text-slate-500">Trusted by 250+ clients</p>
                </div>
              </div>
            </div>

            <div className="relative w-full flex-1 shrink-0 h-[320px] min-h-[320px] sm:min-h-[450px] md:h-[500px] lg:h-[650px] pointer-events-auto mt-4 md:mt-0 -mb-16 md:-mb-28 md:mb-0">
              {showSpline && (
                <SplineScene
                  scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                  className="w-full h-full"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact with Globe Section */}
      <ContactWithGlobe isMobile={isMobile} />

      {/* FAQ Section */}
      <FaqContact />

      {/* Feedback Section */}
      <section className="w-full bg-neutral-950 py-8 sm:py-10 lg:py-12">
        <div className="main-container flex flex-col items-center gap-1 py-0">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
            How was your experience?
          </p>

          <RatingInteraction />

          <div className="mt-1 h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </section>


    </div>
  );
}
