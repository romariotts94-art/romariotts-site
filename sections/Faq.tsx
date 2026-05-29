import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqItems } from "@/lib/site";

export default function Faq() {
  return (
    <section className="py-16 md:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Частые вопросы перед съёмкой" description="Хороший FAQ помогает и клиенту, и SEO: снимает типовые сомнения, добавляет полезный текст и делает страницу более понятной для поиска." />
        </Reveal>
        <div className="mt-10 grid gap-4 xl:grid-cols-2">
          {faqItems.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.04}>
              <article className="rounded-[26px] border border-white/8 bg-white/[0.03] p-6 shadow-soft">
                <h3 className="text-xl font-medium text-pearl">{item.question}</h3>
                <p className="mt-3 text-sm leading-6 text-white/64 md:text-base">{item.answer}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
