import { Card, Carousel, type AppleCardData } from "@/components/ui/apple-cards-carousel";

export function AppleCardsCarouselDemo() {
  const cards = data.map((card, index) => <Card key={card.src} card={card} index={index} />);

  return (
    <div className="w-full h-full">
      <div className="main-container text-center">
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
          Our Creative <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Works</span>
        </h2>
        <p className="mb-10 text-base text-muted-foreground md:text-lg max-w-2xl mx-auto">
          A snapshot of digital products we designed and delivered to solve real business problems.
        </p>
      </div>
      <Carousel items={cards} />
    </div>
  );
}

const data: AppleCardData[] = [
  {
    category: "Creative Solutions",
    title: "Brand Identity Design",
    src: "/mmm.png",
  },
  {
    category: "Business Development",
    title: "MR Builders Website",
    src: "https://i.pinimg.com/1200x/1c/c9/4e/1cc94edd2430004bc8ea510159e8857f.jpg",
  },
  {
    category: "Tech Solutions",
    title: "Portfolio Website",
    src: "/pfol.png",
  },
  {
    category: "Creative Solutions",
    title: "Poster Design",
    src: "/bus.png",
  },
  {
    category: "Tech Solutions",
    title: "UI/UX Design & Prototyping",
    src: "/uiuxui.png",
  },
  {
    category: "Business Development",
    title: "Logo Design",
    src: "/logo2.png",
  },
  {
    category: "Tech Solutions",
    title: "Tourist App",
    src: "/app3.jpg",
  },
  {
    category: "Business Development",
    title: "SEO Campaign",
    src: "/seo2.jpg",
  },
  {
    category: "Creative Solutions",
    title: "Video Editing",
    src: "/video.jpg",
  },
  {
    category: "Tech Solutions",
    title: "Data Analyst AI Agent",
    src: "/agent.png",
  },
  {
    category: "Business Development",
    title: "Meta Ads Campaign",
    src: "/metaads.jpg",
  },
  {
    category: "Tech Solutions",
    title: "Smart Home IoT Integrations",
    src: "/iot.jpg",
  },
];
