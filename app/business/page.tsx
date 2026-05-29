
const businessMetrics = [
  { label: "Просмотры", value: "+148%" },
  { label: "Удержание", value: "+61%" },
  { label: "Досмотры", value: "+43%" },
  { label: "Клики", value: "+37%" },
  { label: "Заявки", value: "+34%" },
  { label: "Звонки", value: "+29%" },
  { label: "Записи", value: "+27%" },
  { label: "Переходы в мессенджеры", value: "+52%" },
  { label: "Стоимость заявки", value: "-18%" },
  { label: "Стоимость клиента", value: "-11%" },
  { label: "Повторные обращения", value: "+32%" },
  { label: "Рост отзывов", value: "+24%" },
];

import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Reveal } from "@/components/ui/reveal";
import Contact from "@/sections/Contact";
import { BusinessGrowthChart } from "@/components/business-growth-chart";

export const metadata: Metadata = {
  title: "Видео для бизнеса в Москве — Romariotts Studio",
  description:
    "Коммерческий видеопродакшн для среднего бизнеса: short-form ролики, рекламные креативы, визуальная стратегия, аналитика и кейсы."
};

const businessTypes = [
  "Рестораны и кафе",
  "Барбершопы и салоны",
  "Фитнес-студии",
  "Клиники и медицинские услуги",
  "Образовательные проекты",
  "Локальные бренды и магазины",
  "Сервисные компании",
  "Премиальные личные бренды"
];

const solutions = [
  {
    title: "Коммерческие видео",
    text: "Ролики для сайта, соцсетей, презентаций, рекламных кампаний и упаковки продукта."
  },
  {
    title: "Short-form контент",
    text: "Вертикальные видео для VK, Telegram, Reels, Shorts и рекламных форматов."
  },
  {
    title: "Рекламные креативы",
    text: "Видео, которые можно тестировать в рекламе: разные hooks, офферы, CTA и первые секунды."
  },
  {
    title: "Кейсы с цифрами",
    text: "Помогаем упаковать результат: что было, что сделали, какие метрики изменились."
  }
];

const techniques = [
  {
    title: "Hook-first editing",
    text: "Первые 1–2 секунды строятся вокруг сильного визуального или смыслового крючка, чтобы зритель не пролистал."
  },
  {
    title: "Pattern interrupt",
    text: "Смена ритма, плана, масштаба, движения и звука помогает возвращать внимание зрителя в ролик."
  },
  {
    title: "Визуальное повествование по Брюсу Блоку",
    text: "Используем контраст, цвет, пространство, линию, форму, движение и ритм, чтобы направлять взгляд и эмоцию зрителя."
  },
  {
    title: "Transformation content",
    text: "Форматы «до / после», процесс и финальная эмоция быстро показывают ценность услуги."
  },
  {
    title: "Social proof",
    text: "Реальные люди, отзывы, реакции, атмосфера и детали создают доверие к бизнесу."
  },
  {
    title: "Data-driven creative",
    text: "Видео можно оценивать по удержанию, кликам, заявкам, записям и стоимости обращения."
  }
];

const packages = [
  {
    name: "START",
    price: "от 60 000 ₽ / месяц",
    forWhom: "Для бизнеса, которому нужно начать системно выходить в видео.",
    includes: [
      "1 съёмочный день",
      "6–8 коротких видео",
      "Базовый контент-план",
      "Сценарии и hooks",
      "Адаптация под соцсети",
      "Базовые рекомендации по продвижению"
    ]
  },
  {
    name: "GROWTH",
    price: "от 120 000 ₽ / месяц",
    forWhom: "Для бизнеса, которому нужен стабильный поток контента и рекламных креативов.",
    includes: [
      "2 съёмочных дня",
      "12–16 видео",
      "Рекламные версии роликов",
      "Hooks и офферы",
      "A/B варианты креативов",
      "Аналитика по контенту",
      "Рекомендации по улучшению воронки"
    ]
  },
  {
    name: "PERFORMANCE",
    price: "от 220 000 ₽ / месяц",
    forWhom: "Для бизнеса, которому нужна полноценная видеосистема роста.",
    includes: [
      "3–4 съёмочных дня",
      "20–30 видео",
      "Рекламные креативы",
      "Контент-система на месяц",
      "Работа с офферами",
      "Ретаргетинг-логика и рекомендации",
      "Аналитический отчёт",
      "Упаковка кейса с цифрами"
    ]
  }
];

const workflow = [
  {
    title: "Аудит бизнеса",
    text: "Разбираем продукт, аудиторию, конкурентов, текущий контент, путь клиента и точки роста."
  },
  {
    title: "Стратегия и сценарии",
    text: "Формируем офферы, hooks, визуальную логику и контент-систему."
  },
  {
    title: "Съёмка",
    text: "Снимаем материал с учётом коммерческой задачи, визуального ритма и управления вниманием."
  },
  {
    title: "Монтаж и адаптация",
    text: "Делаем версии под разные площадки, форматы и этапы воронки."
  },
  {
    title: "Запуск и тестирование",
    text: "Контент можно использовать в соцсетях, рекламе, на сайте, в презентациях и карточках бизнеса."
  },
  {
    title: "Аналитика и кейс",
    text: "Собираем показатели, фиксируем выводы и оформляем результат для дальнейших продаж."
  }
];

const metrics = [
  "Просмотры",
  "Удержание",
  "Досмотры",
  "Клики",
  "Заявки",
  "Звонки",
  "Записи",
  "Переходы в мессенджеры",
  "Стоимость заявки",
  "Стоимость клиента",
  "Повторные обращения",
  "Рост отзывов"
];

