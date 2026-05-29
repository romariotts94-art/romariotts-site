import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/forms/contact-form";
import { SocialLinks } from "@/components/ui/social-links";
import { contacts } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Свяжитесь с Romariotts Studio, чтобы обсудить свадебную, семейную, корпоративную или рекламную фото- и видеосъёмку."
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Контакты"
        title="Давайте обсудим вашу съёмку"
        description="Оставьте заявку через форму или напишите в живой чат. Заявки уходят на сервер сайта, а диалог клиента сохраняется во внутреннем inbox студии."
      />

      <section className="py-14 md:py-18 xl:py-24">
        <Container className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6 rounded-[28px] border border-white/8 bg-white/[0.03] p-7 shadow-soft md:p-9">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Связь</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-pearl">
                Напишите, что вы хотите снять, и мы подберём лучший формат.
              </h2>
              <p className="mt-4 text-base leading-7 text-white/66">
                Напишите, что вы хотите снять — любую исходную идею — и мы подберём соответствующий формат. Статистика показывает, что большинство неудач видеоконтента связано с несоответствием формата поведению аудитории на конкретной площадке. Мы принимаем на себя решение по выбору платформы, хронометража и структуры, вы формулируете суть вашего бизнеса. Мы не предлагаем трендовые форматы ради трендов, а выбираем конфигурацию под вашу задачу: продажи, узнаваемость или доверие. Напишите одну фразу, и мы подберём формат, ориентированный на бизнес-результат.
              </p>
            </div>

            <div className="grid gap-4">
              {contacts.map((item) => (
                <div key={item.label} className="rounded-[22px] border border-white/8 bg-white/[0.02] p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/40">{item.label}</p>
                  <p className="mt-2 text-lg text-pearl">{item.value}</p>
                </div>
              ))}
            </div>

            {/* <div className="rounded-[22px] border border-white/8 bg-white/[0.02] p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Что нужно подключить</p>
              <ul className="mt-3 grid gap-3 text-sm leading-6 text-white/62">
                <li>• Appwrite — хранение диалогов и заявок во внутреннем inbox.</li>
                <li>• Telegram и/или Resend — внешние уведомления о новых заявках.</li>
                <li>• STUDIO_INBOX_PASSWORD — вход на страницу /studio/inbox.</li>
                <li>• NEXT_PUBLIC_SITE_URL — корректные sitemap, robots и SEO-ссылки.</li>
              </ul>
            </div> */}

            {/* <div className="rounded-[22px] border border-white/8 bg-white/[0.02] p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Соцсети и мессенджеры</p>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/62">
                Instagram, VK, Telegram и MAX можно добавить или поменять в <span className="text-pearl">lib/site.ts</span> в любой момент.
              </p>
              <SocialLinks className="mt-4" />
            </div> */}
          </div>

          <div className="rounded-[28px] border border-white/8 bg-white/[0.025] p-7 md:p-9">
            <ContactForm />
          </div>
        </Container>
      </section>
    </main>
  );
}
