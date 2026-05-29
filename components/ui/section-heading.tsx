import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="mb-4 text-xs uppercase tracking-[0.35em] text-white/55">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-pearl md:text-5xl xl:text-6xl">{title}</h2>
      {description ? <p className="mt-5 text-base leading-7 text-white/66 md:text-lg">{description}</p> : null}
    </div>
  );
}
