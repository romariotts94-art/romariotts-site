import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { VideoPlayer } from "@/components/ui/video-player";
import { showreel } from "@/lib/site";

export default function Showreel() {
  return (
    <section className="py-16 md:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Showreel"
            title="Презентация главного ролика Romariotts Studio"
            description=""
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <div className="overflow-hidden rounded-[30px] border border-white/8 bg-white/[0.03] p-3 shadow-soft md:p-4">
            <VideoPlayer
              src={showreel.mediaSrc}
              title={showreel.title}
              poster={showreel.posterSrc}
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full overflow-hidden rounded-[24px] bg-black"
              videoClassName="h-full w-full rounded-[24px] object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
