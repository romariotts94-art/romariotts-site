export type ProjectMediaItem = {
  type: "image" | "video";
  src: string;
  posterSrc?: string;
  alt: string;
  caption?: string;
};

export type ProjectGalleryAlbum = {
  id: string;
  title: string;
  category: string;
  description: string;
  location?: string;
  media: ProjectMediaItem[];
};

export const siteConfig = {
  name: "Romariotts Studio",
  description:
    "Romariotts Studio — видеопродакшн в Москве: рекламные ролики, reels, фото и видео для брендов, бизнеса, мероприятий и премиальных частных съёмок.",
  siteUrl: "https://example.com",
  email: "romariottsstudio@gmail.com",
  phone: "+7 996 367-93-82",
  whatsapp: "",
  telegramUsername: "romariotts_studio",
  location: "Москва и Московская область",
  assistantName: "Ассистент студии"
};

export const navItems = [
  { href: "/", label: "Главная" },
  { href: "/business", label: "Для бизнеса" },
  // { href: "/projects", label: "Кейсы" },
  { href: "/services", label: "Услуги" },
  { href: "/about", label: "О студии" },
  { href: "/contact", label: "Контакты" }
];

export const socialLinks = [
  {
    label: "Telegram",
    handle: "t.me/romariotts_studio",
    href: "https://t.me/romariotts_studio"
  }
];

export const heroMedia = {
  mediaType: "video" as const,
  mediaSrc: "/media/videos/home/hero-background.mp4",
  posterSrc: "/media/images/home/hero-poster.jpg"
};

export const showreel = {
  title: "Romariotts Studio Showreel",
  mediaSrc: "/media/videos/home/showreel.mp4",
  posterSrc: "/media/images/home/showreel-poster.jpg"
};

export const services = [
  {
    title: "Рекламные ролики и имиджевые видео",
    eyebrow: "01",
    description:
      "Кинематографичные рекламные ролики для бизнеса с визуальным повествованием, которое удерживает внимание, вызывает эмоции и усиливает ценность бренда. Видео, которые помогают продавать через образ, атмосферу и психологию восприятия.",
    bullets: ["Commercial ads", "Brand video", "Cinematic storytelling"]
  },
  {
    title: "Reels и short-form контент",
    eyebrow: "02",
    description:
      "Динамичный short-form контент для Instagram, TikTok и рекламы. Создаём reels, которые цепляют с первых секунд, удерживают внимание и повышают вовлечённость аудитории.",
    bullets: ["Reels", "Short-form", "Social media content"]
  },
  {
    title: "Съёмка мероприятий и корпоративов",
    eyebrow: "03",
    description:
      "Видео для корпоративных мероприятий, презентаций, форумов и бизнес-событий. Передаём масштаб, атмосферу и ценность компании через современную кинематографичную подачу.",
    bullets: ["Corporate events", "Conferences", "Employer brand"]
  },
  {
    title: "Фото и видео для бизнеса",
    eyebrow: "04",
    description:
      "Контент для брендов, продуктов и услуг, который помогает выглядеть дороже, профессиональнее и убедительнее. Визуалы для сайтов, рекламы, соцсетей и digital-коммуникации.",
    bullets: ["Commercial", "Product", "Campaign visuals"]
  },
  {
    title: "Контент для экспертов и личного бренда",
    eyebrow: "05",
    description:
      "Съёмка контента для предпринимателей, экспертов и личных брендов. Видео, которые формируют доверие, усиливают экспертность и помогают выстраивать сильный образ в медиа.",
    bullets: ["Personal brand", "Expert content", "Social content"]
  },
  {
    title: "Постпродакшн и визуальная обработка",
    eyebrow: "06",
    description:
      "Монтаж, цветокоррекция, sound design и финальная визуальная упаковка. Создаём выразительную кинематографичную подачу, которая усиливает восприятие бренда и рекламы.",
    bullets: ["Editing", "Color grading", "Sound design"]
  }
];

