import { socialLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  compact?: boolean;
  className?: string;
};

export function SocialLinks({ compact = false, className }: SocialLinksProps) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {socialLinks.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          className={cn(
            "group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] text-sm text-white/78 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white",
            compact ? "px-3 py-2" : "px-4 py-3"
          )}
        >
          <span className="font-medium text-pearl">{item.label}</span>
          {!compact ? <span className="text-white/42 transition group-hover:text-white/60">{item.handle}</span> : null}
        </a>
      ))}
    </div>
  );
}
