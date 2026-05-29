type VideoPlayerProps = {
  src: string;
  title: string;
  poster?: string;
  className?: string;
  videoClassName?: string;
  controls?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  preload?: "none" | "metadata" | "auto";
};

export function VideoPlayer({
  src,
  title,
  poster,
  className = "",
  videoClassName = "",
  controls = true,
  autoPlay = false,
  muted = false,
  loop = false,
  playsInline = true,
  preload = "metadata"
}: VideoPlayerProps) {
  return (
    <div className={className}>
      <video
        src={src}
        poster={poster}
        controls={controls}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline={playsInline}
        preload={preload}
        className={videoClassName}
        aria-label={title}
      >
        Ваш браузер не поддерживает встроенное видео.
      </video>
    </div>
  );
}
