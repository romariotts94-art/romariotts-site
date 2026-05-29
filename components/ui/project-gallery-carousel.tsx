"use client";

import { useMemo, useState } from "react";
import { VideoPlayer } from "@/components/ui/video-player";
import type { ProjectGalleryAlbum } from "@/lib/site";

type ProjectGalleryCarouselProps = {
  album: ProjectGalleryAlbum;
};

export function ProjectGalleryCarousel({ album }: ProjectGalleryCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const media = album.media;
  const active = media[activeIndex] ?? media[0];

  const videoCount = useMemo(() => media.filter((item) => item.type === "video").length, [media]);
  const imageCount = media.length - videoCount;

  function goTo(index: number) {
    if (!media.length) return;
    const nextIndex = (index + media.length) % media.length;
    setActiveIndex(nextIndex);
  }

  if (!active) return null;

  return (
    <article
      id={album.id}
      className="scroll-mt-28 overflow-hidden rounded-[32px] border border-white/8 bg-white/[0.03] shadow-soft"
    >
      <div className="grid gap-0 lg:grid-cols-[minmax(0,1.2fr)_380px]">
        <div className="border-b border-white/8 bg-black/30 lg:border-b-0 lg:border-r">
          <div className="relative aspect-[16/10] overflow-hidden bg-black">
            {active.type === "video" ? (
              <VideoPlayer
                src={active.src}
                title={active.alt}
                poster={active.posterSrc}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full"
                videoClassName="h-full w-full object-cover"
              />
            ) : (
              <img src={active.src} alt={active.alt} className="h-full w-full object-cover" />
            )}

            <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/12 bg-black/35 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-white/80 backdrop-blur">
              {active.type === "video" ? "Video" : "Photo"}
            </div>

            {media.length > 1 ? (
              <div className="absolute inset-x-0 bottom-4 flex items-center justify-between px-4">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  className="rounded-full border border-white/12 bg-black/45 px-4 py-2 text-sm text-white backdrop-blur transition hover:bg-black/60"
                >
                  ← Назад
                </button>
                <div className="rounded-full border border-white/12 bg-black/35 px-3 py-2 text-xs uppercase tracking-[0.24em] text-white/75 backdrop-blur">
                  {activeIndex + 1} / {media.length}
                </div>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  className="rounded-full border border-white/12 bg-black/45 px-4 py-2 text-sm text-white backdrop-blur transition hover:bg-black/60"
                >
                  Вперёд →
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-6 p-6 md:p-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-white/72">
                {album.category}
              </span>
              {album.location ? (
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-white/44">
                  {album.location}
                </span>
              ) : null}
            </div>

            <div>
              <h2 className="text-3xl font-medium tracking-[-0.03em] text-pearl">{album.title}</h2>
              <p className="mt-3 text-sm leading-6 text-white/64 md:text-base">{album.description}</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">Всего материалов</p>
                <p className="mt-3 text-2xl font-medium text-white">{media.length}</p>
              </div>
              <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">Видео</p>
                <p className="mt-3 text-2xl font-medium text-white">{videoCount}</p>
              </div>
              <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">Фото</p>
                <p className="mt-3 text-2xl font-medium text-white">{imageCount}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.24em] text-white/40">Превью галереи</p>
            <div className="grid max-h-[320px] gap-3 overflow-y-auto pr-1">
              {media.map((item, index) => (
                <button
                  key={`${album.id}-${index}-${item.src}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`grid grid-cols-[96px_1fr] items-center gap-4 rounded-[20px] border px-3 py-3 text-left transition ${
                    index === activeIndex
                      ? "border-white/24 bg-white/[0.08]"
                      : "border-white/8 bg-white/[0.03] hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/30">
                    {item.type === "video" ? (
                      <>
                        <img
                          src={item.posterSrc || "/media/images/home/showreel-poster.jpg"}
                          alt={item.alt}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center text-2xl text-white/92">▶</span>
                      </>
                    ) : (
                      <img src={item.src} alt={item.alt} className="h-full w-full object-cover" />
                    )}
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">
                      {item.type === "video" ? "Видео" : "Фото"} · {index + 1}
                    </p>
                    <p className="mt-2 text-sm font-medium text-white/88">{item.alt}</p>
                    {item.caption ? <p className="mt-1 text-sm leading-5 text-white/54">{item.caption}</p> : null}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