export const projects = [
  {
    id: "wedding-story",
    title: "Кинематографичный рекламный ролик",
    category: "Commercial / Brand Film",
    href: "/projects#wedding-story",
    mediaType: "video" as const,
    mediaSrc: "/media/videos/projects/wedding-story.mp4",
    posterSrc: "/media/images/projects/wedding-story-poster.jpg",
    summary:
      "Имиджевый ролик для бизнеса с акцентом на визуальное повествование, атмосферу бренда и эмоциональное вовлечение аудитории"
  },
  {
    id: "church-ceremony",
    title: "Съёмка пространства и атмосферы",
    category: "Interior / Business Visuals",
    href: "/projects#church-ceremony",
    mediaType: "image" as const,
    mediaSrc: "/media/images/projects/church-ceremony.jpg",
    summary:
      "Кинематографичная съёмка интерьеров, деталей и пространства для ресторанов, кофеен, шоурумов и коммерческих проектов."
  },
{
  id: "family-christening",
  title: "Контент для соцсетей",
  category: "CONTENT / REELS",
  href: "/projects#family-christening",
  mediaType: "image" as const,
  mediaSrc: "/media/images/projects/family-christening.jpg",
  summary:
    "Reels и short-form контент, который привлекает внимание с первых секунд, удерживает зрителя и помогает бизнесу увеличивать охваты и продажи."
},

  {
    id: "brand-campaign",
    title: "Имиджевая кампания для бренда",
    category: "Commercial / Advertising",
    href: "/projects#brand-campaign",
    mediaType: "video" as const,
    mediaSrc: "/media/videos/projects/brand-campaign.mp4",
    posterSrc: "/media/images/projects/brand-campaign-poster.jpg",
    summary:
      "Фото и видео для брендов, рекламных кампаний и digital-продвижения. Визуалы, которые формируют доверие и усиливают восприятие компании."
  }
];

export const projectAlbums: ProjectGalleryAlbum[] = [
  {
    id: "wedding-story",
    title: "Премиальная частная история",
    category: "Wedding / Full gallery",
    location: "Основной проект / gallery ready",
    description:
      "Большая свадебная история, в которую уже можно загрузить фото-серию и до 10 отдельных видео: trailer, vows, ceremony, reception, backstage и reels.",
    media: [
      {
        type: "video",
        src: "/media/videos/projects/wedding-story.mp4",
        posterSrc: "/media/images/projects/wedding-story-poster.jpg",
        alt: "Премиальная частная история main film",
        caption: "Главный фильм или trailer."
      },
      {
        type: "image",
        src: "/media/images/projects/wedding-story-poster.jpg",
        alt: "Премиальная частная история portrait frame",
        caption: "Обложка галереи или hero-кадр."
      },
      {
        type: "video",
        src: "/media/videos/home/showreel.mp4",
        posterSrc: "/media/images/home/showreel-poster.jpg",
        alt: "Премиальная частная история second video",
        caption: "Дополнительное видео: vows, ceremony, reels или backstage."
      }
    ]
  },
  {
    id: "church-ceremony",
    title: "Съёмка события и пространства",
    category: "Church wedding / Photo gallery",
    location: "Венчание / gallery ready",
    description:
      "Фото-галерея под венчание, церковную церемонию и атмосферные детали пространства. Можно загрузить сколько угодно фотографий и при необходимости добавить видео-фрагменты.",
    media: [
      {
        type: "image",
        src: "/media/images/projects/church-ceremony.jpg",
        alt: "Church ceremony cover",
        caption: "Обложка серии."
      },
      {
        type: "image",
        src: "/media/images/home/hero-poster.jpg",
        alt: "Church ceremony detail",
        caption: "Кадры пространства, деталей, гостей и портретов."
      },
      {
        type: "video",
        src: "/media/videos/home/hero-background.mp4",
        posterSrc: "/media/images/home/hero-poster.jpg",
        alt: "Church ceremony mood video",
        caption: "Короткий mood-видеофрагмент серии."
      }
    ]
  },
  {
    id: "family-christening",
    title: "Контент с человеческой эмоцией",
    category: "Christening / Family gallery",
    location: "Крещение / family story",
    description:
      "Галерея под семейные проекты: крещения, небольшие праздники, семейные истории. Фото можно добавлять без жёсткого лимита, видео — отдельными роликами по эпизодам.",
    media: [
      {
        type: "image",
        src: "/media/images/projects/family-christening.jpg",
        alt: "Christening cover",
        caption: "Тёплый титульный кадр."
      },
      {
        type: "image",
        src: "/media/images/projects/church-ceremony.jpg",
        alt: "Christening family frame",
        caption: "Семейные портреты и кадры обряда."
      },
      {
        type: "video",
        src: "/media/videos/projects/wedding-story.mp4",
        posterSrc: "/media/images/projects/wedding-story-poster.jpg",
        alt: "Christening short video",
        caption: "Короткий видеофрагмент, если нужен фильм или reels."
      }
    ]
  },
  {
    id: "brand-campaign",
    title: "Имиджевый ролик для бренда",
    category: "Commercial / Multi-format gallery",
    location: "Реклама / кейс бренда",
    description:
      "Кейс под коммерческий проект: можно загрузить до 10 отдельных видео и большую фото-серию для сайта, соцсетей, backstage и кампаний продвижения.",
    media: [
      {
        type: "video",
        src: "/media/videos/projects/brand-campaign.mp4",
        posterSrc: "/media/images/projects/brand-campaign-poster.jpg",
        alt: "Brand campaign main video",
        caption: "Главный ролик кампании."
      },
      {
        type: "image",
        src: "/media/images/projects/brand-campaign-poster.jpg",
        alt: "Brand campaign key visual",
        caption: "Key visual, banner или poster-кадр."
      },
      {
        type: "video",
        src: "/media/videos/home/showreel.mp4",
        posterSrc: "/media/images/home/showreel-poster.jpg",
        alt: "Brand campaign second video",
        caption: "Дополнительный формат: vertical cut, backstage или product snippet."
      }
    ]
  }
];

