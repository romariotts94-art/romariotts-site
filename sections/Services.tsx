import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/site";

export default function Services() {
  return (
    <section className="border-y border-white/8 py-16 md:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading
  eyebrow="Услуги"
  title="Кинематографичный контент для брендов, бизнеса и digital-рекламы"
  description="От рекламных роликов и reels до брендовых кампаний и контента для соцсетей. Мы создаём видео, которые удерживают внимание, усиливают восприятие бренда и помогают бизнесу выделяться среди конкурентов."
/>
        </Reveal>

        <div className="mt-10 grid gap-5 xl:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.05}>
              <article className="group rounded-[28px] border border-white/8 bg-white/[0.03] p-7 shadow-soft transition hover:border-white/18 hover:bg-white/[0.045] md:p-8">
                <p className="text-xs uppercase tracking-[0.32em] text-white/40">{service.eyebrow}</p>
                <h3 className="mt-4 text-2xl font-medium tracking-[-0.04em] text-pearl md:text-3xl">{service.title}</h3>
                <p className="mt-4 text-base leading-7 text-white/66">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {service.bullets.map((bullet) => (
                    <span key={bullet} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/78">
                      {bullet}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-white/82 transition hover:text-white">
            Подробнее об услугах <span aria-hidden>→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