export default function BusinessPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-white/8 pt-32 md:pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(130,145,255,0.16),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(255,255,255,0.1),transparent_20%)]" />
        <Container className="relative pb-16 md:pb-20 xl:pb-24">
          <Reveal>
            <p className="mb-5 text-xs uppercase tracking-[0.38em] text-white/55">
              Business video production
            </p>

            <h1 className="max-w-6xl text-[clamp(3rem,7vw,7rem)] font-semibold uppercase leading-[0.9] tracking-[-0.07em] text-pearl">
              видео
              <br />
              для роста
              <br />
              бизнеса
            </h1>

            <p className="mt-7 max-w-3xl text-base leading-7 text-white/66 md:text-xl md:leading-8">
              Создаём коммерческие ролики, short-form контент и визуальные системы для среднего бизнеса:
              от локальных брендов и студий до ресторанов, барбершопов, салонов и сервисных компаний.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href="/contact">Заказать аудит</MagneticButton>
              <MagneticButton href="#packages" variant="ghost">
                Смотреть пакеты
              </MagneticButton>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-white/8 py-16 md:py-20 xl:py-24">
        <Container>
          <SectionHeading
            eyebrow="Для кого"
            title="Для бизнесов, которым нужен не просто контент, а поток внимания, доверия и заявок."
            description="Мы работаем с коммерческими проектами, где видео должно помогать продавать, объяснять ценность, усиливать бренд и приводить людей к действию."
          />

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {businessTypes.map((item, index) => (
              <Reveal key={item} delay={index * 0.03}>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.035] p-5 text-sm text-white/72 backdrop-blur">
                  {item}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-white/8 py-16 md:py-20 xl:py-24">
        <Container>
          <SectionHeading
            eyebrow="Что делаем"
            title="Создаём видео как часть коммерческой системы."
            description="Не просто съёмка ради картинки, а материалы, которые можно использовать в соцсетях, рекламе, презентациях, карточках бизнеса и на сайте."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {solutions.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="h-full rounded-[28px] border border-white/10 bg-white/[0.035] p-6">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/38">0{index + 1}</p>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-pearl">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-white/62">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-white/8 py-16 md:py-20 xl:py-24">
        <Container>
          <SectionHeading
            eyebrow="Технологии"
            title="Маркетинговые технологии, встроенные в визуальный ряд."
            description="Мы проектируем видео так, чтобы оно управляло вниманием зрителя: цепляло первые секунды, удерживало интерес, создавало доверие и доводило до действия."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {techniques.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="h-full rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_20%_10%,rgba(130,145,255,0.12),transparent_30%),rgba(255,255,255,0.035)] p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/36">Техника {index + 1}</p>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-pearl">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-white/62">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="packages" className="border-b border-white/8 py-16 md:py-20 xl:py-24">
        <Container>
          <SectionHeading
            eyebrow="Пакеты"
            title="Форматы работы под разные стадии бизнеса."
            description="Стоимость зависит от задач, количества съёмочных дней, объёма контента и глубины аналитики. Рекламный бюджет не входит в стоимость пакета и рассчитывается отдельно."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {packages.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.06}>
                <article className="flex h-full flex-col rounded-[30px] border border-white/10 bg-white/[0.035] p-6 shadow-glow">
                  <p className="text-xs uppercase tracking-[0.34em] text-white/38">{item.name}</p>
                  <h3 className="mt-5 text-2xl font-semibold tracking-[-0.04em] text-pearl">{item.price}</h3>
                  <p className="mt-4 text-sm leading-6 text-white/62">{item.forWhom}</p>

                  <ul className="mt-6 space-y-3">
                    {item.includes.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-white/66">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <MagneticButton href="/contact" variant={index === 1 ? "primary" : "ghost"}>
                      Обсудить пакет
                    </MagneticButton>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-white/8 py-16 md:py-20 xl:py-24">
        <Container>
          <SectionHeading
            eyebrow="Процесс"
            title="От аудита до кейса с цифрами."
            description="Работа строится так, чтобы бизнес понимал не только что мы сняли, но и зачем это нужно, где использовать контент и какие показатели смотреть."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {workflow.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="h-full rounded-[28px] border border-white/10 bg-white/[0.035] p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-white/36">
                    Шаг {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-pearl">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-white/62">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-white/8 py-16 md:py-20 xl:py-24">
        <Container>
          <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
            <SectionHeading
              eyebrow="Метрики"
              title="Смотрим, какие видео работают на результат."
              description="Мы помогаем бизнесу оценивать не только красоту ролика, но и его вклад в внимание, доверие и действие."
            />

            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {businessMetrics.map((item, index) => (
                  <Reveal key={item.label} delay={index * 0.03}>
                    <div className="rounded-[30px] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-white/20">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm text-white/45">{item.label}</p>

                          <div className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-pearl">
                            {item.value}
                          </div>
                        </div>

                        <div className="h-12 w-12 rounded-full border border-white/10 bg-white/[0.04]" />
                      </div>

                      <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-white/70"
                          style={{ width: `${45 + (index % 5) * 10}%` }}
                        />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-7">
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-white/35">
                      Аналитика контента
                    </p>

                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-pearl">
                      Видео — это не просто красиво.
                    </h3>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
                      Мы анализируем удержание внимания, CTR, вовлечение,
                      стоимость заявки и поведение аудитории, чтобы ролики
                      реально помогали бизнесу расти.
                    </p>
                  </div>

                  <div className="flex gap-8">
                    <div>
                      <div className="text-4xl font-semibold text-pearl">3.4x</div>
                      <div className="mt-2 text-xs text-white/45">
                        Рост вовлечения
                      </div>
                    </div>

                    <div>
                      <div className="text-4xl font-semibold text-pearl">-28%</div>
                      <div className="mt-2 text-xs text-white/45">
                        Снижение стоимости лида
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Contact />

</main>
  );
}