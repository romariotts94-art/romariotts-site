"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type ContactFields = {
  name: string;
  telegram: string;
  phone: string;
  email: string;
};

type StoredMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  source: "visitor" | "studio" | "system";
};

type SessionPayload = {
  sessionId: string;
  updatedAt: string | null;
  visitor: ContactFields;
  messages: StoredMessage[];
};

const SESSION_STORAGE_KEY = "romariotts_premium_chat_session_v1";
const VISITOR_STORAGE_KEY = "romariotts_premium_chat_visitor_v1";
const OPEN_STORAGE_KEY = "romariotts_premium_chat_open_v1";
const DRAFT_STORAGE_KEY = "romariotts_premium_chat_draft_v1";

const emptyVisitor: ContactFields = {
  name: "",
  telegram: "",
  phone: "",
  email: ""
};

function createSessionToken() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `session_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function prettyTime(value?: string | null) {
  if (!value) return "";
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(value));
  } catch {
    return "";
  }
}

function isSameMessages(left: StoredMessage[], right: StoredMessage[]) {
  if (left.length !== right.length) return false;
  return left.every((message, index) => message.id === right[index]?.id);
}

function mergeVisitor(localVisitor: ContactFields, remoteVisitor?: Partial<ContactFields>): ContactFields {
  return {
    name: localVisitor.name || remoteVisitor?.name || "",
    telegram: localVisitor.telegram || remoteVisitor?.telegram || "",
    phone: localVisitor.phone || remoteVisitor?.phone || "",
    email: localVisitor.email || remoteVisitor?.email || ""
  };
}

export function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [visitor, setVisitor] = useState<ContactFields>(emptyVisitor);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<StoredMessage[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const storedSessionId = window.localStorage.getItem(SESSION_STORAGE_KEY) || createSessionToken();
    const storedVisitor = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    const storedOpen = window.localStorage.getItem(OPEN_STORAGE_KEY) === "1";
    const storedDraft = window.localStorage.getItem(DRAFT_STORAGE_KEY) || "";

    setSessionId(storedSessionId);
    setIsOpen(storedOpen);
    setDraft(storedDraft);
    window.localStorage.setItem(SESSION_STORAGE_KEY, storedSessionId);

    if (storedVisitor) {
      try {
        const parsed = JSON.parse(storedVisitor);
        setVisitor({
          name: typeof parsed?.name === "string" ? parsed.name : "",
          telegram: typeof parsed?.telegram === "string" ? parsed.telegram : "",
          phone: typeof parsed?.phone === "string" ? parsed.phone : "",
          email: typeof parsed?.email === "string" ? parsed.email : ""
        });
      } catch {
        setVisitor(emptyVisitor);
      }
    }
  }, []);

  useEffect(() => {
    if (!sessionId) return;

    let disposed = false;

    async function loadSession() {
      try {
        const response = await fetch(`/api/chat?sessionId=${encodeURIComponent(sessionId)}`, { cache: "no-store" });
        const data = await response.json();
        if (!response.ok || !data?.session || disposed) return;

        const session = data.session as SessionPayload;
        setMessages((current) => (isSameMessages(current, session.messages || []) ? current : (session.messages || [])));
        setVisitor((current) => {
          const merged = mergeVisitor(current, session.visitor);
          window.localStorage.setItem(VISITOR_STORAGE_KEY, JSON.stringify(merged));
          return merged;
        });
      } catch {
        // silent polling failure
      }
    }

    loadSession();
    const interval = window.setInterval(loadSession, 3000);
    return () => {
      disposed = true;
      window.clearInterval(interval);
    };
  }, [sessionId]);

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, isOpen]);

  useEffect(() => {
    window.localStorage.setItem(OPEN_STORAGE_KEY, isOpen ? "1" : "0");
  }, [isOpen]);

  useEffect(() => {
    if (!sessionId) return;
    window.localStorage.setItem(SESSION_STORAGE_KEY, sessionId);
  }, [sessionId]);

  useEffect(() => {
    window.localStorage.setItem(VISITOR_STORAGE_KEY, JSON.stringify(visitor));
  }, [visitor]);

  useEffect(() => {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, draft);
  }, [draft]);

  const visitorCompleteness = useMemo(() => {
    return [visitor.telegram, visitor.phone, visitor.email].filter((item) => item.trim().length > 0).length;
  }, [visitor]);

  function updateVisitor<K extends keyof ContactFields>(key: K, value: ContactFields[K]) {
    setVisitor((current) => ({ ...current, [key]: value }));
    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanDraft = draft.trim();
    if (cleanDraft.length < 2) {
      setStatus("error");
      setFeedback("Напиши вопрос, и мы отправим его в студию.");
      return;
    }

    if (!sessionId) {
      setStatus("error");
      setFeedback("Чат ещё инициализируется. Попробуй ещё раз через секунду.");
      return;
    }

    setStatus("loading");
    setFeedback("Отправляем сообщение…");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          name: visitor.name,
          telegram: visitor.telegram,
          phone: visitor.phone,
          email: visitor.email,
          message: cleanDraft
        })
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.error || "Не удалось отправить сообщение.");
      }

      const nextSession = data?.session as SessionPayload | undefined;
      if (nextSession) {
        setMessages(nextSession.messages || []);
        setVisitor((current) => mergeVisitor(current, nextSession.visitor));
      }

      setDraft("");
      setStatus("success");
      setFeedback(data?.message || "Сообщение отправлено.");
      setIsOpen(true);
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Не удалось отправить сообщение.");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="fixed bottom-5 right-5 z-[70] inline-flex items-center gap-3 rounded-full border border-white/12 bg-white px-5 py-3 text-sm font-medium text-black shadow-2xl transition hover:scale-[1.02]"
      >
        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
        {isOpen ? "Закрыть чат" : "Быстрый вопрос"}
      </button>

      {isOpen ? (
        <div className="fixed bottom-24 right-5 z-[70] w-[min(94vw,440px)] overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.03))] shadow-[0_30px_100px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
          <div className="border-b border-white/8 px-5 py-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.34em] text-white/42">Romariotts Studio</p>
                <h3 className="mt-3 text-lg font-semibold text-pearl">Быстрый чат со студией</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-white/62">
                  Сюда удобно написать короткий вопрос: проверить дату, спросить про формат съёмки или оставить контакт для обратной связи.
                </p>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] uppercase tracking-[0.24em] text-white/45">
                {visitorCompleteness > 0 ? "контакт оставлен" : "контакт по желанию"}
              </div>
            </div>
          </div>

          <div className="grid gap-4 px-4 py-4">
            <div className="grid gap-3 rounded-[24px] border border-white/8 bg-black/15 p-3 md:grid-cols-2">
              <input
                name="name"
                autoComplete="name"
                value={visitor.name}
                onChange={(event) => updateVisitor("name", event.target.value)}
                className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/28"
                placeholder="Имя"
              />
              <input
                name="telegram"
                autoComplete="username"
                value={visitor.telegram}
                onChange={(event) => updateVisitor("telegram", event.target.value)}
                className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/28"
                placeholder="Telegram"
              />
              <input
                name="phone"
                autoComplete="tel"
                inputMode="tel"
                value={visitor.phone}
                onChange={(event) => updateVisitor("phone", event.target.value)}
                className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/28"
                placeholder="Телефон"
              />
              <input
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={visitor.email}
                onChange={(event) => updateVisitor("email", event.target.value)}
                className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/28"
                placeholder="Email"
              />
            </div>

            <div ref={listRef} className="max-h-[320px] min-h-[220px] overflow-y-auto rounded-[28px] border border-white/8 bg-black/15 p-3">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col justify-end gap-3">
                  <div className="max-w-[85%] rounded-[24px] rounded-bl-md border border-white/8 bg-white/[0.06] px-4 py-3 text-sm leading-6 text-white/78">
                    Напиши вопрос о съёмке, датах, стоимости или формате работы. Мы сохраним диалог и ответим прямо в этом окне.
                  </div>
                </div>
              ) : (
                <div className="grid gap-3">
                  {messages.map((message) => {
                    const isVisitor = message.source === "visitor";
                    return (
                      <div key={message.id} className={`flex ${isVisitor ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`max-w-[86%] rounded-[24px] px-4 py-3 text-sm leading-6 shadow-lg ${
                            isVisitor
                              ? "rounded-br-md bg-white text-black"
                              : "rounded-bl-md border border-white/8 bg-white/[0.06] text-white/85"
                          }`}
                        >
                          <p>{message.content}</p>
                          <div className={`mt-2 text-[11px] uppercase tracking-[0.2em] ${isVisitor ? "text-black/45" : "text-white/34"}`}>
                            {message.source === "studio" ? "studio" : message.source === "system" ? "system" : "you"}
                            {prettyTime(message.createdAt) ? ` · ${prettyTime(message.createdAt)}` : ""}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <form noValidate onSubmit={handleSubmit} className="grid gap-3">
              <textarea
                value={draft}
                onChange={(event) => {
                  setDraft(event.target.value);
                  if (status !== "idle") {
                    setStatus("idle");
                    setFeedback("");
                  }
                }}
                rows={4}
                className="rounded-[24px] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-6 text-white outline-none placeholder:text-white/28"
                placeholder="Например: есть ли свободные даты на август, можно ли снять и фото, и видео в одном стиле, работаете ли вы с брендами?"
              />

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="rounded-full border border-white/10 bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? "Отправляем…" : "Отправить сообщение"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraft("");
                    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
                  }}
                  className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Очистить текст
                </button>
              </div>
            </form>

            {feedback ? (
              <p className={`text-sm ${status === "error" ? "text-rose-300" : "text-emerald-300"}`}>{feedback}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
