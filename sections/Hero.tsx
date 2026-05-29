"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { VideoPlayer } from "@/components/ui/video-player";
import { heroMedia } from "@/lib/site";

const heroPoints = [
  "Коммерческие видео",
  "Short-form для рекламы",
  "KPI и аналитика",
  "Визуальное повествование",
  "Контент для среднего бизнеса"
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/8 pt-28 md:pt-32">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(130,145,255,0.18),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.12),transparent_18%),linear-gradient(180deg,rgba(8,8,10,0.2),rgba(8,8,10,0.92))]" />
        {heroMedia.mediaType === "video" ? (
          <VideoPlayer
            src={heroMedia.mediaSrc}
            title="Romariotts Studio business video production"
            poster={heroMedia.posterSrc}
            controls={false}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full"
            videoClassName="h-full w-full object-cover opacity-50"
          />
        ) : (
          <img
            src={heroMedia.mediaSrc}
            alt="Romariotts Studio"
            className="h-full w-full object-cover opacity-50"
          />
        )}
      </div>

      <Container className="relative grid min-h-[calc(100svh-7rem)] items-end pb-12 md:pb-14 xl:pb-16">
        <div className="grid gap-8 xl:grid-cols-[1.18fr_0.82fr] xl:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-5 text-xs uppercase tracking-[0.38em] text-white/58"
            >
              Romariotts Studio / business video production
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-6xl text-[clamp(3rem,7.4vw,7.2rem)] font-semibold uppercase leading-[0.9] tracking-[-0.07em] text-pearl"
            >
              видео,
              <br />
              которое
              <br />
              приводит
              <br />
              клиентов
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="xl:justify-self-end"
          >
            <div className="max-w-md rounded-[28px] border border-white/10 bg-white/[0.04] p-6 shadow-glow backdrop-blur-xl">
              <p className="text-sm leading-6 text-white/68 md:text-base">
                Создаём коммерческие ролики, short-form контент и визуальные системы для среднего бизнеса:
                ресторанов, барбершопов, салонов, студий, локальных брендов и сервисных компаний.
              </p>

              <p className="mt-4 text-sm leading-6 text-white/58">
                Мы соединяем маркетинговые технологии привлечения клиентов с визуальным повествованием по Брюсу Блоку:
                контраст, ритм, цвет, пространство и движение помогают управлять вниманием зрителя.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {heroPoints.map((point) => (
                  <span
                    key={point}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/72"
                  >
                    {point}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <MagneticButton href="/contact">Заказать аудит</MagneticButton>
                <MagneticButton href="/business" variant="ghost">
  Решения для бизнеса
</MagneticButton>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}