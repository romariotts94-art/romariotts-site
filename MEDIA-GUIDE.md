# Romariotts Studio — media guide

## Home media

Hero section:
- `public/media/videos/home/hero-background.mp4`
- `public/media/images/home/hero-poster.jpg`

Showreel section:
- `public/media/videos/home/showreel.mp4`
- `public/media/images/home/showreel-poster.jpg`

## Project covers

Use these files for cards on the home page:
- `public/media/videos/projects/`
- `public/media/images/projects/`

Edit paths in `lib/site.ts` inside `projects`.

## Full gallery albums

Each project can now have a full media album with many photos and up to 10 videos.

Recommended folders:
- `public/media/galleries/<slug>/images/`
- `public/media/galleries/<slug>/videos/`
- `public/media/galleries/<slug>/posters/`

Examples:
- `public/media/galleries/wedding-story/images/frame-01.jpg`
- `public/media/galleries/wedding-story/videos/trailer.mp4`
- `public/media/galleries/wedding-story/posters/trailer.jpg`

## Where to register gallery items

Open `lib/site.ts` and edit the `projectAlbums` array.

Each item supports:
- `type: "image" | "video"`
- `src`
- `posterSrc` for videos
- `alt`
- `caption`

Example:

```ts
{
  type: "video",
  src: "/media/galleries/wedding-story/videos/trailer.mp4",
  posterSrc: "/media/galleries/wedding-story/posters/trailer.jpg",
  alt: "Wedding Story trailer",
  caption: "Short cinematic trailer"
}
```

## Delivery logic

Form submissions and chat messages send all captured fields separately:
- name
- Telegram
- phone
- email
- service
- date
- city
- preferred contact
- message
- chat session ID

Notification delivery is handled in:
- `lib/notifications.ts`
- `app/api/contact/route.ts`
- `app/api/chat/route.ts`

If Telegram or email is not configured, API responses return `channels` and `debug` so the problem is visible in Network/Response.
