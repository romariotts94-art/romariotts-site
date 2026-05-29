import { Container } from "@/components/ui/container";

export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="relative overflow-hidden border-b border-white/8 pt-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(135,146,255,0.16),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(255,255,255,0.08),transparent_22%)]" />
      <Container className="relative pb-16 md:pb-20 xl:pb-24">
        <p className="mb-5 text-xs uppercase tracking-[0.38em] text-white/55">{eyebrow}</p>
        <h1 className="max-w-5xl text-4xl font-semibold tracking-[-0.05em] text-pearl md:text-6xl xl:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/66 md:text-lg">{description}</p>
      </Container>
    </section>
  );
}
