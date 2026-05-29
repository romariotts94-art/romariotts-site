import Link from "next/link";
import { VideoPlayer } from "@/components/ui/video-player";

export function MediaTile({
  title,
  category,
  summary,
  href,
  mediaType,
  mediaSrc,
  posterSrc
}: {
  title: string;
  category: string;
  summary: string;
  href: string;
  mediaType: "image" | "video";
  mediaSrc: string;
  posterSrc?: string;
}) {
  return (
    <div
      
      className="group relative overflow-hidden rounded-[28px] border border-white/8 bg-white/[0.03] shadow-soft transition duration-500 hover:-translate-y-1 hover:border-white/20"
    >
      <div className="relative aspect-[4/5] overflow-hidden border-b border-white/8 bg-white/5">
        {mediaType === "video" ? (
          <VideoPlayer
            src={mediaSrc}
            title={title}
            poster={posterSrc}
            controls={false}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full"
            videoClassName="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <img src={mediaSrc} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent" />
        <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/12 bg-black/30 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-white/80 backdrop-blur">
          {mediaType === "video" ? "Video" : "Photo"}
        </div>
      </div>
      <div className="space-y-4 p-6 md:p-7">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45">{category}</p>
        <div>
          <h3 className="text-2xl font-medium tracking-[-0.03em] text-pearl">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-white/62 md:text-base">{summary}</p>
        </div>
        {/* <span className="inline-flex items-center gap-2 text-sm text-white/88">
          Смотреть проект
          <span aria-hidden>→</span>
        </span> */}
      </div>
    </div>
  );
}
