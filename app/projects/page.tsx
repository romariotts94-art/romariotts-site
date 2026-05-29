import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ProjectGalleryCarousel } from "@/components/ui/project-gallery-carousel";
import { galleryUploadGuide, projectAlbums } from "@/lib/site";

export const metadata: Metadata = {
  title: "Проекты",
  description:
    "Портфолио Romariotts Studio: премиальные частные истории, lifestyle-съёмки, корпоративные и рекламные проекты с фото- и видеогалереями."
};

export default function ProjectsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Проекты"
        title="Галереи проектов, где клиент может листать фото, смотреть видео и знакомиться с полной историей съёмки"
        description="На этой странице каждый кейс можно превратить в полноценную галерею: добавить большую фото-серию и до 10 видео на проект. Главный экран показывает выбранный материал, а справа есть список всех фото и роликов для удобного просмотра."
      />

      <section className="py-14 md:py-18 xl:py-24">
        <Container className="space-y-6">
          <div className="grid gap-4 rounded-[28px] border border-white/8 bg-white/[0.03] p-6 md:grid-cols-3 md:p-7">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-white/42">Media setup</p>
              <h2 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-pearl">
                Теперь проекты готовы под длинные галереи, а не только под одну обложку.
              </h2>
            </div>
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">Папка для фото</p>
              <p className="mt-3 break-all text-sm leading-6 text-white/72">{galleryUploadGuide.folders.images}</p>
            </div>
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">Папка для видео</p>
              <p className="mt-3 break-all text-sm leading-6 text-white/72">{galleryUploadGuide.folders.videos}</p>
              <p className="mt-3 text-sm leading-6 text-white/48">
                Рекомендуемый лимит на один проект — до {galleryUploadGuide.maxRecommendedVideosPerAlbum} видео, а фото можно добавлять
                большими сериями.
              </p>
            </div>
          </div>

          {projectAlbums.map((album) => (
            <ProjectGalleryCarousel key={album.id} album={album} />
          ))}
        </Container>
      </section>
    </main>
  );
}
