"use client";

import { useEffect, useState } from "react";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookie-banner-accepted");

    if (!accepted) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-24px)] max-w-2xl -translate-x-1/2 rounded-3xl border border-white/10 bg-black/85 p-5 backdrop-blur-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm leading-6 text-white/70">
          Мы используем cookies и технические данные для улучшения работы сайта.
          Продолжая использовать сайт, вы соглашаетесь с политикой конфиденциальности.
        </p>

        <button
          onClick={() => {
            localStorage.setItem("cookie-banner-accepted", "true");
            setVisible(false);
          }}
          className="rounded-full border border-white/10 px-5 py-2 text-sm text-white transition hover:bg-white/10"
        >
          Понятно
        </button>
      </div>
    </div>
  );
}
