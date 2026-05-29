import type { Metadata } from "next";
import Hero from "@/sections/Hero";
import Showreel from "@/sections/Showreel";
import About from "@/sections/About";
import Services from "@/sections/Services";
import Projects from "@/sections/Projects";
import Workflow from "@/sections/Workflow";
import Faq from "@/sections/Faq";
import Contact from "@/sections/Contact";
import { faqItems } from "@/lib/site";
import { BusinessGrowthChart} from "@/components/business-growth-chart";

export const metadata: Metadata = {
  title: "Видеопродакшн в Москве",
  description: "Romariotts Studio — видеопродакшн в Москве: рекламные ролики, reels, фото и видео для брендов, бизнеса, мероприятий и премиальных частных съёмок."
};

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer }
    }))
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Hero />
      {/* <Showreel /> */}
      <About />
      <BusinessGrowthChart />
      <Services />
      <Projects />
      <Workflow />
      <Faq />
      <Contact />
    </main>
  );
}
