"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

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

type InboxSessionListItem = {
  sessionId: string;
  visitor: ContactFields;
  createdAt: string;
  updatedAt: string;
  unreadForStudio: number;
  unreadForVisitor: number;
  lastMessagePreview: string;
};

type InboxSession = InboxSessionListItem & {
  messages: StoredMessage[];
};

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export function StudioInbox() {
  const [password, setPassword] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState("");
  const [sessions, setSessions] = useState<InboxSessionListItem[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState("");
  const [activeSession, setActiveSession] = useState<InboxSession | null>(null);
  const [reply, setReply] = useState("");
  const [loadingList, setLoadingList] = useState(true);
  const [loadingSession, setLoadingSession] = useState(false);
  const [sendingReply, setSendingReply] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function fetchSessions(preserveSelection = true) {
    const response = await fetch("/api/studio/inbox", { cache: "no-store" });

    if (response.status === 401) {
      setIsAuthorized(false);
      setSessions([]);
      setActiveSession(null);
      return;
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.error || "Не удалось загрузить список диалогов.");
    }

    const nextSessions = Array.isArray(data.sessions) ? (data.sessions as InboxSessionListItem[]) : [];
    setSessions(nextSessions);
    setIsAuthorized(true);

    if (!preserveSelection && nextSessions[0]) {
      setSelectedSessionId(nextSessions[0].sessionId);
      return;
    }

    if (!selectedSessionId && nextSessions[0]) {
      setSelectedSessionId(nextSessions[0].sessionId);
    } else if (selectedSessionId && !nextSessions.some((item) => item.sessionId === selectedSessionId)) {
      setSelectedSessionId(nextSessions[0]?.sessionId || "");
    }
  }

  async function fetchSession(sessionId: string) {
    if (!sessionId) {
      setActiveSession(null);
      return;
    }

    setLoadingSession(true);
    try {
      const response = await fetch(`/api/studio/inbox/${sessionId}`, { cache: "no-store" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Не удалось загрузить диалог.");
      }

      setActiveSession(data.session as InboxSession);
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Не удалось загрузить диалог.");
    } finally {
      setLoadingSession(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoadingList(true);
      try {
        await fetchSessions(false);
      } catch (error) {
        if (!cancelled) {
          setAuthError(error instanceof Error ? error.message : "Не удалось загрузить inbox.");
        }
      } finally {
        if (!cancelled) {
          setLoadingList(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isAuthorized || !selectedSessionId) return;
    fetchSession(selectedSessionId);
  }, [isAuthorized, selectedSessionId]);

  useEffect(() => {
    if (!isAuthorized) return;

    const interval = window.setInterval(async () => {
      try {
        await fetchSessions();
        if (selectedSessionId) {
          await fetchSession(selectedSessionId);
        }
      } catch {
        // silent polling failure
      }
    }, 4000);

    return () => window.clearInterval(interval);
  }, [isAuthorized, selectedSessionId]);

  const activeContactLine = useMemo(() => {
    if (!activeSession) return "";

    return [
      activeSession.visitor.telegram ? `Telegram: ${activeSession.visitor.telegram}` : "",
      activeSession.visitor.phone ? `Телефон: ${activeSession.visitor.phone}` : "",
      activeSession.visitor.email ? `Email: ${activeSession.visitor.email}` : ""
    ]
      .filter(Boolean)
      .join(" • ");
  }, [activeSession]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError("");

    try {
      const response = await fetch("/api/studio/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Не удалось войти в inbox.");
      }

      setPassword("");
      setIsAuthorized(true);
      await fetchSessions(false);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Не удалось войти в inbox.");
    }
  }

  async function handleLogout() {
    await fetch("/api/studio/logout", { method: "POST" });
    setIsAuthorized(false);
    setActiveSession(null);
    setSessions([]);
    setSelectedSessionId("");
  }

  async function handleReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedSessionId || reply.trim().length < 2) return;

    setSendingReply(true);
    setFeedback("");

    try {
      const response = await fetch(`/api/studio/inbox/${selectedSessionId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Не удалось отправить ответ.");
      }

      setActiveSession(data.session as InboxSession);
      setReply("");
      setFeedback("Ответ отправлен. Клиент увидит его в чате на сайте.");
      await fetchSessions();
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Не удалось отправить ответ.");
    } finally {
      setSendingReply(false);
    }
  }

  if (!isAuthorized) {
    return (
      <div className="mx-auto max-w-xl rounded-[32px] border border-white/10 bg-white/[0.03] p-8 shadow-2xl">
        <p className="text-xs uppercase tracking-[0.32em] text-white/45">Studio inbox</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">Вход для студии</h1>
        <p className="mt-4 text-sm leading-6 text-white/62">
          Введите пароль из переменной <code className="rounded bg-white/10 px-2 py-1 text-white">STUDIO_INBOX_PASSWORD</code>, чтобы открыть диалоги и отвечать клиентам.
        </p>
        <form onSubmit={handleLogin} className="mt-8 grid gap-4">
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/28"
            placeholder="Пароль для inbox"
          />
          <button className="rounded-full border border-white/10 bg-white px-5 py-3 text-sm font-medium text-black transition hover:opacity-90">
            Открыть inbox
          </button>
        </form>
        {authError ? <p className="mt-4 text-sm text-rose-300">{authError}</p> : null}
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
      <aside className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4 shadow-2xl">
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/8 px-2 pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/42">Studio inbox</p>
            <h2 className="mt-2 text-lg font-medium text-white">Диалоги клиентов</h2>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-white/10 px-3 py-2 text-xs uppercase tracking-[0.2em] text-white/68 transition hover:bg-white/5"
          >
            Выйти
          </button>
        </div>

        <div className="max-h-[72vh] space-y-3 overflow-y-auto pr-1">
          {loadingList ? <p className="px-2 text-sm text-white/54">Загружаем диалоги…</p> : null}
          {!loadingList && sessions.length === 0 ? (
            <p className="px-2 text-sm text-white/54">Пока нет новых сообщений из сайта.</p>
          ) : null}

          {sessions.map((session) => (
            <button
              key={session.sessionId}
              type="button"
              onClick={() => setSelectedSessionId(session.sessionId)}
              className={`w-full rounded-[22px] border px-4 py-4 text-left transition ${
                selectedSessionId === session.sessionId
                  ? "border-white/20 bg-white/[0.09]"
                  : "border-white/8 bg-white/[0.02] hover:bg-white/[0.05]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white">{session.visitor.name || "Новый клиент"}</p>
                  <p className="mt-1 text-xs text-white/42">{formatDate(session.updatedAt)}</p>
                </div>
                {session.unreadForStudio > 0 ? (
                  <span className="rounded-full bg-emerald-500/18 px-2 py-1 text-[11px] text-emerald-200">
                    {session.unreadForStudio}
                  </span>
                ) : null}
              </div>
              <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/62">{session.lastMessagePreview || "Без текста"}</p>
            </button>
          ))}
        </div>
      </aside>

      <section className="rounded-[32px] border border-white/10 bg-white/[0.03] shadow-2xl">
        <div className="border-b border-white/8 px-6 py-5">
          <p className="text-xs uppercase tracking-[0.3em] text-white/42">Текущий диалог</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
            {activeSession?.visitor.name || "Выберите диалог"}
          </h2>
          {activeSession ? (
            <>
              <p className="mt-2 text-sm text-white/60">{activeContactLine || "Контакт пока не оставлен"}</p>
              <p className="mt-1 text-xs text-white/38">Session ID: {activeSession.sessionId}</p>
            </>
          ) : null}
        </div>

        <div className="flex min-h-[62vh] flex-col">
          <div className="flex-1 space-y-3 overflow-y-auto px-6 py-6">
            {loadingSession ? <p className="text-sm text-white/54">Загружаем переписку…</p> : null}
            {!loadingSession && !activeSession ? <p className="text-sm text-white/54">Выберите диалог слева.</p> : null}

            {activeSession?.messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6 ${
                  message.role === "assistant" ? "ml-auto bg-white text-black" : "mr-auto bg-white/[0.05] text-white/84"
                }`}
              >
                <div className="mb-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] opacity-60">
                  <span>{message.role === "assistant" ? (message.source === "system" ? "Автоответ" : "Студия") : "Клиент"}</span>
                  <span>•</span>
                  <span>{formatDate(message.createdAt)}</span>
                </div>
                <p>{message.content}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/8 px-6 py-5">
            <form onSubmit={handleReply} className="grid gap-3">
              <textarea
                value={reply}
                onChange={(event) => setReply(event.target.value)}
                rows={4}
                className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none placeholder:text-white/28"
                placeholder="Напишите ответ клиенту. Он увидит его прямо в чате на сайте."
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs leading-5 text-white/40">
                  Если клиент закроет сайт, он сможет увидеть ответ позже в том же браузере, пока сессия не очищена.
                </p>
                <button
                  disabled={!activeSession || reply.trim().length < 2 || sendingReply}
                  className="rounded-full border border-white/10 bg-white px-5 py-3 text-sm font-medium text-black transition disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {sendingReply ? "Отправляем…" : "Ответить клиенту"}
                </button>
              </div>
            </form>
            {feedback ? <p className="mt-3 text-sm text-white/64">{feedback}</p> : null}
          </div>
        </div>
      </section>
    </div>
  );
}
