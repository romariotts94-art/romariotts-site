import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { stats } from "@/lib/site";

export default function About() {
  return (
    <section className="py-16 md:py-20 xl:py-24">
      <Container className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr] xl:items-end">
      <Reveal>
  <SectionHeading
    eyebrow="О студии"
    title="Создаём рекламу, которая выглядит как кино и работает как маркетинг"
    description="Romariotts Studio — кинематографичный видеопродакшн для бизнеса и брендов. Мы создаём визуальный контент с помощью визуального повествования, психологии восприятия и современных техник продакшна, чтобы бренды вызывали доверие, сильнее запоминались и увеличивали продажи."
  />
</Reveal>

        <Reveal delay={0.1} className="grid gap-4">
          {stats.map((item) => (
            <article key={item.label} className="rounded-[26px] border border-white/8 bg-white/[0.03] p-6 shadow-soft">
              <h3 className="text-4xl font-semibold tracking-[-0.05em] text-pearl">{item.value}</h3>
              <p className="mt-3 text-sm uppercase tracking-[0.22em] text-white/45">{item.label}</p>
            </article>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
