import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { process } from "@/lib/site";

export default function Workflow() {
  return (
    <section className="border-y border-white/8 py-16 md:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Процесс" title="Как строится работа со студией" description="Понятный процесс снимает тревогу клиента и делает продажу проще: от первого сообщения до выдачи готовых материалов." />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {process.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.05}>
              <article className="rounded-[26px] border border-white/8 bg-white/[0.025] p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">{item.step}</p>
                <h3 className="mt-4 text-xl font-medium text-pearl">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/62">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
