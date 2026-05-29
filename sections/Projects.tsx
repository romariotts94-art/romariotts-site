import { Container } from "@/components/ui/container";
import { MediaTile } from "@/components/ui/media-tile";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/site";

export default function Projects() {
  return (
    <section className="py-16 md:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Проекты"
            title="Видеосистемы, которые усиливают восприятие бренда и увеличивают поток клиентов"
            description="Используем cinematic storytelling, психологию внимания, visual rhythm и маркетинговые технологии восприятия, чтобы создавать видео, которые повышают вовлечение, удержание и доверие к бренду."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.08}>
              <MediaTile {...project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
