import { Container } from "@/components/ui/container";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Reveal } from "@/components/ui/reveal";
import { SocialLinks } from "@/components/ui/social-links";
import { siteConfig } from "@/lib/site";

export default function Contact() {
  return (
    <section className="border-t border-white/8 py-16 md:py-20 xl:py-24">
      <Container>
        <Reveal className="overflow-hidden rounded-[34px] border border-white/10 bg-[radial-gradient(circle_at_15%_20%,rgba(130,145,255,0.2),transparent_28%),rgba(255,255,255,0.04)] p-8 shadow-glow md:p-10 xl:p-12">
          <div className="grid gap-8 xl:grid-cols-[1fr_auto] xl:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Контакт</p>
              <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-[-0.05em] text-pearl md:text-5xl xl:text-6xl">
                Готовы обсудить вашу съёмку?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/66 md:text-lg">
                Расскажите, что вы планируете: премиальную частную историю, корпоративное мероприятие, рекламный ролик
                или контент для бренда. Теперь на сайте уже есть форма заявок, чат-поддержка и ссылки на ваши соцсети
                — клиенту легче задать вопрос и сразу оставить контакт.
              </p>
              <SocialLinks className="mt-6" compact />
            </div>
            <div className="space-y-3 xl:text-right">
              <p className="text-sm text-white/62">{siteConfig.email}</p>
              <p className="text-sm text-white/62">{siteConfig.phone}</p>
              <div className="pt-3 xl:flex xl:justify-end">
                <MagneticButton href="/contact">Оставить заявку</MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
