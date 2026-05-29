import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { navItems, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 py-10">
      <Container className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr] md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">{siteConfig.name}</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/62">
            Видеопродакшн в Москве: рекламные ролики, reels, фото и видео для бизнеса, брендов, мероприятий, личного бренда и премиальных частных съёмок.
          </p>
          <SocialLinks className="mt-5" compact />
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/45">Навигация</p>
          <div className="grid gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/74 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/45">Контакты</p>
          <div className="grid gap-2 text-sm text-white/74">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}>{siteConfig.phone}</a>
            <p>{siteConfig.location}</p>
          </div>

          <div className="mt-6 grid gap-2 text-sm text-white/55">
            <Link href="/privacy" className="transition hover:text-white">
              Политика конфиденциальности
            </Link>

            <p className="pt-2 text-xs text-white/35">
              © 2026 ROMARIOTTS STUDIO. Все права защищены.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
