Romariotts Studio media structure

Home hero video:
- public/media/videos/home/hero-background.mp4
- public/media/images/home/hero-poster.jpg

Home showreel:
- public/media/videos/home/showreel.mp4
- public/media/images/home/showreel-poster.jpg

Project covers:
- public/media/images/projects/
- public/media/videos/projects/

Full project galleries:
- public/media/galleries/<slug>/images/
- public/media/galleries/<slug>/videos/
- public/media/galleries/<slug>/posters/

Recommended approach:
- photos: no hard limit, but compress before upload
- videos: up to 10 per project for a clean UX
- posters: one poster image per video when possible

After adding files, update arrays in lib/site.ts -> projectAlbums.