export const galleryUploadGuide = {
  maxRecommendedVideosPerAlbum: 10,
  folders: {
    images: "public/media/galleries/<slug>/images/",
    videos: "public/media/galleries/<slug>/videos/",
    posters: "public/media/galleries/<slug>/posters/"
  }
};

export const stats = [
  { value: "Cinematic", label: "рекламные ролики и брендовые видео" },
  { value: "Marketing", label: "контент, который усиливает доверие и продажи" },
  { value: "Visual", label: "reels, short-form и коммерческий продакшн" }
];

export const process = [
  {
    step: "01",
    title: "Знакомство и бриф",
    text: "Обсуждаем формат съёмки, дату, задачу, стиль, референсы, площадку и итоговый результат, который вам нужен."
  },
  {
    step: "02",
    title: "Подготовка",
    text: "Продумываем визуальную подачу, тайминг, локации, сценарную логику, список кадров и организационные детали."
  },
  {
    step: "03",
    title: "Съёмка",
    text: "Работаем спокойно, профессионально и без лишнего давления, чтобы вы чувствовали себя уверенно, а кадры получались живыми."
  },
  {
    step: "04",
    title: "Премиальные частные съёмки и выдача",
    text: "Отбираем материал, монтируем, красим, ретушируем и подготавливаем итоговые фото и видео под нужные форматы."
  }
];

export const principles = [
  "Сильное видео — это не только красивая картинка, но и эмоция, внимание зрителя и правильное визуальное воздействие.",
  "Мы создаём кинематографичный контент, который помогает бренду выглядеть дороже, современнее и сильнее среди конкурентов.",
  "Каждая съёмка строится вокруг задач бизнеса: привлечь внимание, удержать интерес аудитории и усилить доверие к продукту или компании."
];

export const contacts = [
  { label: "Email", value: siteConfig.email },
  { label: "Phone", value: siteConfig.phone },
  { label: "Telegram", value: `@${siteConfig.telegramUsername.replace(/^@/, "")}` },
  { label: "Format", value: siteConfig.location }
];


export const faqItems = [
  {
    question: "Снимаете ли вы только в Москве?",
    answer:
      "Основной фокус студии — Москва и Московская область. Выездные съёмки тоже возможны, если формат проекта и логистика согласованы заранее."
  },
  {
    question: "Можно ли заказать сразу фото и видео?",
    answer:
      "Да. Это один из самых удобных форматов: клиент получает единый визуальный стиль и понятный набор материалов для сайта, соцсетей и рекламы."
  },
  {
    question: "Подходите ли вы маленькому бизнесу, а не только крупным брендам?",
    answer:
      "Да. Мы работаем не только с большими продакшн-заказами, но и со съёмками для экспертов, локального бизнеса, салонов, ресторанов и студий."
  },
  {
    question: "Как быстро можно получить смету?",
    answer:
      "Если в заявке есть задача, дата, город и примерный объём работ, предварительный расчёт обычно можно подготовить в день обращения."
  }
];

export const assistantQuickQuestions = [
  "Сколько стоит свадебная съёмка?",
  "Есть ли свободные даты?",
  "Можно ли заказать фото и видео вместе?",
  "Снимаете ли вы рекламу для брендов?"
];
