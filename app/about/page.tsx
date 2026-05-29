import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { principles, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "О студии",
  description:
    "Romariotts Studio — видеопродакшн для бизнеса. Кинематографичная реклама, reels, брендовые ролики и визуальный контент, который усиливает доверие и помогает увеличивать продажи."
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="О студии"
        title="RStudio — кинематографичный видеопродакшн для бизнеса и брендов"
        description="Мы создаём визуальный контент, который не просто красиво выглядит, а работает на внимание, доверие и продажи. Кинематографичная подача, визуальное повествование и маркетинговая психология помогают брендам выделяться и сильнее влиять на аудиторию."
      />

      <section className="py-14 md:py-18 xl:py-24">
        <Container className="grid gap-10 xl:grid-cols-[1.1fr_0.9fr] xl:items-start">
          <div className="rounded-[30px] border border-white/8 bg-white/[0.03] p-7 shadow-soft md:p-10">
            <p className="text-xs uppercase tracking-[0.34em] text-white/45">Философия</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-pearl md:text-5xl">
              Видео, которые выглядят как кино и работают как маркетинг.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-white/66">
              <p>
                Мы создаём рекламу через визуальное повествование, атмосферу, композицию, движение камеры и психологию восприятия. Для нас сильный видеоконтент — это не просто красивая картинка, а инструмент влияния на эмоции и решения аудитории.
              </p>
              <p>
                Каждый проект строится вокруг задач бизнеса: привлечь внимание, усилить ценность продукта, повысить доверие к бренду и выделиться среди конкурентов. Мы соединяем кинематографичный визуал, современные технологии продакшна и маркетинговое мышление, чтобы видео приносило результат.
              </p>
            </div>
          </div>
          <div className="grid gap-4">
            {principles.map((principle, index) => (
              <div key={principle} className="rounded-[24px] border border-white/8 bg-white/[0.025] p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">0{index + 1}</p>
                <p className="mt-3 text-base leading-7 text-white/70">{principle}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/8 py-14 md:py-18 xl:py-24">
        <Container className="grid gap-4 md:grid-cols-3">
          {stats.map((item) => (
            <article key={item.label} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-6">
              <h3 className="text-4xl font-semibold tracking-[-0.05em] text-pearl">{item.value}</h3>
              <p className="mt-3 text-sm uppercase tracking-[0.22em] text-white/45">{item.label}</p>
            </article>
          ))}
        </Container>
      </section>
    </main>
  );
}