import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { services, process } from "@/lib/site";

export const metadata: Metadata = {
  title: "Услуги",
  description:
    "Свадебная фото- и видеосъёмка, венчания, крещения, корпоративные видео, реклама и контент для брендов — Romariotts Studio."
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Услуги"
        title="Профессиональная фото- и видеосъёмка для важных событий, людей и брендов"
        description="Romariotts Studio предлагает премиальные частные истории, атмосферные personal stories, корпоративные видео, рекламные ролики, фото и видео для бизнеса и контент для социальных сетей. Каждая съёмка выстраивается под вашу задачу и нужный итоговый формат."
      />

      <section className="py-14 md:py-18 xl:py-24">
        <Container className="grid gap-6 xl:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="rounded-[28px] border border-white/8 bg-white/[0.03] p-7 shadow-soft md:p-9">
              <p className="text-xs uppercase tracking-[0.3em] text-white/45">{service.eyebrow}</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-pearl">{service.title}</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/66">{service.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {service.bullets.map((bullet) => (
                  <span key={bullet} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/78">
                    {bullet}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="border-y border-white/8 py-14 md:py-18 xl:py-24">
        <Container>
          <div className="mb-8 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-white/45">Процесс</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-pearl md:text-5xl">Как проходит работа</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {process.map((item) => (
              <article key={item.step} className="rounded-[26px] border border-white/8 bg-white/[0.025] p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">{item.step}</p>
                <h3 className="mt-4 text-xl font-medium text-pearl">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/62">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
