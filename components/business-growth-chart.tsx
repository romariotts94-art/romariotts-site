"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { useState } from "react";

const chartData = [
  {
    month: "Янв",
    before: 18,
    after: 34,
    technology: "Hook-first монтаж + visual retention"
  },
  {
    month: "Фев",
    before: 24,
    after: 43,
    technology: "Психология внимания + cinematic pacing"
  },
  {
    month: "Мар",
    before: 31,
    after: 58,
    technology: "Контрастный visual rhythm"
  },
  {
    month: "Апр",
    before: 37,
    after: 71,
    technology: "Short-form storytelling system"
  },
  {
    month: "Май",
    before: 42,
    after: 86,
    technology: "Маркетинговая структура кадра"
  }
];

const insights = [
  "+34% к входящим заявкам после cinematic short-form контента",
  "+61% удержание внимания благодаря hook-first монтажу",
  "+27% рост записей у локального бизнеса Москвы",
  "до 3.2x выше CTR у видео с контрастным визуальным ритмом"
];

export function BusinessGrowthChart() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-20 xl:py-24">
      <Container>

        <div className="rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(130,145,255,0.18),transparent_35%),rgba(255,255,255,0.03)] p-6 md:p-8">

          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/40">
                Performance analytics
              </p>

              <h3 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.05em] text-pearl">
                Видеоконтент, который увеличивает заявки,
                удержание внимания и продажи бизнеса
              </h3>
            </div>

            <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-5 py-3 text-sm text-emerald-200">
              Средний рост продаж: +23–41%
            </div>
          </div>

          <div className="mt-12 flex h-[360px] items-end justify-between gap-3 overflow-x-auto pb-10">
            {chartData.map((item, index) => {
              const growth = item.after - item.before;

              return (
                <div
                  key={item.month}
                  className="relative flex flex-1 min-w-[90px] flex-col items-center gap-4"
                  onMouseEnter={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                >

                  {active === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -top-28 z-20 w-56 rounded-2xl border border-white/10 bg-black/90 p-4 backdrop-blur-xl"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                        {item.month}
                      </p>

                      <div className="mt-3 space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-white/45">Было</span>
                          <span className="text-white">{item.before}%</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-white/45">Стало</span>
                          <span className="text-emerald-300">{item.after}%</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-white/45">Рост</span>
                          <span className="text-white">+{growth}%</span>
                        </div>
                      </div>

                      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs leading-5 text-white/65">
                        {item.technology}
                      </div>
                    </motion.div>
                  )}

                  <div className="flex h-[280px] items-end">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${item.after * 2.5}px` }}
                      whileHover={{
                        height: `${item.after * 2.9}px`,
                        boxShadow: "0 0 40px rgba(255,255,255,0.35)"
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.7,
                        delay: index * 0.08
                      }}
                      className="w-14 rounded-t-[24px] bg-gradient-to-t from-white/10 via-white/40 to-white"
                    />
                  </div>

                  <div className="text-center">
                    <div className="text-lg font-semibold text-white">
                      +{growth}%
                    </div>

                    <div className="mt-1 text-xs uppercase tracking-[0.24em] text-white/45">
                      {item.month}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {insights.map((item) => (
              <motion.div
                key={item}
                whileHover={{ scale: 1.02 }}
                className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-white/72"
              >
                {item}
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-xs leading-6 text-white/35">
            Основано на средних performance-показателях short-form рекламы,
            Meta Ads, TikTok Ads и локального бизнеса Москвы 2025–2026.
          </p>

        </div>

      </Container>
    </section>
  );
}
