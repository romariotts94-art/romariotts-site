"use client";

import { FormEvent, useMemo, useState } from "react";

type FormState = {
  name: string;
  telegram: string;
  phone: string;
  email: string;
  service: string;
  preferredContact: string;
  date: string;
  city: string;
  message: string;
  website: string;
};

const initialForm: FormState = {
  name: "",
  telegram: "",
  phone: "",
  email: "",
  service: "",
  preferredContact: "Telegram",
  date: "",
  city: "",
  message: "",
  website: ""
};


export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const hasAnyInput = useMemo(() => {
    return Object.entries(form).some(([key, value]) => key !== "website" && value.trim().length > 0);
  }, [form]);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));

    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
    }
  }

  function resetForm() {
    setForm(initialForm);
    setStatus("idle");
    setFeedback("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasAnyInput) {
      setStatus("error");
      setFeedback("Заполните хотя бы одно поле, и заявка отправится.");
      return;
    }

    setStatus("loading");
    setFeedback("Отправляем заявку…");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.errors?.[0]?.message || data?.error || "Не удалось отправить заявку.");
      }

      setForm(initialForm);
      setStatus("success");
      setFeedback(data?.message || "Заявка отправлена. Мы получили ваш запрос.");
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Ошибка отправки заявки.");
    }
  }

  return (
    <form autoComplete="on" noValidate onSubmit={handleSubmit} className="grid gap-5">
      <input
        value={form.website}
        onChange={(event) => updateField("website", event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        name="website"
      />

      <label className="grid gap-2 text-sm text-white/62">
        Имя
        <input
          name="name"
          autoComplete="name"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-white/28"
          placeholder="Ваше имя"
        />
      </label>

      <div className="grid gap-5 md:grid-cols-3">
        <label className="grid gap-2 text-sm text-white/62">
          Telegram
          <input
            name="telegram"
            autoComplete="username"
            value={form.telegram}
            onChange={(event) => updateField("telegram", event.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-white/28"
            placeholder="@username"
          />
        </label>

        <label className="grid gap-2 text-sm text-white/62">
          Телефон
          <input
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-white/28"
            placeholder="+7 (999) 999-99-99"
          />
        </label>

        <label className="grid gap-2 text-sm text-white/62">
          Email
          <input
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-white/28"
            placeholder="name@example.com"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/62">
          Формат съёмки
          <input
            name="service"
            autoComplete="off"
            value={form.service}
            onChange={(event) => updateField("service", event.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-white/28"
            placeholder="Рекламный ролик, reels, event, личный бренд…"
          />
        </label>

        <label className="grid gap-2 text-sm text-white/62">
          Предпочтительный способ связи
          <select
            name="preferredContact"
            value={form.preferredContact}
            onChange={(event) => updateField("preferredContact", event.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none"
          >
            <option className="bg-black">Telegram</option>
            <option className="bg-black">Телефон</option>
            <option className="bg-black">Email</option>
            <option className="bg-black">WhatsApp</option>
            <option className="bg-black">MAX</option>
          </select>
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/62">
          Дата
          <input
            name="date"
            autoComplete="off"
            value={form.date}
            onChange={(event) => updateField("date", event.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-white/28"
            placeholder="Например: май 2026 или 18.08.2026"
          />
        </label>

        <label className="grid gap-2 text-sm text-white/62">
          Город / локация
          <input
            name="city"
            autoComplete="address-level2"
            value={form.city}
            onChange={(event) => updateField("city", event.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-white/28"
            placeholder="Москва / МО / другая локация"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm text-white/62">
        Описание проекта
        <textarea
          name="message"
          rows={6}
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-white/28"
          placeholder="Расскажите, что нужно снять, где будет использоваться материал, сколько часов нужно и что важно по стилю."
        />
      </label>

      <div className="mt-2 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-full border border-white/10 bg-white px-6 py-4 text-sm font-medium text-black transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Отправляем…" : "Получить смету"}
        </button>

        <button
          type="button"
          onClick={resetForm}
          disabled={status === "loading"}
          className="rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Очистить поля
        </button>
      </div>

      {feedback ? (
        <p
          className={`text-sm ${
            status === "error" ? "text-rose-300" : status === "success" ? "text-emerald-300" : "text-white/58"
          }`}
        >
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
